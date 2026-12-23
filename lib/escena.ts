// La isla de Fogata en la web: los mismos modelos, parcelas, fases de obra y curvas de la app iOS.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

export type Pose = { yaw: number; pitch: number; dist: number; x: number; y: number; z: number; sx: number; sy: number; /** Mira un lugar puntual: la isla no gira sola y vuelve de frente. */ fija?: boolean };
export type Escena = {
  /** Encuadre al que va la cámara (sigue con resorte). */
  mirar(p: Pose, ya?: boolean): void;
  /** Hora del día, 0–24. */
  hora(h: number): void;
  /** Obra que avanza con el scroll: 0 = parcela vacía, 1 = terminada. */
  avance(p: number): void;
  /** Qué se está por levantar en la parcela del scroll. */
  elegir(archivo: string): void;
  /** Construye un edificio nuevo en `segundos`; avisa el avance. Devuelve false si no queda lugar. */
  construir(archivo: string, segundos: number, alAvanzar: (p: number) => void): Promise<boolean>;
  arrastrar(dx: number): void;
  soltar(v: number): void;
  medir(w: number, h: number): void;
  activa(si: boolean): void;
  destruir(): void;
};

type Eje = Exclude<keyof Pose, "fija">;
const EJES: Eje[] = ["yaw", "pitch", "dist", "x", "y", "z", "sx", "sy"];
type V2 = { x: number; z: number };
const D = 2.3, PISO = 0.105, TAU = Math.PI * 2;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lim = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = (t: number) => t * t * (3 - 2 * t);
const vuelta = (a: number) => ((((a + Math.PI) % TAU) + TAU) % TAU) - Math.PI;
const color = (h: string) => new THREE.Color(h);

/** Parcelas de la grilla hexagonal de la app (las libres de árboles y rocas). */
const P: V2[] = [[0, 3.98], [3.45, 1.99], [-3.45, 1.99], [3.45, -1.99], [-3.45, -1.99], [0, -3.98], [4.6, 0], [2.3, 3.98], [-2.3, 3.98], [-2.3, -3.98], [5.75, 1.99], [-5.75, -1.99], [1.15, 5.98], [-1.15, 5.98], [4.6, 3.98], [-4.6, 3.98]].map(([x, z]) => ({ x, z }));
/** Pueblo de arranque: archivo → parcela. Quedan libres las que se construyen en la página. */
const PUEBLO: [string, number][] = [["casita", 8], ["faro_lago", 6], ["jardin_flores", 1], ["molino_viento", 4], ["casa_2_pisos", 3], ["huerta", 5], ["choza", 9], ["carpinteria", 11]];
/** Parcela de la obra del scroll y de las que se levantan tocando el temporizador. */
const OBRA = 0, LIBRES = [7, 2, 12, 10, 15, 14];

const MOMENTOS = [
  // hora, sol, intensidad, cielo, suelo, ambiente, fuego, ventanas, dia
  { h: 0, sol: "#9fb4e6", i: 0.55, c: "#5a67a8", s: "#2b2a4a", a: 0.85, f: 1, v: 1, d: 0 },
  { h: 6, sol: "#9fb4e6", i: 0.55, c: "#5a67a8", s: "#2b2a4a", a: 0.85, f: 1, v: 1, d: 0 },
  { h: 6.75, sol: "#ffb08a", i: 1.9, c: "#e7b7cf", s: "#8a6a72", a: 1.35, f: 0.6, v: 0.3, d: 0.55 },
  { h: 7.5, sol: "#fff1d8", i: 2.75, c: "#dcebfb", s: "#b9a37c", a: 1.75, f: 0.25, v: 0, d: 1 },
  { h: 18.5, sol: "#fff1d8", i: 2.75, c: "#dcebfb", s: "#b9a37c", a: 1.75, f: 0.25, v: 0, d: 1 },
  { h: 19.25, sol: "#ffb08a", i: 1.9, c: "#e7b7cf", s: "#8a6a72", a: 1.35, f: 0.6, v: 0.3, d: 0.55 },
  { h: 20, sol: "#9fb4e6", i: 0.55, c: "#5a67a8", s: "#2b2a4a", a: 0.85, f: 1, v: 1, d: 0 },
  { h: 24, sol: "#9fb4e6", i: 0.55, c: "#5a67a8", s: "#2b2a4a", a: 0.85, f: 1, v: 1, d: 0 },
].map((m) => ({ ...m, sol: color(m.sol), c: color(m.c), s: color(m.s) }));

/** Rebote de una obra recién terminada (squash & stretch), [x=z, y]. */
function rebote(t: number): [number, number] {
  const k = [[0, 0.35, 0.05], [0.33, 0.88, 1.28], [0.57, 1.14, 0.82], [0.8, 0.96, 1.06], [1.03, 1.02, 0.98], [1.27, 1, 1]];
  if (t <= 0) return [0.35, 0.05];
  for (let i = 0; i < k.length - 1; i++) if (t <= k[i + 1][0]) {
    const e = suave((t - k[i][0]) / (k[i + 1][0] - k[i][0]));
    return [lerp(k[i][1], k[i + 1][1], e), lerp(k[i][2], k[i + 1][2], e)];
  }
  return [1, 1];
}

// --- Muñecos -----------------------------------------------------------------------------------------------------

type Gesto = "quieto" | "camina" | "martilla" | "festeja" | "charla";
const PIEZAS = ["cuerpo", "brazo_der", "brazo_izq", "pierna_der", "pierna_izq"] as const;
const ROPA: { base: "Lumi" | "Tero"; piel: string; cambia: Record<string, string>; sin: string[] }[] = [
  { base: "Lumi", piel: "#9a6544", cambia: { Lumi_pelo: "#33272f", Lumi_ropa: "#9883c8", Lumi_cinta: "#f08a4b", Lumi_bufanda: "#f08a4b", Lumi_pantalon: "#4c6496" }, sin: ["Lumi_capa"] },
  { base: "Tero", piel: "#f2c9a0", cambia: { Tero_pelo: "#9c4527", Tero_ropa: "#6f9a52", Tero_pantalon: "#8a5a3a" }, sin: ["Tero_sombrero", "Tero_cinta"] },
  { base: "Lumi", piel: "#f2c9a0", cambia: { Lumi_pelo: "#e3b45a", Lumi_ropa: "#e58ca9", Lumi_cinta: "#7db3d9", Lumi_bufanda: "#f4e3c4", Lumi_capa: "#7db3d9", Lumi_pantalon: "#f4e3c4" }, sin: [] },
  { base: "Tero", piel: "#d9a074", cambia: { Tero_pelo: "#33272f", Tero_ropa: "#4c6496", Tero_cinta: "#f08a4b", Tero_sombrero: "#f4e3c4" }, sin: [] },
  { base: "Tero", piel: "#f2c9a0", cambia: { Tero_pelo: "#bdb4be", Tero_ropa: "#9883c8", Tero_cinta: "#4c6496", Tero_sombrero: "#8f887c" }, sin: [] },
];

class Muneco {
  raiz = new THREE.Group();
  a: Record<string, THREE.Object3D> = {};
  pos: V2 = { x: 0, z: 0 };
  yaw = 0; paso = 0; reloj = Math.random() * 9; tam = 0.64;
  camino: V2[] = [];
  gesto: Gesto = "quieto";
  mira: V2 | null = null;
  espera = 0;
  constructor(piezas: Map<string, THREE.Mesh[]>, mat: THREE.Material, cara: THREE.Material, sombra: THREE.Mesh, look?: (typeof ROPA)[number]) {
    for (const j of PIEZAS) {
      const g = new THREE.Group(), ms = piezas.get(j)!;
      g.position.copy(ms[0].position).y += 2.3;
      const junta: THREE.BufferGeometry[] = [];
      for (const m of ms) {
        const n = m.name.split("__")[3];
        if (look?.sin.includes(n)) continue;
        if (n.endsWith("_cara")) { const c = new THREE.Mesh(m.geometry, cara); g.add(c); continue; }
        const geo = m.geometry.clone(), hex = look && (n.endsWith("_piel") ? look.piel : look.cambia[n]);
        if (hex) {
          const c = color(hex), at = geo.getAttribute("color") as THREE.BufferAttribute;
          for (let i = 0; i < at.count; i++) at.setXYZ(i, c.r, c.g, c.b);
        }
        junta.push(geo);
      }
      g.add(new THREE.Mesh(mergeGeometries(junta), mat));
      this.a[j] = g; this.raiz.add(g);
    }
    this.raiz.add(sombra);
    sombra.position.y = 0.012;
  }
  private gira(j: string, adelante: number, abre: number, k: number) {
    const o = this.a[j];
    o.rotation.order = "YXZ";
    o.rotation.y += (abre - o.rotation.y) * k;
    o.rotation.x += (-adelante - o.rotation.x) * k;
  }
  mover(dt: number, i: number) {
    this.reloj += dt;
    const t = this.reloj;
    let g = this.gesto;
    if (this.camino.length) {
      g = "camina";
      const o = this.camino[0], dx = o.x - this.pos.x, dz = o.z - this.pos.z, q = Math.hypot(dx, dz), v = this.vel * dt;
      if (q <= v) { this.pos = { ...o }; this.camino.shift(); } else { this.pos.x += (dx / q) * v; this.pos.z += (dz / q) * v; }
      this.paso += (v * 7.5) / this.tam;
      this.yaw += vuelta(Math.atan2(dx, dz) - this.yaw) * Math.min(1, dt * 8);
    } else if (this.mira) this.yaw += vuelta(Math.atan2(this.mira.x - this.pos.x, this.mira.z - this.pos.z) - this.yaw) * Math.min(1, dt * 6);
    let bd = 0.12, bi = 0.12, pd = 0, pi = 0, incl = 0, salto = 0, ab = 0, abi = 0, lado = 0, k = Math.min(1, dt * 10);
    if (g === "quieto") { salto = 0.006 * Math.sin(t * 2.4 + i); lado = 0.025 * Math.sin(t * 0.9 + i * 2); }
    else if (g === "camina") { const s = Math.sin(this.paso); pd = 0.6 * s; pi = -0.6 * s; bd = 0.25 - 0.45 * s; bi = 0.1 + 0.5 * s; salto = 0.045 * Math.abs(Math.cos(this.paso)); incl = 0.06; k = Math.min(1, dt * 22); }
    else if (g === "martilla") {
      const per = 0.92 + (i % 2) * 0.13, u = ((t + i * 0.4) % per) / per;
      const up = u < 0.62 ? suave(u / 0.62) : u < 0.76 ? 1 - suave((u - 0.62) / 0.14) : 0.12 * Math.sin(((u - 0.76) / 0.24) * Math.PI);
      bd = 0.75 + 1.15 * up; bi = 0.55; ab = 0.4; abi = 0.16; incl = 0.16 - 0.14 * up; pd = -0.12; pi = 0.16; k = Math.min(1, dt * 30);
    } else if (g === "festeja") { const s = Math.abs(Math.sin(t * 7.5 + i)); bd = bi = 2.55 + 0.25 * s; ab = abi = 0.55; salto = 0.24 * s; }
    else { const a = Math.max(0, Math.sin(t * 0.8 + i * 1.9)), b = Math.max(0, -Math.sin(t * 0.8 + i * 1.9)); bd = 0.15 + a * (0.75 + 0.22 * Math.sin(t * 6.2)); bi = 0.15 + b * (0.75 + 0.22 * Math.sin(t * 5.6)); lado = 0.05 * Math.sin(t * 1.3 + i); }
    this.gira("brazo_der", bd, -ab, k); this.gira("brazo_izq", bi, abi, k); this.gira("pierna_der", pd, 0, k); this.gira("pierna_izq", pi, 0, k);
    this.raiz.rotation.set(incl, this.yaw, lado, "YXZ");
    this.raiz.position.set(this.pos.x, PISO + salto * this.tam, this.pos.z);
    this.raiz.scale.setScalar(this.tam);
  }
  vel = 0.62;
}

// --- Obra --------------------------------------------------------------------------------------------------------

type Edificio = { g: THREE.Group; fases: Record<string, THREE.Object3D>; extra: THREE.Group; alto: number };
const saleSuave = (p: number, a: number, b: number) => 1 - Math.pow(1 - lim((p - a) / (b - a)), 3);

/** Mismos umbrales que la app: cimientos 15 %, paredes 60 %, techo 90 %, detalles. */
function ponerFase(e: Edificio, p: number) {
  const f = e.fases, ver = (o: THREE.Object3D | undefined, v: number) => { if (o) o.visible = v > 0.001; return Math.max(0.001, v); };
  const b = saleSuave(p, 0.04, 0.15), w = saleSuave(p, 0.15, 0.6), r = saleSuave(p, 0.6, 0.9), d = saleSuave(p, 0.9, 0.98);
  if (f.base) f.base.scale.y = ver(f.base, b);
  if (f.paredes) f.paredes.scale.y = ver(f.paredes, w);
  if (f.techo) { f.techo.scale.setScalar(ver(f.techo, r)); f.techo.position.y = f.techo.userData.y + (1 - r) * 0.6; }
  for (const o of [f.detalles, f.noche]) if (o) o.scale.setScalar(ver(o, d));
  const [losa, estacas, andamio] = e.extra.children, an = saleSuave(p, 0.12, 0.2) * (1 - saleSuave(p, 0.9, 1));
  losa.scale.setScalar(ver(losa, saleSuave(p, 0, 0.08) * (1 - saleSuave(p, 0.96, 1))));
  estacas.scale.setScalar(ver(estacas, saleSuave(p, 0, 0.03) * (1 - saleSuave(p, 0.15, 0.3))));
  andamio.scale.set(1, ver(andamio, an), 1);
}

export async function crearEscena(lienzo: HTMLCanvasElement, o: { quieta: boolean; movil: boolean; /** Sólo la isla, sin pueblo ni vecinos (para las imágenes fijas). */ vacia?: boolean; alCielo: (dia: number, giro: number) => void; alListo: () => void }): Promise<Escena> {
  const r = new THREE.WebGLRenderer({ canvas: lienzo, alpha: true, antialias: true, powerPreference: "high-performance" });
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false;
  let pr = Math.min(window.devicePixelRatio || 1, o.movil ? 2 : 1.75);
  r.setPixelRatio(pr);
  const esc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(38, 1, 0.5, 80);
  const sol = new THREE.DirectionalLight(0xffffff, 3), cielo = new THREE.HemisphereLight(0xffffff, 0x888888, 1.5), fuego = new THREE.PointLight(0xff9a45, 0, 11, 1.6);
  sol.castShadow = true; sol.shadow.mapSize.setScalar(o.movil ? 1024 : 2048);
  Object.assign(sol.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 }); sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.03; sol.shadow.radius = 3;
  fuego.position.set(0, 0.9, 0);
  esc.add(sol, sol.target, cielo, fuego);

  const gl = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), tl = new THREE.TextureLoader();
  const tex = (u: string) => tl.loadAsync(u).then((t) => { t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; });
  const [isla, pasto, cLumi, cTero] = await Promise.all([gl.loadAsync("/3d/isla.glb"), tex("/3d/pasto.webp"), tex("/3d/cara_lumi.png"), tex("/3d/cara_tero.png")]);

  const base = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 });
  const doble = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: THREE.DoubleSide });
  const llama = new THREE.MeshBasicMaterial({ vertexColors: true });
  // Ventanas y faroles: de día su color, de noche prendidas.
  const ventana = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, emissive: color("#ffb84d"), emissiveIntensity: 0 });
  const cara = { Lumi: new THREE.MeshStandardMaterial({ map: cLumi, roughness: 0.85 }), Tero: new THREE.MeshStandardMaterial({ map: cTero, roughness: 0.85 }) };

  const mundo = new THREE.Group(); esc.add(mundo);
  const piezas = { Lumi: new Map<string, THREE.Mesh[]>(), Tero: new Map<string, THREE.Mesh[]>() };
  const llamas: { m: THREE.Object3D; f: number; dentro: boolean; e: THREE.Vector3 }[] = [];
  const sentado: Record<string, THREE.Object3D[]> = { Lumi: [], Tero: [] };
  for (const m of [...isla.scene.children] as THREE.Mesh[]) {
    const n = m.name;
    if (n.startsWith("obrero__")) {
      const [, q, j] = n.split("__") as [string, "Lumi" | "Tero", string];
      piezas[q].set(j, [...(piezas[q].get(j) ?? []), m]);
      // La compresión guarda cada malla con su propia escala: se hornea para poder juntarlas.
      const esc1 = new THREE.Matrix4().makeScale(m.scale.x, m.scale.y, m.scale.z);
      m.geometry = suelta(m.geometry).applyMatrix4(esc1.setPosition(m.position.x - PIVOTE[j][0], m.position.y - PIVOTE[j][1], m.position.z - PIVOTE[j][2]));
      m.position.set(PIVOTE[j][0], PIVOTE[j][1], PIVOTE[j][2]);
      continue;
    }
    mundo.add(m);
    m.receiveShadow = true;
    if (n === "suelo") m.material = new THREE.MeshStandardMaterial({ map: pasto, roughness: 0.95 });
    else if (n.startsWith("Llama_")) { m.material = llama; m.receiveShadow = false; llamas.push({ m, f: llamas.length * 1.7, dentro: !n.includes("ext"), e: m.scale.clone() }); }
    else if (n === "luz") m.material = ventana;
    else if (n.endsWith("_cara")) { m.material = cara[n.slice(0, 4) as "Lumi"]; sentado[n.slice(0, 4)].push(m); }
    else if (n.endsWith("_sentado")) { m.material = base; m.castShadow = true; sentado[n.slice(0, 4)].push(m); }
    else { m.material = n === "hojas" || n === "lupinos" ? doble : base; m.castShadow = n === "grande"; }
  }

  // Senderos de tierra de la fogata a cada casa, como en la app.
  const sendas = [...PUEBLO.map(([, n]) => n), OBRA, 2].map((n) => {
    const q = P[n], l = Math.hypot(q.x, q.z), a = Math.atan2(q.x, q.z), g = new THREE.PlaneGeometry(0.42, l - 2.3, 1, 6).rotateX(-Math.PI / 2), at = g.getAttribute("position");
    for (let i = 0; i < at.count; i++) at.setX(i, at.getX(i) * (1 + 0.16 * Math.sin(at.getZ(i) * 5 + n)) + 0.09 * Math.sin(at.getZ(i) * 1.7 + n * 2));
    return g.translate(0, 0, l / 2 + 0.2).rotateY(a);
  });
  const senda = new THREE.Mesh(mergeGeometries(sendas), new THREE.MeshStandardMaterial({ color: color("#d9b483"), roughness: 1, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  senda.position.y = PISO + 0.004; senda.receiveShadow = true; senda.visible = !o.vacia; mundo.add(senda);

  // Sombra redonda de los que caminan: el mapa de sombras queda quieto y así no cuesta nada.
  const lienzoS = document.createElement("canvas"); lienzoS.width = lienzoS.height = 64;
  const cx = lienzoS.getContext("2d")!, gr = cx.createRadialGradient(32, 32, 4, 32, 32, 31); gr.addColorStop(0, "rgba(43,35,48,.5)"); gr.addColorStop(1, "rgba(43,35,48,0)"); cx.fillStyle = gr; cx.fillRect(0, 0, 64, 64);
  const matS = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(lienzoS), transparent: true, depthWrite: false }), geoS = new THREE.PlaneGeometry(0.95, 0.95).rotateX(-Math.PI / 2);
  const muneco = (q: "Lumi" | "Tero", look?: (typeof ROPA)[number]) => { const m = new Muneco(piezas[q], base, look && look.piel !== "#f2c9a0" ? new THREE.MeshStandardMaterial({ map: q === "Lumi" ? cLumi : cTero, roughness: 0.85, color: color(look.piel).multiplyScalar(1.12) }) : cara[q], new THREE.Mesh(geoS, matS), look); mundo.add(m.raiz); return m; };

  // Pasillos entre parcelas: un panal por donde se camina sin cruzar edificios.
  const nodos: V2[] = [];
  const piedras: [number, number, number][] = [[2.34, -4.07, 1.6], [-4.5, 0.1, 0.9], [5.8, -1.9, 0.75], [-1.1, -5.9, 0.75], [2.1, -0.6, 0.5], [0, 0, 1.15], [-1.2, -0.23, 0.6], [1.3, -0.31, 0.6]];
  for (let f = -5; f <= 5; f++) for (let c = -5; c <= 5; c++) {
    const x = (c + (f % 2 === 0 ? 0 : 0.5)) * D, z = f * D * 0.866, h = D * 0.866;
    for (const p of [{ x: x + D / 2, z: z + h / 3 }, { x, z: z + (h * 2) / 3 }]) if (Math.hypot(p.x, p.z) < 5.7 && !piedras.some(([a, b, q]) => Math.hypot(a - p.x, b - p.z) < q)) nodos.push(p);
  }
  const vecinosDe = nodos.map((a) => nodos.flatMap((b, i) => { const q = Math.hypot(a.x - b.x, a.z - b.z); return q > 0.1 && q < 1.5 ? [i] : []; }));
  const cerca = (p: V2) => nodos.reduce((m, n, i) => (Math.hypot(n.x - p.x, n.z - p.z) < Math.hypot(nodos[m].x - p.x, nodos[m].z - p.z) ? i : m), 0);
  function ruta(a: V2, b: V2): V2[] {
    const i0 = cerca(a), i1 = cerca(b), de = new Map<number, number>([[i0, -1]]), cola = [i0];
    while (cola.length) { const i = cola.shift()!; if (i === i1) break; for (const j of vecinosDe[i]) if (!de.has(j)) { de.set(j, i); cola.push(j); } }
    if (!de.has(i1)) return [b];
    const v: V2[] = []; for (let i = i1; i !== -1; i = de.get(i)!) v.unshift(nodos[i]);
    return [...v, b];
  }

  const asiento = { Lumi: { x: 1.2, z: 0.15 }, Tero: { x: -1.1, z: 0.2 } };
  const obreros = (["Lumi", "Tero"] as const).map((q, i) => ({ q, i, m: muneco(q), en: "fuego" as "fuego" | "va" | "obra" | "vuelve", obra: null as V2 | null, lugar: 0, hasta: 0 }));
  for (const w of obreros) { w.m.raiz.visible = false; w.m.pos = { ...asiento[w.q] }; w.m.vel = 1.35; }
  const vecinos = (o.vacia ? [] : ROPA).map((l, i) => { const m = muneco(l.base, l); m.pos = { ...nodos[(i * 7 + 3) % nodos.length] }; m.tam = 0.6 + (i % 3) * 0.035; m.espera = i * 1.3; m.gesto = i % 2 ? "charla" : "quieto"; return m; });

  // --- edificios
  const plantillas = new Map<string, Promise<THREE.Group>>();
  const traer = (a: string) => { if (!plantillas.has(a)) plantillas.set(a, gl.loadAsync(`/3d/${a}.glb`).then((x) => x.scene)); return plantillas.get(a)!; };
  const madera = new THREE.MeshStandardMaterial({ color: color("#c98e5c"), roughness: 0.9 }), tierra = new THREE.MeshStandardMaterial({ color: color("#b98552"), roughness: 1 });
  const caja = (x: number, y: number, z: number, px: number, py: number, pz: number) => new THREE.BoxGeometry(x, y, z).translate(px, py, pz);
  async function poner(a: string, n: number): Promise<Edificio> {
    const t = await traer(a), g = new THREE.Group(), cuerpo = t.clone(true), fases: Record<string, THREE.Object3D> = {};
    for (const m of [...cuerpo.children] as THREE.Mesh[]) {
      // Un grupo por fase: la malla trae su escala de compresión y no se puede tocar.
      const f = new THREE.Group(), y = m.name === "techo" ? m.position.y : 0; f.position.y = y; m.position.y -= y; f.userData.y = y;
      m.material = m.name === "noche" ? ventana : base; m.castShadow = m.name !== "base"; m.receiveShadow = true;
      f.add(m); g.add(f); fases[m.name] = f;
    }
    const caj = new THREE.Box3().setFromObject(g), alto = Math.max(0.9, caj.max.y), h = 0.86, extra = new THREE.Group();
    const losa = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 1.02, 0.05, 24).translate(0, 0.02, 0), tierra);
    const est = new THREE.Mesh(mergeGeometries([-1, 1].flatMap((x) => [-1, 1].map((z) => caja(0.06, 0.35, 0.06, x * h * 0.8, 0.17, z * h * 0.8)))), madera);
    const an = new THREE.Mesh(mergeGeometries([...[-1, 1].flatMap((x) => [-1, 1].map((z) => caja(0.065, alto, 0.065, x * h, alto / 2, z * h))), ...[0.35, 0.75].flatMap((q) => [caja(h * 2, 0.055, 0.055, 0, alto * q, h), caja(h * 2, 0.055, 0.055, 0, alto * q, -h), caja(0.055, 0.055, h * 2, h, alto * q, 0), caja(0.055, 0.055, h * 2, -h, alto * q, 0)])]), madera);
    for (const m of [losa, est, an]) { m.castShadow = m !== losa; m.receiveShadow = true; extra.add(m); }
    g.add(extra);
    g.position.set(P[n].x, PISO, P[n].z); g.rotation.y = [0, 0, 0.35, -0.5, 0.6, 0, -0.35, -0.2, 0.25, 0.4, -0.5, 0.7, -0.1, 0.1][n] ?? 0;
    const e = { g, fases, extra, alto };
    ponerFase(e, 1); extra.visible = false;
    mundo.add(g);
    return e;
  }

  // --- papelitos y polvo
  const N = 90, geoP = new THREE.PlaneGeometry(0.11, 0.075), papel = new THREE.InstancedMesh(geoP, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), N);
  papel.frustumCulled = false; papel.count = 0; mundo.add(papel);
  const granos: { p: THREE.Vector3; v: THREE.Vector3; r: THREE.Euler; w: THREE.Vector3; t: number; vida: number; polvo: boolean }[] = [];
  const TONOS = ["#4f9a2e", "#f07a22", "#ffc93c", "#f07aa8", "#5cc4c0", "#fff3dc"].map(color), POLVO = ["#d6bc8e", "#b89a70"].map(color);
  function festejar(at: THREE.Vector3, alto: number) {
    if (o.quieta) return;
    granos.length = 0;
    for (let i = 0; i < N; i++) {
      const polvo = i < 26, a = Math.random() * TAU, q = polvo ? 0.9 : Math.random() * 0.35;
      granos.push({ p: new THREE.Vector3(at.x + Math.cos(a) * q, at.y + (polvo ? 0.05 : alto + 0.1), at.z + Math.sin(a) * q), v: new THREE.Vector3(Math.cos(a) * (polvo ? 1.1 : 0.9 + Math.random()), polvo ? 0.25 : 1.6 + Math.random() * 1.7, Math.sin(a) * (polvo ? 1.1 : 0.9 + Math.random())), r: new THREE.Euler(Math.random() * 6, Math.random() * 6, 0), w: new THREE.Vector3(Math.random() * 9 - 4, Math.random() * 9 - 4, Math.random() * 6 - 3), t: polvo ? 0 : -Math.random() * 0.18, vida: polvo ? 1.1 : 2.3 + Math.random() * 0.8, polvo });
      papel.setColorAt(i, polvo ? POLVO[i % 2] : TONOS[i % 6]);
    }
    papel.count = N; if (papel.instanceColor) papel.instanceColor.needsUpdate = true;
  }

  if (!o.vacia) await Promise.all(PUEBLO.map(([a, n]) => poner(a, n)));

  // --- estado
  let obra: Edificio | null = null, obraArchivo = "", avanceQ = 0, avanceV = 0, obraFin = -9, sucias = 3;
  const rebotes: { e: Edificio; t: number }[] = [];
  let enMarcha: { e: Edificio; n: number; t: number; dur: number; av: (p: number) => void; fin: () => void } | null = null;
  const libres = [...LIBRES];
  const pose: Pose = { yaw: 0.47, pitch: 0.5, dist: 17, x: 0, y: 0.4, z: 0, sx: 0, sy: 0 }, meta: Pose = { ...pose }, vel: Pose = { yaw: 0, pitch: 0, dist: 0, x: 0, y: 0, z: 0, sx: 0, sy: 0 };
  let giro = 0, giroMeta = 0, impulso = 0, agarrada = false, horaQ = 12, horaV = 12, W = 1, H = 1, reloj = 0, prendida = true, vista = 0, ultimo = 0, lentos = 0, viva = true;

  function pintarHora(h: number) {
    let i = 0; while (i < MOMENTOS.length - 2 && h > MOMENTOS[i + 1].h) i++;
    const a = MOMENTOS[i], b = MOMENTOS[i + 1], t = suave(lim((h - a.h) / Math.max(0.001, b.h - a.h))), l = (x: number, y: number) => lerp(x, y, t);
    sol.color.copy(a.sol).lerp(b.sol, t); sol.intensity = l(a.i, b.i); cielo.color.copy(a.c).lerp(b.c, t); cielo.groundColor.copy(a.s).lerp(b.s, t); cielo.intensity = l(a.a, b.a);
    const azi = (h >= 6 && h <= 20 ? (h - 6) / 14 : (h > 20 ? h - 20 : h + 4) / 10) * Math.PI, el = lerp(0.62, 0.98, Math.sin(azi));
    sol.position.set(Math.cos(azi) * 14 * Math.cos(el) + 2, Math.sin(el) * 16, Math.sin(el) * 6 + 5);
    ventana.emissiveIntensity = l(a.v, b.v) * 1.5;
    brillo = l(a.f, b.f); diaV = l(a.d, b.d); sucias = Math.max(sucias, 1);
  }
  let brillo = 0.25, diaV = 1;
  pintarHora(12);

  function aLaObra(sitio: V2 | null, ya = false) {
    for (const w of obreros) {
      if (sitio) {
        if (w.obra === sitio) continue;
        w.obra = sitio;
        const fuera = Math.atan2(sitio.z, sitio.x), a = fuera + (w.i ? 1 : -1) * 1.15, d = { x: sitio.x + Math.cos(a) * 1.22, z: sitio.z + Math.sin(a) * 1.22 };
        if (ya || o.quieta) { w.m.pos = d; w.m.camino = []; } else w.m.camino = ruta(w.m.pos, d);
        w.en = "va"; w.m.mira = sitio; w.m.gesto = "martilla";
      } else if (w.obra) { w.obra = null; w.en = "vuelve"; w.m.mira = null; w.m.gesto = "quieto"; w.m.camino = ruta(w.m.pos, asiento[w.q]); } else continue;
      w.m.raiz.visible = true; sentado[w.q].forEach((x) => (x.visible = false)); sucias = 2;
    }
  }

  function resorte(k: Eje, w: number, dt: number) {
    const g = pose[k] - meta[k], q = (vel[k] + w * g) * dt, e = Math.exp(-w * dt);
    pose[k] = meta[k] + (g + q) * e; vel[k] = (vel[k] - w * q) * e;
  }
  const mtx = new THREE.Matrix4(), qt = new THREE.Quaternion(), uno = new THREE.Vector3();

  function cuadro(ms: number) {
    if (!viva) return;
    vista = requestAnimationFrame(cuadro);
    if (!prendida) return;
    const dt = Math.min(0.05, ultimo ? (ms - ultimo) / 1000 : 0.016);
    // Si el equipo no llega, baja la resolución antes que la fluidez.
    if (ultimo && ms - ultimo > 24) { if (++lentos > 40 && pr > 1) { pr = Math.max(1, pr - 0.35); r.setPixelRatio(pr); r.setSize(W, H, false); lentos = 0; } } else lentos = Math.max(0, lentos - 0.5);
    ultimo = ms; reloj += dt;

    if (Math.abs(horaV - horaQ) > 0.002) { horaQ += (horaV - horaQ) * (1 - Math.exp(-5 * dt)); pintarHora(horaQ); }
    // Fuego
    for (const l of llamas) { const s = Math.sin(reloj * (l.dentro ? 9 : 6.5) + l.f) * 0.5 + Math.sin(reloj * 15 + l.f * 2) * 0.3; l.m.scale.set(l.e.x * (1 - s * 0.05), l.e.y * (1 + s * 0.16), l.e.z * (1 - s * 0.05)); }
    fuego.intensity = brillo * brillo * 26 * (1 + 0.1 * Math.sin(reloj * 11) + 0.06 * Math.sin(reloj * 23));

    // Obra del scroll
    if (obra) {
      const antes = avanceQ; avanceQ += (avanceV - avanceQ) * (o.quieta ? 1 : 1 - Math.exp(-9 * dt));
      if (Math.abs(avanceQ - antes) > 0.0004) { ponerFase(obra, avanceQ); sucias = 1; }
      if (antes < 0.985 && avanceQ >= 0.985) { obraFin = reloj; rebotes.push({ e: obra, t: reloj - 0.33 }); festejar(obra.g.position, obra.alto); }
      if (!enMarcha) aLaObra(avanceQ > 0.02 && (avanceQ < 0.985 || reloj - obraFin < 2.6) ? P[OBRA] : null);
      if (avanceQ >= 0.985) for (const w of obreros) if (w.obra) w.m.gesto = "festeja"; else; else for (const w of obreros) if (w.obra === P[OBRA]) w.m.gesto = "martilla";
    }
    // Obra del temporizador
    if (enMarcha) {
      const q = enMarcha; q.t += dt; const p = lim(q.t / q.dur); ponerFase(q.e, p); q.av(p); sucias = 1;
      aLaObra(P[q.n]);
      if (p >= 1) {
        q.e.extra.visible = false; rebotes.push({ e: q.e, t: reloj - 0.33 }); festejar(q.e.g.position, q.e.alto); q.fin(); enMarcha = null;
        for (const w of obreros) w.m.gesto = "festeja";
        setTimeout(() => { if (!enMarcha) aLaObra(null); }, 2400);
      }
    }
    for (let i = rebotes.length - 1; i >= 0; i--) { const b = rebotes[i], t = reloj - b.t, [a, y] = o.quieta ? [1, 1] : rebote(t); b.e.g.scale.set(a, y, a); sucias = 1; if (t > 1.3) { b.e.g.scale.setScalar(1); rebotes.splice(i, 1); } }

    // Gente
    for (const w of obreros) {
      if (w.en === "fuego") continue;
      w.m.mover(dt, w.i);
      const lejos = lim((Math.hypot(w.m.pos.x, w.m.pos.z) - 1.5) / 2); w.m.tam = 1 - 0.36 * suave(lejos);
      if (w.en === "va" && !w.m.camino.length) w.en = "obra";
      if (w.en === "vuelve" && !w.m.camino.length) { w.en = "fuego"; w.m.raiz.visible = false; sentado[w.q].forEach((x) => (x.visible = true)); sucias = 2; }
    }
    if (!o.quieta || reloj < 0.1) vecinos.forEach((v, i) => {
      if (!v.camino.length && (v.espera -= dt) < 0) { const op = vecinosDe[cerca(v.pos)]; let a = cerca(v.pos); v.camino = []; for (let k = 0; k < 2 + Math.floor(Math.random() * 4); k++) { const s = vecinosDe[a] ?? op; if (!s.length) break; a = s[Math.floor(Math.random() * s.length)]; v.camino.push(nodos[a]); } v.espera = 2.5 + Math.random() * 5; v.gesto = Math.random() > 0.5 ? "charla" : "quieto"; }
      v.mover(dt, i + 2);
    });
    if (papel.count) {
      let vivos = 0;
      granos.forEach((g, i) => {
        g.t += dt; const u = lim(g.t / g.vida), s = g.t < 0 || u >= 1 ? 0 : g.polvo ? (1 + u) * 1.6 * (1 - u) : Math.min(1, (1 - u) * 4); if (u < 1) vivos++;
        if (g.t > 0) { g.v.multiplyScalar(Math.exp(-(g.polvo ? 2.2 : 1.3) * dt)); g.v.y += (g.polvo ? 0.3 : -1.9) * dt; g.p.addScaledVector(g.v, dt); g.r.x += g.w.x * dt; g.r.y += g.w.y * dt; }
        papel.setMatrixAt(i, mtx.compose(g.p, qt.setFromEuler(g.r), uno.setScalar(s)));
      });
      papel.instanceMatrix.needsUpdate = true; if (!vivos) papel.count = 0;
    }

    // Cámara
    for (const k of EJES as Eje[]) resorte(k, 4.2, dt);
    if (meta.fija && !agarrada) { giroMeta += (Math.round(giroMeta / TAU) * TAU - giroMeta) * (1 - Math.exp(-3 * dt)); impulso = 0; }
    else if (!agarrada) { giroMeta += (impulso + (o.quieta ? 0 : 0.028)) * dt; impulso *= Math.exp(-2.8 * dt); }
    giro += (giroMeta - giro) * (1 - Math.exp(-22 * dt));
    const y = pose.yaw + giro, cp = Math.cos(pose.pitch) * pose.dist;
    cam.position.set(pose.x + Math.sin(y) * cp, pose.y + Math.sin(pose.pitch) * pose.dist, pose.z + Math.cos(y) * cp);
    cam.lookAt(pose.x, pose.y, pose.z);
    cam.setViewOffset(W, H, -pose.sx * W, pose.sy * H, W, H);
    o.alCielo(diaV, y);
    if (sucias > 0) { r.shadowMap.needsUpdate = true; sucias--; }
    r.render(esc, cam);
  }

  const api: Escena = {
    mirar(p, ya) { Object.assign(meta, { fija: false }, p); if (ya) { Object.assign(pose, p); giro = giroMeta = 0; for (const k of EJES as Eje[]) vel[k] = 0; } },
    hora(h) { horaV = h; if (o.quieta) { horaQ = h; pintarHora(h); } },
    avance(p) { avanceV = p; },
    elegir(a) {
      if (a === obraArchivo) return; obraArchivo = a;
      poner(a, OBRA).then((e) => { if (obraArchivo !== a) { mundo.remove(e.g); return; } if (obra) mundo.remove(obra.g); obra = e; e.extra.visible = true; ponerFase(e, avanceQ); sucias = 2; });
    },
    async construir(a, s, av) {
      const n = enMarcha ? undefined : libres.shift();
      if (n === undefined) return false;
      const e = await poner(a, n); e.extra.visible = true; ponerFase(e, 0);
      await new Promise<void>((fin) => { enMarcha = { e, n, t: 0, dur: s, av, fin }; });
      return true;
    },
    arrastrar(dx) { agarrada = true; impulso = 0; giroMeta -= dx * 0.0062; },
    soltar(v) { agarrada = false; impulso = 5 * Math.tanh((-v * 0.0062) / 5); },
    medir(w, h) { W = w; H = h; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); },
    activa(si) { if (si && !prendida) ultimo = 0; prendida = si; },
    destruir() { viva = false; cancelAnimationFrame(vista); r.dispose(); esc.traverse((x) => { const m = x as THREE.Mesh; m.geometry?.dispose?.(); }); },
  };
  // Los que se construyen después se traen con la página ya andando.
  setTimeout(() => ["fuente", "kiosco_musica", "torre_relojero"].forEach(traer), 2500);
  const b = lienzo.getBoundingClientRect(); api.medir(b.width || innerWidth, b.height || innerHeight);
  vista = requestAnimationFrame((t) => { cuadro(t); o.alListo(); });
  return api;
}

/** Articulaciones de los muñecos (Puppet.swift); el modelo viene 2,3 más abajo. */
const PIVOTE: Record<string, [number, number, number]> = (() => {
  const u = 1.22, l = 0.185, h = [0.125 * u, (0.575 + l) * u - 2.3, -0.01 * u], q = [0.09 * u, (0.25 + l) * u - 2.3, -0.01 * u];
  return { cuerpo: [0, -2.3, 0], brazo_der: [-h[0], h[1], h[2]], brazo_izq: [h[0], h[1], h[2]], pierna_der: [-q[0], q[1], q[2]], pierna_izq: [q[0], q[1], q[2]] };
})();

/** Pasa los números comprimidos a comunes, para poder mover y juntar mallas. */
function suelta(g: THREE.BufferGeometry) {
  const n = new THREE.BufferGeometry();
  for (const k of ["position", "normal", "color", "uv"]) {
    const a = g.getAttribute(k); if (!a) continue;
    const s = k === "color" ? 3 : a.itemSize, f = new Float32Array(a.count * s);
    for (let i = 0; i < a.count; i++) { f[i * s] = a.getX(i); f[i * s + 1] = a.getY(i); if (s > 2) f[i * s + 2] = a.getZ(i); }
    n.setAttribute(k, new THREE.BufferAttribute(f, s));
  }
  n.setIndex(g.getIndex());
  return n;
}

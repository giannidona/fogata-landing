"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Escena, Pose } from "@/lib/escena";
import { edificio, nombre } from "@/lib/catalogo";
import type { Idioma } from "@/lib/sitio";
import type { Textos } from "@/lib/textos";
import { BotonIOS, type Tienda } from "./BotonIOS";

type T = Pick<Textos, "h1" | "bajada" | "pista" | "isla" | "reloj" | "elige" | "foco" | "listo" | "noche"> & { tienda: Tienda; tarjetas: string[]; rarezas: string[] };
/** Lo que puede salir al tocar "construir": mismo orden siempre, con una sorpresa en el medio. */
const TURNO = ["fuente", "kiosco_musica", "torre_relojero", "granero", "casa_del_arbol", "observatorio"];
const OPCIONES = [{ a: "cabana_troncos", t: 0 }, { a: "granero", t: 1 }, { a: "mercado", t: 3 }];
const OBRA = { x: 0, z: 3.98 };
type Vista = "hero" | "elige" | "foco" | "listo" | "noche";
const POSES: Record<Vista, [Pose, Pose]> = {
  hero: [{ yaw: 0.47, pitch: 0.4, dist: 23.5, x: 0, y: 0, z: 0, sx: 0.15, sy: 0.15 }, { yaw: 0.47, pitch: 0.5, dist: 37, x: 0, y: 0, z: 0, sx: 0, sy: -0.03 }],
  elige: [{ yaw: 0.32, pitch: 0.36, dist: 10.5, x: 0, y: 0.7, z: OBRA.z - 1.2, sx: 0.2, sy: 0, fija: true }, { yaw: 0.3, pitch: 0.42, dist: 14, x: 0, y: 0.5, z: OBRA.z - 0.8, sx: 0, sy: 0.24, fija: true }],
  foco: [{ yaw: 0.22, pitch: 0.36, dist: 7.6, x: 0, y: 0.75, z: OBRA.z, sx: -0.19, sy: 0, fija: true }, { yaw: 0.25, pitch: 0.4, dist: 10, x: 0, y: 0.6, z: OBRA.z, sx: 0, sy: 0.22, fija: true }],
  listo: [{ yaw: -0.2, pitch: 0.3, dist: 9.5, x: 0, y: 0.9, z: OBRA.z - 0.6, sx: 0.17, sy: 0, fija: true }, { yaw: -0.1, pitch: 0.36, dist: 13, x: 0, y: 0.7, z: OBRA.z - 0.6, sx: 0, sy: 0.2, fija: true }],
  noche: [{ yaw: 0.47, pitch: 0.42, dist: 19, x: 0, y: 0.2, z: 0, sx: -0.12, sy: 0.02 }, { yaw: 0.47, pitch: 0.5, dist: 29, x: 0, y: 0, z: 0, sx: 0, sy: 0.16 }],
};
const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const fase = (p: number) => (p < 0.15 ? 0 : p < 0.6 ? 1 : p < 0.9 ? 2 : 3);
const lim = (v: number) => Math.min(1, Math.max(0, v));

function Fases({ t, p }: { t: T["reloj"]; p: number }) {
  return (
    <div className="fases" aria-hidden="true">
      {[[0, 0.15], [0.15, 0.6], [0.6, 0.9], [0.9, 1]].map(([a, b], i) => (
        <span key={i} style={{ flexGrow: [1.2, 1.7, 1.3, 1][i] }}><i><b style={{ transform: `scaleX(${lim((p - a) / (b - a))})` }} /></i>{t.fases[i]}</span>
      ))}
    </div>
  );
}

export function Pueblo({ lang, t }: { lang: Idioma; t: T }) {
  const lienzo = useRef<HTMLCanvasElement>(null), marco = useRef<HTMLDivElement>(null), cielo = useRef<HTMLDivElement>(null), caps = useRef<Partial<Record<Vista, HTMLElement | null>>>({});
  const textoHero = useRef<HTMLDivElement>(null), temporizador = useRef<HTMLDivElement>(null);
  const esc = useRef<Escena | null>(null), manual = useRef(false), recalcular = useRef<() => void>(() => {});
  const [lista, setLista] = useState(false), [avance, setAvance] = useState(0), [hora, setHora] = useState(17), [elegida, setElegida] = useState(0);
  const [demo, setDemo] = useState<{ n: number; p: number | null }>({ n: 0, p: null });
  const [sin3d, setSin3d] = useState(false);
  const [obraDe, setObraDe] = useState<string | null>(null);

  useEffect(() => {
    const c = lienzo.current!, m = marco.current!;
    let e: Escena | null = null, muerta = false, cola = 0, vista: Vista | "" = "", chico = false;
    const quieta = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // En el celular la isla va en el hueco que dejan el texto y el temporizador, que cambia con el idioma y la pantalla.
    const poseHero = (): Pose => {
      const a = textoHero.current?.getBoundingClientRect(), b = temporizador.current?.firstElementChild?.getBoundingClientRect(), base = POSES.hero[1];
      if (!a || !b) return base;
      const y0 = a.top + a.height + scrollY, hueco = Math.max(120, b.top + scrollY - y0), alto = m.clientHeight;
      return { ...base, dist: base.dist * Math.min(1.25, Math.max(1, ((300 / hueco) * 844) / alto)), sy: 0.5 - (y0 + hueco / 2) / alto };
    };

    // Qué capítulo se está leyendo y cuánto avanzó.
    const pintar = () => {
      cola = 0;
      const H = innerHeight, arriba = (v: Vista) => caps.current[v]?.getBoundingClientRect();
      let v: Vista = "hero";
      for (const k of ["elige", "foco", "listo", "noche"] as Vista[]) { const b = arriba(k); if (b && b.top < H * 0.62) v = k; }
      const f = arriba("foco"), n = arriba("noche");
      const p = f ? lim((H * 0.55 - f.top) / (f.height * 0.86)) : 0;
      setAvance(Math.round(p * 500) / 500);
      e?.avance(v === "hero" || v === "elige" ? 0 : p);
      if (!manual.current) { const h = v === "noche" && n ? 17 + 5.5 * lim((H * 0.45 - n.top) / (n.height * 0.45)) : 12; if (v === "noche") setHora(Math.round(h * 10) / 10); e?.hora(h); }
      else if (v !== "noche") { manual.current = false; e?.hora(12); }
      if (v !== vista) { e?.mirar(v === "hero" && chico ? poseHero() : POSES[v][chico ? 1 : 0], !vista); if (e) vista = v; }
    };
    const pedir = () => { cola ||= requestAnimationFrame(pintar); };
    recalcular.current = pedir;
    const medir = () => { const b = m.getBoundingClientRect(), ch = b.width < 860; if (ch !== chico) { chico = ch; vista = ""; } e?.medir(b.width, b.height); pedir(); };
    chico = m.clientWidth < 860;

    const ro = new ResizeObserver(medir); ro.observe(m);
    const io = new IntersectionObserver(([x]) => e?.activa(x.isIntersecting && !document.hidden)); io.observe(m);
    const oculta = () => e?.activa(!document.hidden && m.getBoundingClientRect().bottom > 0);
    document.addEventListener("visibilitychange", oculta);
    addEventListener("scroll", pedir, { passive: true });

    // Cielo: las nubes se corren con la cámara, como en la app.
    let ultDia = -1;
    const alCielo = (dia: number, giro: number) => {
      const s = cielo.current?.style; if (!s) return;
      s.setProperty("--giro", (giro / 6.2832).toFixed(4));
      if (Math.abs(dia - ultDia) > 0.004) { ultDia = dia; s.setProperty("--noche", (1 - dia).toFixed(3)); }
    };
    const arrancar = async () => {
      try {
        const { crearEscena } = await import("@/lib/escena");
        if (muerta) return;
        const x = await crearEscena(c, { quieta, movil: chico, alCielo, alListo: () => { if (!muerta) setLista(true); } });
        if (muerta) { x.destruir(); return; }
        e = esc.current = x; x.elegir(OPCIONES[0].a); medir();
      } catch { if (!muerta) setSin3d(true); /* Sin WebGL queda la imagen fija de la isla. */ }
    };
    const idle = "requestIdleCallback" in window ? requestIdleCallback(arrancar, { timeout: 900 }) : setTimeout(arrancar, 300);

    // Girar la isla con el dedo o el mouse.
    let x0 = 0, tr: [number, number][] = [], baja = false;
    const down = (ev: PointerEvent) => { baja = true; x0 = ev.clientX; tr = [[ev.timeStamp, ev.clientX]]; c.setPointerCapture(ev.pointerId); };
    const move = (ev: PointerEvent) => { if (!baja) return; e?.arrastrar(ev.clientX - x0); x0 = ev.clientX; tr.push([ev.timeStamp, ev.clientX]); tr = tr.filter(([k]) => ev.timeStamp - k < 90); };
    const up = () => { if (!baja) return; baja = false; const a = tr[0], b = tr[tr.length - 1]; e?.soltar(tr.length > 1 && b[0] > a[0] ? ((b[1] - a[1]) / (b[0] - a[0])) * 1000 : 0); };
    c.addEventListener("pointerdown", down); c.addEventListener("pointermove", move); c.addEventListener("pointerup", up); c.addEventListener("pointercancel", up);
    pedir();
    return () => {
      muerta = true; if ("cancelIdleCallback" in window) cancelIdleCallback(idle as number); else clearTimeout(idle as number);
      cancelAnimationFrame(cola); ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", oculta); removeEventListener("scroll", pedir);
      c.removeEventListener("pointerdown", down); c.removeEventListener("pointermove", move); c.removeEventListener("pointerup", up); c.removeEventListener("pointercancel", up);
      e?.destruir(); esc.current = null;
    };
  }, []);

  const construir = useCallback(async () => {
    const e = esc.current; if ((!e && !sin3d) || demo.p !== null || demo.n >= TURNO.length) return;
    const a = TURNO[demo.n]; setObraDe(a); setDemo({ n: demo.n, p: 0 });
    const avanzar = (p: number) => setDemo((d) => ({ ...d, p }));
    // Sin 3D la obra igual corre en el temporizador y muestra qué salió.
    const salio = e ? await e.construir(a, 7, avanzar) : await new Promise<boolean>((fin) => {
      const t0 = performance.now(), id = setInterval(() => { const p = Math.min(1, (performance.now() - t0) / 7000); avanzar(p); if (p >= 1) { clearInterval(id); fin(true); } }, 60);
    });
    setDemo((d) => ({ n: d.n + (salio ? 1 : 0), p: null }));
  }, [demo, sin3d]);

  const armando = demo.p !== null, hecho = !armando && demo.n > 0 && obraDe ? edificio(obraDe) : null, lleno = demo.n >= TURNO.length;
  const hh = `${String(Math.floor(hora) % 24).padStart(2, "0")}:${String(Math.floor((hora % 1) * 60)).padStart(2, "0")}`;
  const cambiarHora = (h: number) => { manual.current = true; setHora(h); esc.current?.hora(h); };
  const eligio = edificio(OPCIONES[elegida].a);

  return (
    <section id="pueblo" className="pueblo">
      <div className="escena" ref={marco}>
        <div className="cielo" ref={cielo} aria-hidden="true"><i /><i /><i /><b /><i /></div>
        <picture className={`poster${lista ? " fuera" : ""}`}>
          <source media="(max-width: 859px)" srcSet="/img/isla_movil.webp" />
          <img src="/img/isla.webp" alt="" fetchPriority="high" decoding="async" />
        </picture>
        <canvas ref={lienzo} role="img" aria-label={t.isla} className={lista ? "lista" : ""} />
      </div>

      <div className="capitulos">
        <div className="hero">
          <div className="hero-texto" ref={textoHero}>
            <h1>{t.h1[0]}<br />{t.h1[1]}</h1>
            <p>{t.bajada}</p>
            <BotonIOS t={t.tienda} />
          </div>
          <div className="temporizador" ref={temporizador} data-estado={armando ? "obra" : hecho ? "hecho" : "listo"}>
            <p className="globo"><Image src="/img/tero.webp" alt="" width={44} height={44} /><span><b>Tero</b>{armando ? t.reloj.nombreFases[fase(demo.p!)] : lleno ? t.reloj.lleno : t.reloj.aviso}</span></p>
            <div className="tarjeta">
              {hecho ? (
                <div className="salio" key={demo.n}>
                  <Image src={`/edificios/${hecho.id}.webp`} alt="" width={96} height={96} />
                  <p aria-live="polite"><b>{nombre(hecho, lang)}</b><span className={`rareza r${hecho.r}`}>{t.rarezas[hecho.r]}</span><small>{t.reloj.gente.replace("{n}", "2")}</small></p>
                </div>
              ) : (
                <>
                  <p className="etiqueta">{t.reloj.etiqueta}</p>
                  <p className="cuenta">{mmss(1500 * (1 - (demo.p ?? 0)))}</p>
                  <Fases t={t.reloj} p={demo.p ?? 0} />
                </>
              )}
              {!lleno && <button type="button" className="boton boton-ancho" onClick={construir} disabled={armando || (!lista && !sin3d)}>{armando ? t.reloj.construyendo : hecho ? t.reloj.otra : t.reloj.boton}</button>}
            </div>
          </div>
        </div>

        <article className="cap izq" ref={(x) => { caps.current.elige = x; }}>
          <div className="hoja">
            <h2>{t.elige.h}</h2>
            <p>{t.elige.p}</p>
            <p className="globo pide"><Image src="/img/lumi.webp" alt="" width={44} height={44} /><span aria-live="polite"><b>{t.elige.pide}</b>{t.elige.frases[elegida]}</span></p>
            <div className="cartas" role="radiogroup" aria-label={t.elige.h}>
              {OPCIONES.map((o, i) => (
                <button key={o.a} type="button" role="radio" aria-checked={elegida === i} className={`carta c${o.t}`} onClick={() => { setElegida(i); esc.current?.elegir(o.a); recalcular.current(); }}>
                  <Image src={`/edificios/${o.a}.webp`} alt="" width={112} height={112} />
                  <b>{t.tarjetas[o.t]}</b><small>{nombre(edificio(o.a), lang)}</small>
                </button>
              ))}
            </div>
          </div>
        </article>

        <article className="cap der largo" ref={(x) => { caps.current.foco = x; }}>
          <div className="hoja">
            <h2>{t.foco.h}</h2>
            <p>{t.foco.p}</p>
            <div className="obra"><p><b>{nombre(eligio, lang)}</b><span>{Math.round(avance * 100)}%</span></p><Fases t={t.reloj} p={avance} /></div>
          </div>
        </article>

        <article className="cap izq" ref={(x) => { caps.current.listo = x; }}>
          <div className="hoja">
            <h2>{t.listo.h}</h2>
            <p>{t.listo.p}</p>
          </div>
        </article>

        <article className="cap der medio" ref={(x) => { caps.current.noche = x; }}>
          <div className="hoja">
            <h2>{t.noche.h}</h2>
            <p>{t.noche.p}</p>
            <div className="hora">
              <label htmlFor="hora">{t.noche.hora}</label><output htmlFor="hora">{hh}</output>
              <input id="hora" type="range" min={0} max={23.9} step={0.1} value={hora} onChange={(ev) => cambiarHora(+ev.target.value)} aria-valuetext={hh} />
              <button type="button" className="suave" onClick={() => { const d = new Date(); cambiarHora(d.getHours() + d.getMinutes() / 60); }}>{t.noche.ahora}</button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

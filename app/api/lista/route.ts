import { IDIOMAS } from "@/lib/sitio";

/** Lista de espera: cada correo queda como contacto en Resend. No hay base de datos. */
const CORREO = /^[^\s@<>()",;:\\]+@[^\s@<>()",;:\\]+\.[^\s@<>()",;:\\.]{2,}$/;

const guardar = (clave: string, cuerpo: object) =>
  fetch("https://api.resend.com/contacts", {
    method: "POST", signal: AbortSignal.timeout(8000), cache: "no-store",
    headers: { Authorization: `Bearer ${clave}`, "Content-Type": "application/json", "User-Agent": "fogata-landing/1.0" },
    body: JSON.stringify(cuerpo),
  });

export async function POST(request: Request) {
  const clave = process.env.RESEND_API_KEY;
  if (!clave) return Response.json({ error: "cerrada" }, { status: 503 });
  // Sólo desde la propia página.
  const origen = request.headers.get("origin");
  if (!origen || !URL.canParse(origen) || new URL(origen).host !== request.headers.get("host")) return Response.json({ error: "origen" }, { status: 403 });

  let d: { correo?: unknown; lang?: unknown; web?: unknown };
  try { const x = await request.text(); if (x.length > 2000) throw 0; d = JSON.parse(x) ?? {}; } catch { return Response.json({ error: "datos" }, { status: 400 }); }
  // Campo escondido: una persona no lo ve, un robot lo completa. Se le responde que sí y no se guarda.
  if (d.web) return Response.json({ ok: true });
  const email = typeof d.correo === "string" ? d.correo.trim().toLowerCase() : "";
  if (email.length > 254 || !CORREO.test(email)) return Response.json({ error: "correo" }, { status: 422 });
  const idioma = (IDIOMAS as readonly unknown[]).includes(d.lang) ? (d.lang as string) : "en";

  try {
    // No se manda `unsubscribed`: así nunca se vuelve a suscribir a alguien que se dio de baja.
    let r = await guardar(clave, { email, properties: { idioma } });
    // Si la propiedad "idioma" no existe en Resend, se guarda igual sin ella.
    if ([400, 404, 422].includes(r.status)) r = await guardar(clave, { email });
    if (r.ok || r.status === 409) return Response.json({ ok: true });
    console.error("lista: Resend respondió", r.status);
  } catch (e) { console.error("lista: sin respuesta de Resend", e instanceof Error ? e.name : ""); }
  return Response.json({ error: "envio" }, { status: 502 });
}

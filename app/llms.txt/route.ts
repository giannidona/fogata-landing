import { EDIFICIOS } from "@/lib/catalogo";
import { APP_STORE_URL, CORREO, IDIOMAS, NOMBRE_IDIOMA, url } from "@/lib/sitio";
import { TEXTOS } from "@/lib/textos";

export const dynamic = "force-static";

/** Resumen en texto plano para asistentes y buscadores con IA. */
export function GET() {
  const t = TEXTOS.en;
  const s = `# Fogata

> ${t.descripcion}

- Platform: iPhone and iPad (no Android version)
- Status: ${APP_STORE_URL ? `available on the App Store: ${APP_STORE_URL}` : "coming soon to the App Store"}
- Price: US$2.99, one-time purchase. No subscription, ads, accounts or in-app purchases.
- App languages: English and Spanish
- Maker: visto studio, Buenos Aires (https://www.visto.studio)
- Contact: ${CORREO}

## How it works

1. ${t.elige.h} ${t.elige.p.replace(/ Try one:.*$/, "")}
2. ${t.foco.h} ${t.foco.p}
3. ${t.listo.h} ${t.listo.p}

Timers: Pomodoro 25/5, long Pomodoro 50/10, 52/17, 112/26, Ultradian 90/20, Animedoro 50/20, Flowtime, free timer (10 to 180 minutes) and custom blocks.

## Features

${t.detalles.lista.map(([a, b]) => `- ${a}: ${b}`).join("\n")}
- ${EDIFICIOS.length} buildings: ${EDIFICIOS.map((e) => e.en).join(", ")}.

## FAQ

${t.faq.lista.map(([q, a]) => `### ${q}\n${a}`).join("\n\n")}

## Pages

${IDIOMAS.map((l) => `- [${NOMBRE_IDIOMA[l]}](${url(l)}): ${TEXTOS[l].titulo}`).join("\n")}
`;
  return new Response(s, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

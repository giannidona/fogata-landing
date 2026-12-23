/** Datos del sitio que cambian con el lanzamiento. Se pueden pisar con variables de entorno en Vercel. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://fogata.visto.studio").replace(/\/$/, "");
/** Pegar acá el link del App Store cuando la app esté publicada: todos los botones cambian solos. */
export const APP_STORE_URL = process.env.NEXT_PUBLIC_APP_STORE_URL ?? "";
export const PRECIO = 2.99;
export const CORREO = "visto.std@gmail.com";

export const IDIOMAS = ["en", "es", "pt", "fr", "de", "it", "ja", "ko"] as const;
export type Idioma = (typeof IDIOMAS)[number];
export const NOMBRE_IDIOMA: Record<Idioma, string> = { en: "English", es: "Español", pt: "Português", fr: "Français", de: "Deutsch", it: "Italiano", ja: "日本語", ko: "한국어" };
export const OG_LOCALE: Record<Idioma, string> = { en: "en_US", es: "es_LA", pt: "pt_BR", fr: "fr_FR", de: "de_DE", it: "it_IT", ja: "ja_JP", ko: "ko_KR" };

export const ruta = (l: Idioma) => (l === "en" ? "/" : `/${l}`);
export const url = (l: Idioma) => (l === "en" ? `${SITE_URL}/` : `${SITE_URL}/${l}`);
/** hreflang de todas las versiones; inglés es la de por defecto. */
export const alternativas = () => ({ ...Object.fromEntries(IDIOMAS.map((l) => [l, url(l)])), "x-default": url("en") });
export const legal = (l: Idioma, p: "privacidad" | "soporte") => `https://www.visto.studio/${l === "es" ? "es" : "en"}/apps/fogata/${p}`;

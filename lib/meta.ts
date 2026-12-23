import type { Metadata } from "next";
import { alternativas, APP_STORE_URL, IDIOMAS, OG_LOCALE, PRECIO, SITE_URL, url, type Idioma } from "./sitio";
import { TEXTOS } from "./textos";

export function metadatos(l: Idioma): Metadata {
  const t = TEXTOS[l], og = `/og/${l}.jpg`, id = APP_STORE_URL.match(/id(\d+)/)?.[1];
  return {
    metadataBase: new URL(SITE_URL),
    title: t.titulo, description: t.descripcion, applicationName: "Fogata",
    alternates: { canonical: url(l), languages: alternativas() },
    openGraph: { type: "website", siteName: "Fogata", title: t.titulo, description: t.descripcion, url: url(l), locale: OG_LOCALE[l], alternateLocale: IDIOMAS.filter((x) => x !== l).map((x) => OG_LOCALE[x]), images: [{ url: og, width: 1200, height: 630, alt: t.ogAlt }] },
    twitter: { card: "summary_large_image", title: t.titulo, description: t.descripcion, images: [og] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    category: "productivity",
    ...(id ? { itunes: { appId: id } } : {}),
  };
}

/** Datos estructurados. Sin puntajes ni reseñas: se agregan cuando existan de verdad. */
export function datos(l: Idioma) {
  const t = TEXTOS[l], org = { "@type": "Organization", "@id": "https://www.visto.studio/#org", name: "visto studio", url: "https://www.visto.studio" };
  return {
    "@context": "https://schema.org",
    "@graph": [
      org,
      { "@type": "WebSite", "@id": `${SITE_URL}/#web`, url: url(l), name: "Fogata", inLanguage: l, publisher: { "@id": org["@id"] } },
      {
        "@type": "MobileApplication", "@id": `${SITE_URL}/#app`, name: "Fogata", description: t.descripcion, url: url(l), image: `${SITE_URL}/icono-512.png`, screenshot: `${SITE_URL}/og/${l}.jpg`,
        operatingSystem: "iOS, iPadOS", applicationCategory: "ProductivityApplication", applicationSubCategory: "Pomodoro timer", inLanguage: ["en", "es"], publisher: { "@id": org["@id"] },
        featureList: ["Pomodoro 25/5", "Pomodoro 50/10", "52/17", "112/26", "Ultradian 90/20", "Animedoro", "Flowtime", "Live Activity", "Dynamic Island", "Streaks", "Statistics"],
        ...(APP_STORE_URL ? { installUrl: APP_STORE_URL, offers: { "@type": "Offer", price: PRECIO, priceCurrency: "USD", availability: "https://schema.org/InStock", url: APP_STORE_URL } } : {}),
      },
      { "@type": "FAQPage", "@id": `${url(l)}#faq`, inLanguage: l, mainEntity: t.faq.lista.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  };
}

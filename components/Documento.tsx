import localFont from "next/font/local";
import type { Idioma } from "@/lib/sitio";
import "@/app/globals.css";

const serif = localFont({ src: "../app/fuentes/serif.woff2", weight: "200 900", variable: "--f-serif", display: "swap", adjustFontFallback: "Times New Roman" });
const sans = localFont({ src: "../app/fuentes/nunito.woff2", weight: "200 1000", variable: "--f-sans", display: "swap" });

export function Documento({ lang, children }: { lang: Idioma; children: React.ReactNode }) {
  return (
    <html lang={lang === "pt" ? "pt-BR" : lang} className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}

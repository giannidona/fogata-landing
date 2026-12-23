import type { Metadata } from "next";
import { Documento } from "@/components/Documento";
import { TEXTOS } from "@/lib/textos";

export const metadata: Metadata = { title: "404 · Fogata", robots: { index: false } };

export default function NoEsta() {
  const [h, volver] = TEXTOS.en.noEsta;
  return (
    <Documento lang="en">
      <main className="no-esta">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/isla_vacia.webp" alt="" width={1200} height={750} />
        <h1>{h}</h1>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="boton" href="/">{volver}</a>
      </main>
    </Documento>
  );
}

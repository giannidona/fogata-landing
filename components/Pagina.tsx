import { datos } from "@/lib/meta";
import { IDIOMAS, legal, NOMBRE_IDIOMA, PRECIO, ruta, type Idioma } from "@/lib/sitio";
import { TEXTOS } from "@/lib/textos";
import { Barra } from "./Barra";
import { Anotarse, BotonIOS, type Tienda } from "./BotonIOS";
import { Catalogo } from "./Catalogo";
import { Metodos } from "./Metodos";
import { Pueblo } from "./Pueblo";

export function Pagina({ lang }: { lang: Idioma }) {
  const t = TEXTOS[lang];
  // Se decide al compilar: después de cargar RESEND_API_KEY hay que volver a publicar.
  const tienda: Tienda = { ...t.tienda, abierta: !!process.env.RESEND_API_KEY, lang };
  const precio = new Intl.NumberFormat({ es: "es-AR", pt: "pt-BR" }[lang as string] ?? lang, { minimumFractionDigits: 2 }).format(PRECIO);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos(lang)).replace(/</g, "\\u003c") }} />
      <a className="saltar" href="#edificios">{t.saltar}</a>
      <Barra lang={lang} t={{ nav: t.nav, idioma: t.idioma, tienda }} sugerencias={Object.fromEntries(IDIOMAS.map((l) => [l, TEXTOS[l].sugerencia]))} />
      <main>
        <Pueblo lang={lang} t={{ h1: t.h1, bajada: t.bajada, pista: t.pista, isla: t.isla, reloj: t.reloj, tienda, elige: t.elige, foco: t.foco, listo: t.listo, noche: t.noche, tarjetas: t.catalogo.tarjetas, rarezas: t.catalogo.rarezas }} />

        <div className="papel">
          <section id="edificios" className="bloque">
            <header><h2>{t.catalogo.h}</h2><p>{t.catalogo.p}</p></header>
            <Catalogo lang={lang} t={t.catalogo} />
          </section>

          <section id="metodos" className="bloque">
            <header><h2>{t.metodos.h}</h2><p>{t.metodos.p}</p></header>
            <Metodos t={t.metodos} rarezas={t.catalogo.rarezas} />
          </section>

          <section className="bloque detalles">
            <h2>{t.detalles.h}</h2>
            <dl>{t.detalles.lista.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
          </section>

          <section id="precio" className="bloque precio">
            <div><h2>{t.precio.h}</h2><p>{t.precio.p}</p></div>
            <div className="boleta">
              <p className="monto"><small>US$</small>{precio}<span>{t.precio.una}</span></p>
              <ul>{t.precio.no.map((x) => <li key={x}>{x}</li>)}</ul>
              <BotonIOS t={tienda} />
              <p className="nota">{t.precio.nota}</p>
            </div>
          </section>

          <section id="faq" className="bloque faq">
            <h2>{t.faq.h}</h2>
            <div>{t.faq.lista.map(([q, a], i) => <details key={q} open={i === 0}><summary><h3>{q}</h3></summary><p>{a}</p></details>)}</div>
          </section>
        </div>

        <section className="cierre">
          <p className="wordmark" aria-hidden="true">Fogata</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/isla_vacia.webp" alt="" width={1400} height={875} loading="lazy" />
          <div>
            <h2>{t.cierre.h}</h2>
            <p>{t.cierre.p}</p>
            <Anotarse t={tienda} />
          </div>
        </section>
      </main>
      <footer>
        <p>{t.pie.hecho} <a href="https://www.visto.studio">visto studio</a></p>
        <ul>
          <li><a href={legal(lang, "privacidad")}>{t.pie.privacidad}</a></li>
          <li><a href={legal(lang, "soporte")}>{t.pie.soporte}</a></li>
        </ul>
        <ul aria-label={t.idioma}>{IDIOMAS.map((l) => <li key={l}><a href={ruta(l)} hrefLang={l} lang={l} aria-current={l === lang ? "page" : undefined}>{NOMBRE_IDIOMA[l]}</a></li>)}</ul>
      </footer>
    </>
  );
}

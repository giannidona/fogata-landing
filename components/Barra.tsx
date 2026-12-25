"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { IDIOMAS, NOMBRE_IDIOMA, ruta, type Idioma } from "@/lib/sitio";
import type { Textos } from "@/lib/textos";
import { BotonIOS, type Tienda } from "./BotonIOS";

const LARGO = 25 * 60;

/** Barra de arriba. El reloj baja de 25:00 a 0:00 a medida que se lee la página. */
export function Barra({ lang, t, sugerencias }: { lang: Idioma; t: Pick<Textos, "nav" | "idioma"> & { tienda: Tienda }; sugerencias: Record<string, string> }) {
  const num = useRef<HTMLSpanElement>(null), aro = useRef<SVGCircleElement>(null), menu = useRef<HTMLDetailsElement>(null);
  const [otra, setOtra] = useState<Idioma | null>(null);

  useEffect(() => {
    let cola = 0;
    const pintar = () => {
      cola = 0;
      const alto = document.documentElement.scrollHeight - innerHeight, p = alto > 0 ? Math.min(1, Math.max(0, scrollY / alto)) : 0, s = Math.round(LARGO * (1 - p));
      if (num.current) num.current.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
      aro.current?.style.setProperty("stroke-dashoffset", String(50.3 * p));
    };
    const pedir = () => { cola ||= requestAnimationFrame(pintar); };
    pintar();
    addEventListener("scroll", pedir, { passive: true }); addEventListener("resize", pedir);
    const cerrar = (e: MouseEvent) => { if (menu.current?.open && !menu.current.contains(e.target as Node)) menu.current.open = false; };
    document.addEventListener("click", cerrar);
    // Si el navegador está en otro de los idiomas, se ofrece. Nunca se redirige solo: así cada versión se indexa bien.
    const suyo = navigator.languages.map((x) => x.slice(0, 2)).find((x): x is Idioma => (IDIOMAS as readonly string[]).includes(x));
    let visto = false; try { visto = !!sessionStorage.getItem("fogata-idioma"); } catch {}
    const id = setTimeout(() => { if (suyo && suyo !== lang && !visto) setOtra(suyo); }, 1200), fuera = setTimeout(() => setOtra(null), 12000);
    return () => { removeEventListener("scroll", pedir); removeEventListener("resize", pedir); document.removeEventListener("click", cerrar); clearTimeout(id); clearTimeout(fuera); };
  }, [lang]);
  const listo = () => { try { sessionStorage.setItem("fogata-idioma", "1"); } catch {} setOtra(null); };

  return (
    <header className="barra">
      <div className="barra-dentro">
        <a className="marca" href="#pueblo">Fogata</a>
        <span className="reloj-nav" aria-hidden="true">
          <svg viewBox="0 0 20 20" width="18" height="18"><circle cx="10" cy="10" r="8" /><circle ref={aro} cx="10" cy="10" r="8" /></svg>
          <span ref={num}>25:00</span>
        </span>
        <nav>{["edificios", "metodos", "precio"].map((id, i) => <a key={id} href={`#${id}`}>{t.nav[i]}</a>)}</nav>
        <details className="idiomas" ref={menu}>
          <summary aria-label={t.idioma}><span>{lang.toUpperCase()}</span></summary>
          <ul>{IDIOMAS.map((l) => <li key={l}><Link href={ruta(l)} hrefLang={l} lang={l} prefetch={false} onClick={listo} aria-current={l === lang ? "page" : undefined}>{NOMBRE_IDIOMA[l]}</Link></li>)}</ul>
        </details>
        <BotonIOS t={t.tienda} chico />
      </div>
      {otra && (
        <p className="otra" lang={otra}>
          <Link href={ruta(otra)} hrefLang={otra} onClick={listo}>{sugerencias[otra]}</Link>
          <button type="button" onClick={listo} aria-label="✕">✕</button>
        </p>
      )}
    </header>
  );
}

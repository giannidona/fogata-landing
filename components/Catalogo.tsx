"use client";
import Image from "next/image";
import { useState } from "react";
import { EDIFICIOS, nombre, TARJETAS, type Tarjeta } from "@/lib/catalogo";
import type { Textos } from "@/lib/textos";

/** Los 36 edificios sobre el pasto, sin cajas: al filtrar, los demás se apagan pero no se mueven. */
export function Catalogo({ lang, t }: { lang: string; t: Textos["catalogo"] }) {
  const [f, setF] = useState<Tarjeta | null>(null);
  return (
    <>
      <div className="filtros" role="group" aria-label={t.h}>
        <button type="button" aria-pressed={!f} onClick={() => setF(null)}>{t.todos}</button>
        {TARJETAS.map((x, i) => <button key={x} type="button" className={x} aria-pressed={f === x} onClick={() => setF(f === x ? null : x)}>{t.tarjetas[i]}</button>)}
      </div>
      <ul className="edificios">
        {EDIFICIOS.map((e) => (
          <li key={e.id} data-apagado={f !== null && f !== e.t}>
            <Image src={`/edificios/${e.id}.webp`} alt="" width={150} height={150} sizes="150px" />
            <b lang={lang === "es" ? undefined : "en"}>{nombre(e, lang)}</b>
            <span className={`rareza r${e.r}`}>{t.rarezas[e.r]}</span>
          </li>
        ))}
      </ul>
      {t.nota && <p className="nota">{t.nota}</p>}
    </>
  );
}

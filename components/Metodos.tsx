"use client";
import Image from "next/image";
import { useState } from "react";
import { METODOS, tamano, TAMANOS } from "@/lib/catalogo";
import type { Textos } from "@/lib/textos";

export function Metodos({ t, rarezas }: { t: Textos["metodos"]; rarezas: string[] }) {
  const [min, setMin] = useState(25), [metodo, setMetodo] = useState<string | null>(METODOS[0][0]);
  const i = tamano(min), s = TAMANOS[i];
  return (
    <div className="metodos">
      <div className="regla">
        <p className="minutos"><b>{min}</b><label htmlFor="min">{t.minutos}</label></p>
        <input id="min" type="range" min={10} max={180} value={min} onChange={(e) => { setMin(+e.target.value); setMetodo(null); }} style={{ "--p": `${((min - 10) / 170) * 100}%` } as React.CSSProperties} />
        <div className="chips">{METODOS.map(([n, m]) => <button key={n} type="button" aria-pressed={metodo === n} onClick={() => { setMin(m); setMetodo(n); }}>{n}</button>)}</div>
        <p className="nota">{t.libres}</p>
      </div>
      <div className="resultado" aria-live="polite">
        <div className="maqueta"><Image key={s.id} src={`/edificios/${s.id}.webp`} alt="" width={300} height={300} style={{ width: `${[46, 60, 78, 100][i]}%` }} /></div>
        <p className="talla"><b>{t.tamanos[i]}</b><span>{t.suman}: +{s.gente}</span></p>
        <p className="suerte">{t.suerte}</p>
        <ul>{s.odds.map((o, k) => <li key={k} className={`r${k}`}><span>{rarezas[k]}</span><i><b style={{ width: `${o}%` }} /></i><em>{o}%</em></li>)}</ul>
      </div>
    </div>
  );
}

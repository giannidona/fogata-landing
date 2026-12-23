"use client";
import { useRef } from "react";
import { APP_STORE_URL, CORREO } from "@/lib/sitio";
import type { Textos } from "@/lib/textos";

/** Botón del App Store. Mientras no haya link, cuenta que falta poco y ofrece avisar por correo. */
export function BotonIOS({ t, chico }: { t: Textos["tienda"]; chico?: boolean }) {
  const d = useRef<HTMLDialogElement>(null);
  const cuerpo = (
    <>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="2.2" /><path d="M10.5 5h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      {chico && <><span className="largo-txt">iPhone · iPad</span><span className="corto-txt">iOS</span></>}
      {!chico && <span>{APP_STORE_URL ? t.enTienda : t.pronto}</span>}
    </>
  );
  const clase = `boton${chico ? " boton-chico" : ""}`;
  if (APP_STORE_URL) return <a className={clase} href={APP_STORE_URL} aria-label={t.enTienda}>{cuerpo}</a>;
  return (
    <>
      <button type="button" className={clase} onClick={() => d.current?.showModal()} aria-label={chico ? t.pronto : undefined}>{cuerpo}</button>
      <dialog ref={d} className="aviso" aria-label={t.pronto} onClick={(e) => { if (e.target === d.current) d.current.close(); }}>
        <div>
          <p className="aviso-h">{t.pronto}</p>
          <p>{t.explica}</p>
          <a className="boton" href={`mailto:${CORREO}?subject=${encodeURIComponent(t.asunto)}`}>{t.avisar}</a>
          <button type="button" className="aviso-x" onClick={() => d.current?.close()} aria-label="✕">✕</button>
        </div>
      </dialog>
    </>
  );
}

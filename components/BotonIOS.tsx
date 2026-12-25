"use client";
import Image from "next/image";
import { useId, useRef, useState } from "react";
import { APP_STORE_URL, CORREO, type Idioma } from "@/lib/sitio";
import type { Textos } from "@/lib/textos";

/** Textos del botón, más si la lista de espera está abierta (hay clave de Resend). */
export type Tienda = Textos["tienda"] & { abierta: boolean; lang: Idioma };

function Lista({ t }: { t: Tienda }) {
  const id = useId(), l = t.lista;
  const [estado, setEstado] = useState<"" | "enviando" | "listo" | "mal" | "error">("");
  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (estado === "enviando") return;
    const f = new FormData(e.currentTarget), correo = String(f.get("correo") ?? "").trim();
    if (!/^\S+@\S+\.\S{2,}$/.test(correo)) { setEstado("mal"); return; }
    setEstado("enviando");
    try {
      const r = await fetch("/api/lista", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ correo, web: f.get("web"), lang: t.lang }) });
      setEstado(r.ok ? "listo" : r.status === 422 ? "mal" : "error");
    } catch { setEstado("error"); }
  }
  if (estado === "listo") return <div className="lista-ok" role="status"><Image src="/img/lumi.webp" alt="" width={72} height={72} /><p><b>{l.listo}</b>{l.gracias}</p></div>;
  const falla = estado === "mal" ? l.mal : estado === "error" ? l.error : "";
  return (
    <form className="lista" onSubmit={enviar} noValidate>
      <label htmlFor={id}>{l.campo}</label>
      <div className="lista-fila">
        <input id={id} name="correo" type="email" autoComplete="email" inputMode="email" maxLength={254} placeholder={l.ejemplo} required aria-invalid={estado === "mal"} aria-describedby={`${id}e`} onChange={() => { if (falla) setEstado(""); }} />
        <button type="submit" className="boton" disabled={estado === "enviando"}>{estado === "enviando" ? l.enviando : l.enviar}</button>
      </div>
      <div className="trampa" aria-hidden="true"><input name="web" type="text" tabIndex={-1} autoComplete="off" /></div>
      <p id={`${id}e`} className="lista-error" role="alert" hidden={!falla}>{falla}</p>
      <p className="nota">{l.nota}</p>
    </form>
  );
}

/** Formulario a la vista, para el cierre de la página. */
export function Anotarse({ t }: { t: Tienda }) {
  return t.abierta && !APP_STORE_URL ? <Lista t={t} /> : <BotonIOS t={t} />;
}

/** Botón del App Store. Mientras no haya link, abre la lista de espera (o un correo, si la lista no está configurada). */
export function BotonIOS({ t, chico }: { t: Tienda; chico?: boolean }) {
  const d = useRef<HTMLDialogElement>(null);
  const texto = t.abierta ? t.lista.boton : t.pronto;
  const cuerpo = (
    <>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="2.2" /><path d="M10.5 5h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      {chico && <><span className="largo-txt">{t.abierta && !APP_STORE_URL ? texto : "iPhone · iPad"}</span><span className="corto-txt">iOS</span></>}
      {!chico && <span>{APP_STORE_URL ? t.enTienda : texto}</span>}
    </>
  );
  const clase = `boton${chico ? " boton-chico" : ""}`;
  if (APP_STORE_URL) return <a className={clase} href={APP_STORE_URL} aria-label={t.enTienda}>{cuerpo}</a>;
  return (
    <>
      <button type="button" className={clase} onClick={() => d.current?.showModal()} aria-label={chico ? texto : undefined}>{cuerpo}</button>
      <dialog ref={d} className="aviso" aria-label={t.pronto} onClick={(e) => { if (e.target === d.current) d.current.close(); }}>
        <div>
          <p className="aviso-h">{t.pronto}</p>
          {t.abierta ? <><p>{t.lista.explica}</p><Lista t={t} /></> : <><p>{t.explica}</p><a className="boton" href={`mailto:${CORREO}?subject=${encodeURIComponent(t.asunto)}`}>{t.avisar}</a></>}
          <button type="button" className="aviso-x" onClick={() => d.current?.close()} aria-label="✕">✕</button>
        </div>
      </dialog>
    </>
  );
}

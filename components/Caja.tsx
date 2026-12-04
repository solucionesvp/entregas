/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import type { Paso } from "./Pasos";

type Props = { persona: string; pasos: Paso[]; base: string; abierta: boolean; tope: number; completo: (i: number) => boolean; onAbrir: () => void; ir: (i: number) => void; carta: () => void; sobre: () => void };

export function Caja({ persona, pasos, base, abierta, tope, completo, onAbrir, ir, carta, sobre }: Props) {
  const [levantando, setLevantando] = useState(false);

  if (!abierta) {
    return (
      <section className="escena">
        <img className="logo" src="/marca/allitron-dark.svg" alt="Allitron" />
        <div className="centro">
          <h1>Ahora, tu caja.</h1>
          <p className="sub">Adentro está todo lo de tu negocio.</p>
          <button type="button" className={`caja ${levantando ? "levantando" : ""}`} aria-label="Levantar la tapa de la caja" disabled={levantando}
            onClick={() => { setLevantando(true); const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches; setTimeout(onAbrir, quieto ? 50 : 1500); }}>
            <span className="c-fondo"><span>Para {persona}</span></span>
            <span className="c-tapa"><img src="/marca/allitron-dark.svg" alt="" /></span>
          </button>
          <p className="toca">Toca la tapa para levantarla</p>
        </div>
      </section>
    );
  }

  const siguiente = Math.min(tope, pasos.length - 1);
  return (
    <section className="dentro">
      <img className="logo" src="/marca/allitron-dark.svg" alt="Allitron" />
      <h1>Dentro de tu caja.</h1>
      <p className="sub">Se abre una parte a la vez.</p>
      <ol className="piezas">
        {pasos.map((p, i) => {
          const cerrada = i > tope;
          const lista = p.requisitos.length > 0 && completo(i);
          return (
            <li key={p.id} className={`${i === siguiente && !lista ? "toca-ahora" : ""}`}>
              <button type="button" disabled={cerrada} onClick={() => ir(i)}>
                <span className="mini">{p.mini ? <img src={p.mini.startsWith("/") ? p.mini : `${base}/${p.mini}`} alt="" /> : <b>{i + 1}</b>}</span>
                <span className="datos"><strong>{p.nombre}</strong><small>{p.resumen}</small></span>
                <span className="estado">{lista ? "✓" : cerrada ? "Cerrada" : "Abrir"}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="enlaces-caja"><button type="button" onClick={carta}>Leer la carta otra vez</button><button type="button" onClick={sobre}>Ver el sobre</button></p>
    </section>
  );
}

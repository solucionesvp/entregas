/* eslint-disable @next/next/no-img-element */
"use client";
import { useEffect, useState } from "react";

const lacre = "M60 4C72 3 79 11 89 14s19 9 21 20 8 17 7 28-8 17-11 27-11 20-23 21-18 8-29 6-17-9-27-12S9 93 8 81 2 63 4 52s11-17 14-27 12-17 23-18 9-3 19-3Z";

function Sello({ lado }: { lado: "izq" | "der" }) {
  return (
    <svg className={`mitad ${lado}`} viewBox="0 0 120 112" aria-hidden="true">
      <defs>
        <radialGradient id={`cera-${lado}`} cx="38%" cy="30%" r="80%">
          <stop offset="0" stopColor="#FFAE7E" /><stop offset=".5" stopColor="#E9743A" /><stop offset="1" stopColor="#A84418" />
        </radialGradient>
      </defs>
      <path d={lacre} fill={`url(#cera-${lado})`} />
      <circle cx="61" cy="55" r="35" fill="none" stroke="#8F3610" strokeOpacity=".45" strokeWidth="2.5" />
      <circle cx="61" cy="56.5" r="35" fill="none" stroke="#FFD0B0" strokeOpacity=".45" strokeWidth="1" />
      <text x="62" y="72" textAnchor="middle" className="inicial" fill="#FFD0B0" fillOpacity=".55">A</text>
      <text x="61" y="70.5" textAnchor="middle" className="inicial" fill="#93380F">A</text>
    </svg>
  );
}

export function Sobre({ persona, negocio, saludo, onAbierto }: { persona: string; negocio: string; saludo: string; onAbierto: () => void }) {
  const [abierto, setAbierto] = useState(false);
  useEffect(() => {
    if (!abierto) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(onAbierto, quieto ? 100 : 2600);
    return () => clearTimeout(t);
  }, [abierto, onAbierto]);

  return (
    <section className="escena">
      <img className="logo" src="/marca/allitron-dark.svg" alt="Allitron" />
      <div className="centro">
        <h1>{persona}, esto es para ti.</h1>
        <p className="sub">{negocio}</p>
        <button type="button" className={`sobre ${abierto ? "abierto" : ""}`} aria-label="Romper el sello y abrir el sobre" onClick={() => setAbierto(true)} disabled={abierto}>
          <span className="s-fondo" />
          <span className="s-hoja"><b>{saludo}</b><i /><i /><i /><i /></span>
          <svg className="s-frente" viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0 300 215 0 400Z" fill="#F6F4EF" /><path d="M600 0 300 215 600 400Z" fill="#F2F0EA" />
            <path d="M0 400 272 196Q300 176 328 196L600 400Z" fill="#FCFBF8" />
            <path d="M0 400 272 196Q300 176 328 196L600 400" fill="none" stroke="#101820" strokeOpacity=".07" strokeWidth="2" />
          </svg>
          <span className="s-solapa">
            <svg viewBox="0 0 600 250" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H600L326 232Q300 252 274 232Z" fill="#FAF8F4" /></svg>
          </span>
          <span className="s-sello"><Sello lado="izq" /><Sello lado="der" /></span>
        </button>
        <p className="toca" role="status">{abierto ? "Abriendo…" : "Toca el sello para abrirlo"}</p>
      </div>
    </section>
  );
}

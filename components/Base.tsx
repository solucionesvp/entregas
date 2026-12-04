/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";

/** Voz guía: una sola línea junto a Alli. */
export function Alli({ mensaje }: { mensaje: string }) {
  return (
    <p className="alli">
      <img src="/marca/alli-faq-160.webp" alt="Alli" width={44} height={44} />
      <span>{mensaje}</span>
    </p>
  );
}

/** Cuenta como leído solo cuando la persona lo confirma. */
export function Confirmar({ hecho, onClick, texto = "Ya lo leí", disabled = false }: { hecho: boolean; onClick: () => void; texto?: string; disabled?: boolean }) {
  return (
    <button type="button" className={`confirmar ${hecho ? "si" : ""}`} aria-pressed={hecho} onClick={onClick} disabled={hecho || disabled}>
      {hecho ? "✓ Listo" : texto}
    </button>
  );
}

export function Copiar({ texto }: { texto: string }) {
  const [aviso, setAviso] = useState("Copiar");
  return (
    <button type="button" className="secundario" aria-live="polite" onClick={async () => {
      try { await navigator.clipboard.writeText(texto); setAviso("Copiado"); } catch { setAviso("Selecciona y copia"); }
    }}>{aviso}</button>
  );
}

export function Firma() {
  return <span className="hecho">Hecho por <a href="https://somoslazaro.com" target="_blank" rel="noreferrer">somoslazaro.com</a></span>;
}

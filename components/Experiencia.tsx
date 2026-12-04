"use client";
import { useCallback, useEffect, useState } from "react";
import type { Entrega } from "@/lib/tipos";
import { Alli, Firma } from "./Base";
import { Caja } from "./Caja";
import { Carta } from "./Carta";
import { armarPasos } from "./Pasos";
import { Sobre } from "./Sobre";

type Vista = "sobre" | "carta" | "caja" | number;

export function Experiencia({ e, slug }: { e: Entrega; slug: string }) {
  const pasos = armarPasos(e);
  const clave = `entrega:${slug}:v3`;
  const base = `/e/${slug}`;
  const [marcas, setMarcas] = useState<string[]>([]);
  const [vista, setVista] = useState<Vista>("sobre");
  const [libre, setLibre] = useState(false); // solo borrador
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    try {
      const g = JSON.parse(localStorage.getItem(clave) ?? "[]");
      if (Array.isArray(g)) { setMarcas(g); if (g.includes("caja")) setVista("caja"); }
    } catch { /* sin almacenamiento: el avance vive en memoria */ }
    setCargado(true);
  }, [clave]);
  useEffect(() => {
    if (!cargado) return;
    try { localStorage.setItem(clave, JSON.stringify(marcas)); } catch { /* ver arriba */ }
  }, [marcas, cargado, clave]);

  const ir = useCallback((v: Vista) => { setVista(v); window.scrollTo({ top: 0 }); }, []);
  const abrirCarta = useCallback(() => ir("carta"), [ir]);
  const m = { hecho: (id: string) => marcas.includes(id), marcar: (id: string) => setMarcas((x) => (x.includes(id) ? x : [...x, id])) };
  const faltan = (i: number) => pasos[i].requisitos.filter((r) => !marcas.includes(r)).length;
  const primeroPendiente = pasos.findIndex((_, i) => faltan(i) > 0);
  const tope = libre || primeroPendiente < 0 ? pasos.length - 1 : primeroPendiente;

  const i = typeof vista === "number" ? vista : -1;
  const paso = i >= 0 ? pasos[i] : null;
  const total = pasos.reduce((n, p) => n + p.requisitos.length, 0);
  const listos = pasos.reduce((n, p, k) => n + p.requisitos.length - faltan(k), 0);

  if (!cargado) return <main className="escena" />;

  return (
    <>
      {paso && (
        <header className="barra">
          <nav aria-label="Navegación">
            <button type="button" onClick={() => ir("caja")}>‹ Tu caja</button>
            <strong>{paso.nombre}</strong>
            <span>{i + 1} de {pasos.length}</span>
          </nav>
          <div className="progreso"><div style={{ width: `${total ? (listos / total) * 100 : 0}%` }} /></div>
        </header>
      )}

      <main>
        {vista === "sobre" && <Sobre persona={e.persona} negocio={e.negocio} saludo={e.carta.saludo} onAbierto={abrirCarta} />}
        {vista === "carta" && <Carta e={e} m={m} seguir={() => ir("caja")} />}
        {vista === "caja" && (
          <Caja persona={e.persona} pasos={pasos} base={base} abierta={m.hecho("caja")} tope={tope} completo={(k) => faltan(k) === 0}
            onAbrir={() => { m.marcar("caja"); window.scrollTo({ top: 0 }); }} ir={ir} carta={() => ir("carta")} sobre={() => ir("sobre")} />
        )}
        {paso && (
          <section key={paso.id} className="paso">
            <h1>{paso.titulo}</h1>
            <Alli mensaje={paso.alli} />
            <div className="cuerpo"><paso.Cuerpo e={e} base={base} m={m} /></div>
            <div className="pie-paso">
              {i < pasos.length - 1 && (
                <>
                  <button type="button" className="principal" disabled={!libre && faltan(i) > 0} onClick={() => ir(i + 1)}>Abrir: {pasos[i + 1].nombre}</button>
                  <p role="status">{faltan(i) > 0 ? `Te ${faltan(i) === 1 ? "falta 1 punto" : `faltan ${faltan(i)} puntos`} para continuar.` : "Parte completa."}</p>
                </>
              )}
              <button type="button" className="volver" onClick={() => ir("caja")}>Volver a la caja</button>
            </div>
          </section>
        )}
      </main>

      <footer className="pie"><Firma /></footer>

      {e.estado !== "lista" && (
        <details className="borrador">
          <summary>Borrador · {e.pendientes.length}</summary>
          <ul>{e.pendientes.map((p) => <li key={p}>{p}</li>)}</ul>
          <button type="button" onClick={() => { setLibre((v) => !v); m.marcar("caja"); ir("caja"); }}>{libre ? "Volver a bloquear" : "Desbloquear todo"}</button>
          <button type="button" onClick={() => { setMarcas([]); setLibre(false); ir("sobre"); }}>Empezar de cero</button>
        </details>
      )}
    </>
  );
}

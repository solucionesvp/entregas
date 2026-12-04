"use client";
import type { Entrega } from "@/lib/tipos";
import type { Marcas } from "./Pasos";
import { Firma } from "./Base";

export function Carta({ e, m, seguir }: { e: Entrega; m: Marcas; seguir: () => void }) {
  const total = e.carta.parrafos.length;
  let vistos = 1;
  while (vistos < total && m.hecho(`carta-${vistos - 1}`)) vistos++;
  const completa = m.hecho(`carta-${total - 1}`);
  return (
    <section className="lectura">
      <article className="carta">
        <p className="saludo">{e.carta.saludo}</p>
        {e.carta.parrafos.slice(0, vistos).map((p) => <p key={p} className="entra">{p}</p>)}
        {!completa && <button type="button" className="secundario" onClick={() => m.marcar(`carta-${vistos - 1}`)}>{vistos < total ? "Seguir leyendo" : "Terminé de leer"}</button>}
        {completa && (
          <div className="firma-carta entra">
            <p>{e.carta.despedida}</p>
            <strong>Equipo Allitron</strong>
            <Firma />
          </div>
        )}
      </article>
      {completa && <button type="button" className="principal entra" onClick={seguir}>Continuar a tu caja</button>}
    </section>
  );
}

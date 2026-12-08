/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import type { Entrega, Lado, Publicacion } from "@/lib/tipos";
import { Confirmar, Copiar } from "./Base";

export type Marcas = { hecho: (id: string) => boolean; marcar: (id: string) => void };
type P = { e: Entrega; base: string; m: Marcas };

export type Paso = { id: string; nombre: string; resumen: string; mini?: string; titulo: string; alli: string; requisitos: string[]; Cuerpo: (p: P) => React.ReactNode };

function Conexion({ e, m }: P) {
  const [abierta, setAbierta] = useState<number | null>(null);
  return (
    <>
      {e.video && <video className="video" src={e.video} controls playsInline preload="metadata" onEnded={() => m.marcar("video")} />}
      <p className="indicacion">Toca cada una, en orden, para ver qué hace.</p>
      <ol className="conexion">
        {e.conexion.map((c, i) => {
          const libre = i === 0 || m.hecho(`con-${i - 1}`);
          const ver = abierta === i || m.hecho(`con-${i}`);
          return (
            <li key={c.titulo} className={`tarjeta ${ver ? "activa" : ""}`}>
              <button type="button" disabled={!libre} aria-expanded={ver} onClick={() => setAbierta(i)}><span>{i + 1}</span>{c.titulo}</button>
              {ver && <div className="entra"><p>{c.texto}</p><Confirmar hecho={m.hecho(`con-${i}`)} onClick={() => m.marcar(`con-${i}`)} texto="Entendido" /></div>}
            </li>
          );
        })}
      </ol>
    </>
  );
}

function Vista({ base, lado, borrador }: { base: string; lado: Lado; borrador: boolean }) {
  return (
    <figure className="vista entra">
      {lado.imagen && <a href={`${base}/${lado.imagen}`} target="_blank" rel="noreferrer"><img src={`${base}/${lado.imagen}`} alt={lado.alt ?? ""} /></a>}
      {lado.avatar && <img className="avatar" src={`${base}/${lado.avatar}`} alt="Foto de perfil profesional" />}
      {lado.datos && <ul>{lado.datos.map((d) => <li key={d}>{d}</li>)}</ul>}
      {lado.nota && <figcaption>{lado.nota}</figcaption>}
      {lado.avatar && lado.imagen && (
        <div className="acciones centradas">
          <a className="secundario" href={`${base}/${lado.imagen}`} download>Descargar portada</a>
          <a className="secundario" href={`${base}/${lado.avatar}`} download>Descargar perfil</a>
        </div>
      )}
      {borrador && lado.pendiente && <p className="hueco">Pendiente: {lado.pendiente}</p>}
    </figure>
  );
}

function Comparacion({ c, i, base, m, borrador }: { c: Entrega["comparaciones"][number]; i: number; base: string; m: Marcas; borrador: boolean }) {
  const momentos = [
    { nombre: "Antes", lado: c.antes },
    { nombre: c.despues.imagen ? "Después" : "Así debe quedar", lado: c.despues },
  ];
  const listo = m.hecho(`cmp-${i}`);
  const [n, setN] = useState(0);
  const [visto, setVisto] = useState(0);
  const ver = (k: number) => { setN(k); setVisto((v) => Math.max(v, k)); };
  const todo = listo || visto === momentos.length - 1;
  return (
    <div className="comparacion">
      <h2>{c.titulo}</h2>
      <div className="segmentos" role="group" aria-label="Momento">
        {momentos.map((x, k) => <button key={x.nombre} type="button" aria-pressed={k === n} disabled={!listo && k > visto + 1} onClick={() => ver(k)}>{x.nombre}</button>)}
      </div>
      <Vista key={n} base={base} lado={momentos[n].lado} borrador={borrador} />
      {n > 0 && <p className="frase entra">{c.frase}</p>}
      <div className="centro-btn">
        {!todo ? <button type="button" className="secundario" onClick={() => ver(n + 1)}>Ver: {momentos[n + 1].nombre.toLowerCase()}</button>
          : <Confirmar hecho={listo} onClick={() => m.marcar(`cmp-${i}`)} texto="Entendí el cambio" />}
      </div>
    </div>
  );
}

function Cambios({ e, base, m }: P) {
  const total = e.comparaciones.length;
  const pendiente = e.comparaciones.findIndex((_, i) => !m.hecho(`cmp-${i}`));
  const [elegida, setElegida] = useState<number | null>(null);
  const i = elegida ?? (pendiente < 0 ? 0 : pendiente);
  const marcas: Marcas = { hecho: m.hecho, marcar: (id) => { setElegida(i); m.marcar(id); } }; // se queda en el cambio hasta que pidan el siguiente
  return (
    <>
      <ol className="indice">
        {e.comparaciones.map((c, k) => <li key={c.titulo}><button type="button" aria-current={k === i} disabled={pendiente >= 0 && k > pendiente} onClick={() => setElegida(k)}>{m.hecho(`cmp-${k}`) ? "✓ " : ""}{c.titulo}</button></li>)}
      </ol>
      {total > 0 && <Comparacion key={i} c={e.comparaciones[i]} i={i} base={base} m={marcas} borrador={e.estado !== "lista"} />}
      {m.hecho(`cmp-${i}`) && i + 1 < total && <div className="centro-btn"><button type="button" className="secundario" onClick={() => setElegida(i + 1)}>Siguiente cambio: {e.comparaciones[i + 1].titulo}</button></div>}
    </>
  );
}

function Criterio({ e, base, m }: P) {
  const c = e.criterio!;
  return (
    <>
      <p className="grande">{c.frase}</p>
      {c.hoy?.imagen && (<><h2 className="primero">La que está puesta hoy</h2><Vista base={base} lado={c.hoy} borrador={false} /></>)}
      {c.recomendada?.imagen && (<><h2>La que te recomendamos</h2><Vista base={base} lado={c.recomendada} borrador={false} /></>)}
      {c.fotos.length > 0 && <h2>De dónde partimos</h2>}
      {c.fotos.length > 0 && (
        <figure className="vista">
          <div className="fotos">{c.fotos.map((f) => <img key={f.imagen} src={`${base}/${f.imagen}`} alt={f.alt} />)}</div>
          <figcaption>{c.notaFotos}</figcaption>
        </figure>
      )}
      <ul className="lista">
        {c.reglas.map((r, i) => (
          <li key={r.titulo}><div><h3>{r.titulo}</h3><p>{r.texto}</p></div><Confirmar hecho={m.hecho(`cri-${i}`)} disabled={i > 0 && !m.hecho(`cri-${i - 1}`)} onClick={() => m.marcar(`cri-${i}`)} texto="Entendido" /></li>
        ))}
      </ul>
      <p className="nota fuente"><a href={c.fuente.url} target="_blank" rel="noreferrer">{c.fuente.nombre}</a></p>
    </>
  );
}

function Datos({ e, m }: P) {
  return (
    <>
      <p className="indicacion">Revisa dato por dato. Si algo está mal, no lo confirmes: avísanos en el grupo.</p>
      <ul className="lista">
        {e.datos.map((d, i) => (
          <li key={d.campo}>
            <div><span className="campo">{d.campo}</span><p>{d.valor}</p></div>
            <Confirmar hecho={m.hecho(`dato-${i}`)} onClick={() => m.marcar(`dato-${i}`)} texto="Está bien" />
          </li>
        ))}
      </ul>
    </>
  );
}

function Redes({ e, base, m }: P) {
  const ig = e.instagram;
  const fb = e.comparaciones.find((c) => c.titulo === "Facebook")?.despues;
  return (
    <>
      {e.facebook.length > 0 && (
        <>
          <h2 className="primero">{ig ? "Facebook: ya quedó configurado" : "Facebook e Instagram: ya quedaron configurados"}</h2>
          <ul className="lista">
            {e.facebook.map((c) => <li key={c.titulo}><div><span className="campo">{c.titulo}</span><p>{c.texto}</p></div><span className="palomita" aria-label="Configurado">✓</span></li>)}
          </ul>
          {fb?.avatar && (
            <div className="acciones centradas">
              <a className="secundario" href={`${base}/${fb.imagen}`} download>Descargar portada</a>
              <a className="secundario" href={`${base}/${fb.avatar}`} download>Descargar perfil</a>
            </div>
          )}
          <div className="centro-btn"><Confirmar hecho={m.hecho("fb-ok")} onClick={() => m.marcar("fb-ok")} texto="Revisé Facebook" /></div>
        </>
      )}
      {ig && (
        <>
      <h2>Instagram: te toca a ti</h2>
      <div className="porque"><h3>{ig.porque.titulo}</h3><p>{ig.porque.texto}</p></div>
      <div className="tarjeta perfil">
        <img src={`${base}/${ig.foto}`} alt="Nueva foto de perfil" />
        <div>
          <h3>@{ig.usuario}</h3>
          <p>Tu foto de perfil nueva.</p>
          <a className="secundario" href={`${base}/${ig.foto}`} download>Descargar foto</a>
          <Confirmar hecho={m.hecho("ig-foto")} onClick={() => m.marcar("ig-foto")} />
        </div>
      </div>
      <h2>Tu perfil, para copiar y pegar</h2>
      <ul className="pila">
        {ig.campos.map((c, i) => (
          <li key={c.titulo} className="tarjeta">
            <span className="campo">{c.titulo}</span><p className="pegar">{c.texto}</p>
            <p className="nota">{c.para}</p>
            <div className="acciones"><Copiar texto={c.texto} /><Confirmar hecho={m.hecho(`ig-${i}`)} onClick={() => m.marcar(`ig-${i}`)} /></div>
          </li>
        ))}
      </ul>
      <h2>Tus historias destacadas</h2>
      <p className="indicacion">{ig.notaDestacados}</p>
      <ul className="destacados">
        {ig.destacados.map((d, i) => (
          <li key={d.nombre} className="tarjeta">
            <img src={`${base}/${d.imagen}`} alt={`Portada del destacado ${d.nombre}`} />
            <h3>{d.nombre}</h3><p>{d.contenido}</p>
            <a className="secundario" href={`${base}/${d.imagen}`} download>Descargar</a>
            <Confirmar hecho={m.hecho(`dest-${i}`)} onClick={() => m.marcar(`dest-${i}`)} />
          </li>
        ))}
      </ul>
      <h2>Cómo ponerlo</h2>
      <div className="tarjeta"><ol className="numerada">{ig.pasos.map((p) => <li key={p}>{p}</li>)}</ol><Confirmar hecho={m.hecho("ig-pasos")} onClick={() => m.marcar("ig-pasos")} texto="Entendí los pasos" /></div>
        </>
      )}
    </>
  );
}

const redes = [["instagram", "Instagram"], ["facebook", "Facebook"], ["google", "Google"]] as const;

function Pieza({ p, i, base, m }: { p: Publicacion; i: number; base: string; m: Marcas }) {
  const [red, setRed] = useState<(typeof redes)[number][0]>("instagram");
  const archivo = red === "google" && p.imagenGoogle ? p.imagenGoogle : p.imagen;
  return (
    <li className="tarjeta pieza">
      <img src={`${base}/publicaciones/${p.imagen}`} alt={`Publicación: ${p.titulo}`} width={1080} height={1350} />
      <div>
        <h3>{p.titulo}</h3><p className="nota">Día sugerido: {p.dia}</p>
        <div className="interruptor" role="group" aria-label="Red">{redes.map(([k, n]) => <button key={k} type="button" aria-pressed={red === k} onClick={() => setRed(k)}>{n}</button>)}</div>
        <p className="pegar">{p[red]}</p>
        <div className="acciones"><Copiar key={red} texto={p[red]} /><a className="secundario" href={`${base}/publicaciones/${archivo}`} download>Descargar imagen</a></div>
        <Confirmar hecho={m.hecho(`pub-${i}`)} onClick={() => m.marcar(`pub-${i}`)} texto="Revisada, ver la siguiente" />
      </div>
    </li>
  );
}

function Publicaciones({ e, base, m }: P) {
  const [elegida, setElegida] = useState<number | null>(null);
  const pendiente = e.publicaciones.findIndex((_, i) => !m.hecho(`pub-${i}`));
  const i = elegida ?? (pendiente < 0 ? 0 : pendiente);
  const p = e.publicaciones[i];
  return (
    <>
      <ol className="miniaturas">
        {e.publicaciones.map((x, n) => (
          <li key={x.imagen}><button type="button" aria-current={n === i} disabled={pendiente >= 0 && n > pendiente} onClick={() => setElegida(n)}>{m.hecho(`pub-${n}`) ? "✓" : n + 1}</button></li>
        ))}
      </ol>
      {p && <ul className="pila"><Pieza key={i} p={p} i={i} base={base} m={{ hecho: m.hecho, marcar: (id) => { m.marcar(id); setElegida(i + 1 < e.publicaciones.length ? i + 1 : i); } }} /></ul>}
    </>
  );
}

function Cuidados({ e, m }: P) {
  return (
    <>
      <ul className="lista">
        {e.cuidados.map((c, i) => (
          <li key={c.titulo}><div><h3>{c.titulo}</h3><p>{c.texto}</p></div><Confirmar hecho={m.hecho(`cui-${i}`)} onClick={() => m.marcar(`cui-${i}`)} texto="Entendido" /></li>
        ))}
      </ul>
      {e.respuestas.length > 0 && (
        <>
          <h2>Respuestas listas para tus opiniones</h2>
          <ul className="pila">{e.respuestas.map((r) => <li key={r.titulo} className="tarjeta"><span className="campo">{r.titulo}</span><p className="pegar">{r.texto}</p><Copiar texto={r.texto} /></li>)}</ul>
        </>
      )}
    </>
  );
}

function Final({ e }: P) {
  return (
    <>
      <h2>Tus enlaces</h2>
      <ul className="enlaces">{e.enlaces.map((l) => <li key={l.url}><a className="tarjeta" href={l.url} target="_blank" rel="noreferrer">{l.nombre}<span aria-hidden="true">↗</span></a></li>)}</ul>
      <h2>Tus accesos</h2>
      <p className="indicacion">Por tu seguridad, aquí no hay contraseñas.</p>
      <ul className="pila">{e.accesos.map((a) => <li key={a.cuenta} className="tarjeta"><h3>{a.cuenta}</h3><p>{a.detalle}</p></li>)}</ul>
    </>
  );
}

const ids = (prefijo: string, n: number) => Array.from({ length: n }, (_, i) => `${prefijo}-${i}`);

export function armarPasos(e: Entrega): Paso[] {
  const ig = e.instagram;
  const cri = e.criterio;
  const n = e.publicaciones.length;
  return [
    { id: "conexion", nombre: "Cómo funciona", resumen: "Google, tu web y tus redes", titulo: "Así te encuentran ahora.", alli: "Son tres piezas que trabajan juntas. Conócelas una por una.", requisitos: [...(e.video ? ["video"] : []), ...ids("con", e.conexion.length)], Cuerpo: Conexion },
    { id: "cambios", nombre: "Antes y después", resumen: "Lo que cambió en tu negocio", mini: e.comparaciones.find((c) => c.despues.imagen)?.despues.imagen, titulo: "Esto cambió.", alli: "Mira cada momento antes de confirmar.", requisitos: ids("cmp", e.comparaciones.length), Cuerpo: Cambios },
    ...(cri ? [{ id: "criterio", nombre: "Orden y SEO", resumen: "Por qué todo debe decir lo mismo", mini: cri.fotos[0]?.imagen, titulo: cri.titulo, alli: "Esto es importante para cuidar cómo te ven y cómo te encuentran.", requisitos: ids("cri", cri.reglas.length), Cuerpo: Criterio }] : []),
    { id: "datos", nombre: "Tus datos", resumen: "Nombre, teléfonos y horario", titulo: "Revisa que todo esté bien.", alli: "Con estos datos te buscan tus clientes. Confírmalos uno por uno.", requisitos: ids("dato", e.datos.length), Cuerpo: Datos },
    ...(!ig && e.facebook.length ? [{ id: "redes", nombre: "Tus redes", resumen: "Facebook e Instagram, configurados", mini: e.comparaciones.find((c) => c.titulo === "Facebook")?.despues.avatar, titulo: "Tus redes, en orden.", alli: "Dejamos configurados tu Facebook y tu Instagram. Revisa cada dato.", requisitos: ["fb-ok"], Cuerpo: Redes }] : []),
    ...(ig ? [{ id: "redes", nombre: "Tus redes", resumen: "Facebook listo, Instagram por poner", mini: ig.foto, titulo: "Tus redes, en orden.", alli: "Instagram no lo tocamos porque no recibimos los datos de acceso. Aquí está todo listo para que lo pongas.", requisitos: [...(e.facebook.length ? ["fb-ok"] : []), "ig-foto", ...ids("ig", ig.campos.length), ...ids("dest", ig.destacados.length), "ig-pasos"], Cuerpo: Redes }] : []),
    { id: "publicaciones", nombre: "Publicaciones", resumen: `${n} piezas con sus textos`, mini: e.publicaciones[0] ? `publicaciones/${e.publicaciones[0].imagen}` : undefined, titulo: `Tus ${n} publicaciones.`, alli: "Revísalas una por una. Cada una trae su texto para cada red.", requisitos: ids("pub", n), Cuerpo: Publicaciones },
    { id: "cuidados", nombre: "Cuidarlo", resumen: "Lo que lo mantiene funcionando", titulo: "Para que siga funcionando.", alli: "Pocas reglas, constantes.", requisitos: ids("cui", e.cuidados.length), Cuerpo: Cuidados },
    { id: "final", nombre: "Tu entrega", resumen: "Enlaces y accesos", mini: "/marca/alli-confirmada-800.webp", titulo: "Todo tuyo.", alli: "Ya recorriste tu caja. Puedes volver cuando quieras.", requisitos: [], Cuerpo: Final },
  ];
}

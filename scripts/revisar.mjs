// Revisa las entregas antes de enviarlas. Uso: npm run revisar [-- slug]
import fs from "node:fs";

const solo = process.argv[2];
let fallas = 0;
for (const f of fs.readdirSync("content/entregas").filter((f) => f.endsWith(".json") && !f.startsWith("."))) {
  const slug = f.slice(0, -5);
  if (solo && solo !== slug) continue;
  const texto = fs.readFileSync(`content/entregas/${f}`, "utf8");
  const e = JSON.parse(texto);
  const m = [];
  if (e.estado !== "lista") m.push('estado no es "lista"');
  m.push(...e.pendientes.map((p) => "pendiente: " + p));
  const imagenes = [
    ...e.comparaciones.flatMap((c) => [c.antes.imagen, c.despues.imagen, c.despues.avatar]).filter(Boolean),
    ...(e.criterio ? [e.criterio.hoy?.imagen, e.criterio.recomendada?.imagen, e.criterio.recomendada?.avatar, ...e.criterio.fotos.map((f) => f.imagen)].filter(Boolean) : []),
    ...e.publicaciones.flatMap((p) => [p.imagen, p.imagenGoogle]).filter(Boolean).map((i) => "publicaciones/" + i),
    ...(e.instagram ? [e.instagram.foto, ...e.instagram.destacados.map((d) => d.imagen)] : []),
  ];
  for (const i of imagenes) if (!fs.existsSync(`public/e/${slug}/${i}`)) m.push("falta imagen: " + i);
  for (const c of e.comparaciones) for (const l of [c.antes, c.despues]) if (l.pendiente) m.push(`${c.titulo}: ${l.pendiente}`);
  if (e.publicaciones.length < 6 || e.publicaciones.length > 9) m.push(`publicaciones: ${e.publicaciones.length} (deben ser de 6 a 9)`);
  if (/contraseña\s*[:=]|password\s*[:=]/i.test(texto)) m.push("posible contraseña en el contenido");
  console.log(`\n${slug}: ${m.length ? "NO ENVIAR" : "OK"}`);
  m.forEach((x) => console.log("  - " + x));
  fallas += m.length;
}
process.exit(fallas ? 1 : 0);

// Uso: npm run nueva -- aceros "Acero'S L y M" "Nombre de la persona"
import fs from "node:fs";
import crypto from "node:crypto";

const [corto, negocio, persona] = process.argv.slice(2);
if (!/^[a-z0-9-]+$/.test(corto ?? "") || !negocio || !persona) {
  console.error('Uso: npm run nueva -- nombre-corto "Negocio" "Persona"   (nombre-corto: minúsculas, números y guiones)');
  process.exit(1);
}
const abc = "abcdefghjkmnpqrstuvwxyz23456789";
const slug = `${corto}-${Array.from({ length: 10 }, () => abc[crypto.randomInt(abc.length)]).join("")}`;
const base = JSON.parse(fs.readFileSync("content/plantilla.json", "utf8"));
Object.assign(base, { negocio, persona });
base.carta.saludo = `${persona}:`;
fs.mkdirSync("content/entregas", { recursive: true });
fs.writeFileSync(`content/entregas/${slug}.json`, JSON.stringify(base, null, 2) + "\n", { flag: "wx" });
for (const d of ["capturas", "publicaciones", "instagram", "fotos"]) fs.mkdirSync(`public/e/${slug}/${d}`, { recursive: true });
console.log(`Creada.\n  Contenido: content/entregas/${slug}.json\n  Imágenes:  public/e/${slug}/\n  Ruta:      /${slug}/`);

import fs from "node:fs";
import path from "node:path";
import type { Entrega } from "./tipos";

const dir = path.join(process.cwd(), "content", "entregas");

export const slugs = () => fs.readdirSync(dir).filter((f) => f.endsWith(".json") && !f.startsWith(".")).map((f) => f.slice(0, -5));

export const leer = (slug: string): Entrega => JSON.parse(fs.readFileSync(path.join(dir, `${slug}.json`), "utf8"));

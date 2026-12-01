import "server-only";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { parseManual } from "./parser";
import { MANUAL_SECTIONS, type ManualSection, type ManualCaptures } from "./types";

let manual: readonly ManualSection[] | undefined;
let captures: ManualCaptures | undefined;

/** Se genera fuera de la app; la ayuda sigue funcionando antes de tener capturas. */
export function getManualCaptures(): ManualCaptures {
  if (captures) return captures;
  try {
    captures = JSON.parse(readFileSync(path.join(process.cwd(), "docs/manual/capturas.json"), "utf8")) as ManualCaptures;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    captures = {};
  }
  return captures;
}

/** Sólo se cachea el contenido común; permisos y marca se resuelven por petición. */
export function getManual(): readonly ManualSection[] {
  if (manual) return manual;
  const root = path.join(process.cwd(), "docs", "manual");
  const directories = readdirSync(root, { withFileTypes: true }).filter((entry) => entry.isDirectory());
  for (const directory of directories) {
    if (!MANUAL_SECTIONS.some((section) => section.slug === directory.name)) {
      throw new Error(`Manual: sección desconocida «${directory.name}».`);
    }
  }
  manual = MANUAL_SECTIONS.map((section) => ({
    ...section,
    flows: readdirSync(path.join(root, section.slug), { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith(".md") && entry.name !== "README.md")
      .map((entry) => parseManual(readFileSync(path.join(root, section.slug, entry.name), "utf8"), section.slug, entry.name.slice(0, -3)))
      .sort((a, b) => a.orden - b.orden || a.slug.localeCompare(b.slug)),
  }));
  return manual;
}

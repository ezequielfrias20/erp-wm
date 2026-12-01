import { MODULES } from "@/lib/database.types";
import type { ManualFeature, ManualFlow } from "./types";

/** Sólo el subconjunto YAML del manual: escalares y listas en una línea. */
function yamlValue(value: string): string {
  let quote = "";
  let end = value.length;
  for (let i = 0; i < value.length; i++) {
    const char = value[i];
    if (quote) {
      if (char === quote && value[i - 1] !== "\\") quote = "";
    } else if (char === '"' || char === "'") {
      quote = char;
    } else if (char === "#" && (i === 0 || /\s/.test(value[i - 1]))) {
      end = i;
      break;
    }
  }
  const text = value.slice(0, end).trim();
  if (text.startsWith('"') && text.endsWith('"')) {
    try { return JSON.parse(text) as string; } catch { /* Se valida como texto abajo. */ }
  }
  if (text.startsWith("'") && text.endsWith("'")) return text.slice(1, -1).replace(/''/g, "'");
  return text;
}

export function splitManualHeader(source: string): { header: string | null; body: string } {
  const normalized = source.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const match = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(normalized);
  return match ? { header: match[1], body: normalized.slice(match[0].length).trim() } : { header: null, body: normalized };
}

export function parseManual(source: string, section: string, slug: string): ManualFlow {
  const { header, body } = splitManualHeader(source);
  function fail(field: string): never {
    throw new Error(`Manual ${section}/${slug}.md: falta o es inválido el campo «${field}».`);
  }
  if (header === null) fail("encabezado YAML");
  const fields: Record<string, string> = {};
  for (const line of header.split("\n")) {
    if (!line.trim() || line.trimStart().startsWith("#")) continue;
    const match = /^([a-z]+):\s*(.*)$/.exec(line);
    if (!match) fail("encabezado YAML");
    if (Object.hasOwn(fields, match[1])) fail(match[1]);
    fields[match[1]] = yamlValue(match[2]);
  }
  for (const field of ["titulo", "modulo", "permiso", "orden", "resumen"]) {
    if (!fields[field]) fail(field);
  }
  if (![...MODULES, "Primeros pasos"].includes(fields.modulo)) fail("modulo");
  if (!["ninguno", "ver", "editar"].includes(fields.permiso)) fail("permiso");
  if (fields.modulo === "Primeros pasos" && fields.permiso !== "ninguno") fail("permiso");
  if (!/^\d+$/.test(fields.orden) || !Number.isSafeInteger(Number(fields.orden))) fail("orden");
  if (fields.opcional !== undefined && !["true", "false"].includes(fields.opcional)) fail("opcional");
  const opcional = fields.opcional === "true";
  if (opcional && !["cashea", "tienda-online"].includes(fields.funcion)) fail("funcion");
  if (!opcional && fields.funcion !== undefined) fail("funcion");
  if (fields.roles !== undefined && !/^\[.*\]$/.test(fields.roles)) fail("roles");
  const roles = fields.roles ? fields.roles.slice(1, -1).split(",").map((role) => yamlValue(role)).filter(Boolean) : [];
  return {
    titulo: fields.titulo, modulo: fields.modulo as ManualFlow["modulo"],
    permiso: fields.permiso as ManualFlow["permiso"], roles, orden: Number(fields.orden),
    opcional, ...(opcional ? { funcion: fields.funcion as ManualFeature } : {}),
    resumen: fields.resumen, section, slug, body,
  };
}

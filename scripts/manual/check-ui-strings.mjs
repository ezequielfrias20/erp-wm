#!/usr/bin/env node
// Revisa que los textos de pantalla citados en el manual existan en el código.
//
//   node scripts/manual/check-ui-strings.mjs [archivo.md …]   (por defecto, todo docs/manual)
//
// Toma lo que va en **negrita** y entre «comillas» y lo busca, literal, en app/, components/,
// lib/ y supabase/. Lo que no aparece se lista para revisarlo a mano: puede ser énfasis
// legítimo («Cierra después de la última venta.») o un texto que cambió o nunca existió.
// Los «___» del manual son huecos variables y se tratan como comodín.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const codeDirs = ["app", "components", "lib", "supabase"].map((d) => join(root, d));
const codeExt = /\.(tsx?|mjs|js|sql)$/;

function walk(dir, filter, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.startsWith(".")) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, filter, out);
    else if (filter.test(name)) out.push(path);
  }
  return out;
}

const code = codeDirs
  .flatMap((dir) => walk(dir, codeExt))
  .filter((file) => !/\.test\.tsx?$/.test(file))
  .map((file) => readFileSync(file, "utf8"))
  .join("\n")
  // Las comillas tipográficas y las de JSX no deben impedir la coincidencia.
  .replace(/&quot;|&#39;|&apos;/g, "")
  .replace(/\s+/g, " ");

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function variants(text) {
  // Huecos variables: «___», «…» y {{empresa}}. Cada tramo fijo debe aparecer en el código.
  return text
    .replace(/[«»]/g, "")
    .replace(/\s+/g, " ")
    .split(/_{3,}|…|\{\{empresa\}\}/)
    .map((p) => p.trim().replace(/^[·:]\s*|\s*[·:]$/g, "").trim())
    .filter((p) => p.length > 2);
}

// Negrita de énfasis, no de pantalla: la entrada de un párrafo o viñeta («**Revisa la
// sucursal.** La venta…»). Se reconoce porque termina en punto, dos puntos o paréntesis.
const isLeadIn = (text) => /[.:)]$/.test(text.trim()) && !/^[«"]/.test(text.trim());

function found(text) {
  const parts = variants(text);
  if (!parts.length) return true;
  return parts.every((part) => {
    const flexible = escape(part).replace(/\\\$/g, "\\$?").replace(/\s+/g, "\\s+");
    return new RegExp(flexible).test(code);
  });
}

const files = process.argv.slice(2).length
  ? process.argv.slice(2)
  : walk(join(root, "docs/manual"), /\.md$/).filter((f) => !f.endsWith("README.md"));

let missing = 0;
for (const file of files) {
  const md = readFileSync(file, "utf8").replace(/^---[\s\S]*?---/, "").replace(/<!--[\s\S]*?-->/g, "");
  const cited = new Set([
    ...[...md.matchAll(/\*\*([^*]+?)\*\*/g)].map((m) => m[1]).filter((t) => !isLeadIn(t)),
    ...[...md.matchAll(/«([^»]+?)»/g)].map((m) => m[1]),
  ]);
  const notFound = [...cited].filter((text) => text.length > 2 && !found(text));
  if (notFound.length) {
    console.log(`\n${relative(root, file)}`);
    for (const text of notFound) console.log(`  · ${text}`);
    missing += notFound.length;
  }
}
console.log(missing ? `\n${missing} texto(s) sin coincidencia literal: revisar a mano.` : "Todos los textos citados aparecen en el código.");

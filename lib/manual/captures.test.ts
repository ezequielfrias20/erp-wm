import { afterEach, describe, expect, it, vi } from "vitest";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { unified } from "unified";
import remarkParse from "remark-parse";
import { transformBody } from "./content";
import { ManualMarkdown } from "@/components/manual/manual-markdown";

const manifest = { ejemplo: { file: "/manual/capturas/ejemplo.jpg", width: 1366, height: 860 } };
const marker = "<!-- captura: ejemplo | Pantalla de **Ventas** [detalle] -->";
const directories: string[] = [];

afterEach(() => {
  vi.restoreAllMocks();
  for (const directory of directories.splice(0)) rmSync(directory, { recursive: true, force: true });
});

describe("imágenes del manual", () => {
  it("sustituye el marcador con descripción literal y dimensiones", () => {
    const body = transformBody(marker, "ventas", "Demo", [], manifest);
    const tree = unified().use(remarkParse).parse(body);
    expect(tree.children[0]).toMatchObject({ type: "paragraph", children: [{
      type: "image", url: manifest.ejemplo.file, alt: "Pantalla de **Ventas** [detalle]", title: "1366x860",
    }] });
  });

  it("elimina marcadores sin manifiesto o sin entrada para ese id", () => {
    expect(transformBody(`Antes\n\n${marker}\n\nDespués`, "ventas", "Demo", [])).toBe("Antes\n\n\n\nDespués");
    expect(transformBody(marker.replace("ejemplo", "ausente"), "ventas", "Demo", [], manifest)).toBe("");
  });

  it.each([["-", "  "], ["1.", "   "], ["1.", "    "]])("conserva la sangría de %s y la imagen dentro del paso (%j)", (prefix, indent) => {
    const body = transformBody(`${prefix} Abre Ventas.\n\n${indent}${marker}\n\n${prefix} Cobra.`, "ventas", "Demo", [], manifest);
    expect(body).toContain(`\n${indent}![`);
    const tree = unified().use(remarkParse).parse(body);
    expect(tree.children).toHaveLength(1);
    expect(tree.children[0]).toMatchObject({ type: "list", children: [
      { type: "listItem", children: [{ type: "paragraph" }, { type: "paragraph", children: [{ type: "image" }] }] },
      { type: "listItem" },
    ] });
  });

  it("renderiza figura y pie dentro de la lista, sin figura dentro de un párrafo", () => {
    const body = transformBody(`1. Abre Ventas.\n\n   ${marker}`, "ventas", "Demo", [], manifest);
    const html = renderToStaticMarkup(createElement(ManualMarkdown, { body }));
    expect(html).toMatch(/<li[^>]*>[\s\S]*<figure/);
    expect(html).not.toMatch(/<p[^>]*>\s*<figure/);
    expect(html).toContain('loading="lazy"');
    expect(html).toContain('width="1366" height="860"');
    expect(html).toContain('alt="Pantalla de **Ventas** [detalle]"');
    expect(html).toMatch(/<figcaption[^>]*>Pantalla de \*\*Ventas\*\* \[detalle\]<\/figcaption>/);
  });
});

describe("caché del manifiesto", () => {
  async function loadInTemporaryRoot() {
    const directory = mkdtempSync(path.join(tmpdir(), "manual-captures-"));
    directories.push(directory);
    vi.spyOn(process, "cwd").mockReturnValue(directory);
    vi.resetModules();
    return { directory, loader: await import("./loader") };
  }

  it("devuelve y cachea {} cuando capturas.json no existe", async () => {
    const { directory, loader } = await loadInTemporaryRoot();
    const first = loader.getManualCaptures();
    expect(first).toEqual({});
    mkdirSync(path.join(directory, "docs/manual"), { recursive: true });
    writeFileSync(path.join(directory, "docs/manual/capturas.json"), JSON.stringify(manifest));
    expect(loader.getManualCaptures()).toBe(first);
  });

  it("lee y cachea el manifiesto existente", async () => {
    const { directory, loader } = await loadInTemporaryRoot();
    mkdirSync(path.join(directory, "docs/manual"), { recursive: true });
    writeFileSync(path.join(directory, "docs/manual/capturas.json"), JSON.stringify(manifest));
    const first = loader.getManualCaptures();
    expect(first).toEqual(manifest);
    expect(loader.getManualCaptures()).toBe(first);
  });
});

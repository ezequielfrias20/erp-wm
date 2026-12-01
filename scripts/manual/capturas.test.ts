import { describe, expect, it, vi } from "vitest";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { discoverCaptures, mergeManifest, parseArgs, scenarios, omitted, withDeadline, jpegDimensions } from "./capturas.mjs";

describe("generador de capturas", () => {
  it("cubre los 60 marcadores reales una sola vez, salvo las dos omisiones explícitas", async () => {
    const markers = await discoverCaptures(path.resolve("docs/manual"));
    expect(markers.size).toBe(60);
    expect(new Set(scenarios.map((scenario) => scenario.id)).size).toBe(scenarios.length);
    expect([...scenarios.map((scenario) => scenario.id), ...Object.keys(omitted)].sort()).toEqual([...markers.keys()].sort());
    expect(Object.keys(omitted).sort()).toEqual(["inventario-plantilla-excel", "reportes-pdf"]);
    const firstMutation = scenarios.findIndex((scenario) => scenario.mutates);
    expect(scenarios.slice(firstMutation).every((scenario) => scenario.mutates)).toBe(true);
  });

  it("ignora README incluso anidado y rechaza ids duplicados", async () => {
    const directory = await mkdtemp(path.join(tmpdir(), "capture-markers-"));
    try {
      await mkdir(path.join(directory, "ventas"));
      await writeFile(path.join(directory, "README.md"), "<!-- captura: ejemplo | Ignorar -->");
      await writeFile(path.join(directory, "ventas/README.md"), "<!-- captura: ejemplo | Ignorar -->");
      await writeFile(path.join(directory, "ventas/01.md"), "   <!-- captura: pos | Un ticket -->");
      expect([...await discoverCaptures(directory)]).toEqual([["pos", "Un ticket"]]);
      await writeFile(path.join(directory, "ventas/02.md"), "<!-- captura: pos | Repetida -->");
      await expect(discoverCaptures(directory)).rejects.toThrow(/duplicad.*pos/i);
    } finally { await rm(directory, { recursive: true, force: true }); }
  });

  it("sólo acepta --solo con ids válidos y evita duplicados", () => {
    expect(parseArgs([])).toBeUndefined();
    expect(parseArgs(["--solo", "login,pos-catalogo,login"])).toEqual(["login", "pos-catalogo"]);
    expect(() => parseArgs(["--solo"])).toThrow();
    expect(() => parseArgs(["--solo", "../login"])).toThrow();
    expect(() => parseArgs(["--otra"])).toThrow();
  });

  it("fusiona ejecuciones parciales, reemplaza las completas y ordena por id", () => {
    const old = { z: { file: "/z.jpg", width: 10, height: 20 }, a: { file: "/old.jpg", width: 1, height: 1 } };
    const generated = { a: { file: "/a.jpg", width: 100, height: 200 } };
    expect(Object.keys(mergeManifest(old, generated, true))).toEqual(["a", "z"]);
    expect(mergeManifest(old, generated, true).a).toEqual(generated.a);
    expect(mergeManifest(old, generated, false)).toEqual(generated);
  });

  it("agota el plazo total del escenario y ejecuta la cancelación", async () => {
    vi.useFakeTimers();
    try {
      const cancel = vi.fn();
      const pending = withDeadline(() => new Promise(() => {}), 20_000, cancel);
      const assertion = expect(pending).rejects.toThrow(/20.*s/);
      await vi.advanceTimersByTimeAsync(20_000);
      await assertion;
      expect(cancel).toHaveBeenCalledOnce();
    } finally { vi.useRealTimers(); }
  });

  it("lee las dimensiones reales del JPEG y rechaza bytes sin imagen", () => {
    // SOI + SOF0: 8 bits, 860 px de alto, 1366 px de ancho, tres componentes.
    const jpeg = Buffer.from([0xff, 0xd8, 0xff, 0xc0, 0, 17, 8, 3, 92, 5, 86, 3, 1, 17, 0, 2, 17, 0, 3, 17, 0, 0xff, 0xd9]);
    expect(jpegDimensions(jpeg)).toEqual({ width: 1366, height: 860 });
    expect(() => jpegDimensions(Buffer.from("error"))).toThrow(/JPEG/);
  });
});

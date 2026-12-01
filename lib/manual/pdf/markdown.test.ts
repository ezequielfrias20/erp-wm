import { describe, expect, it } from "vitest";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import { mdastToBlocks, parseMarkdown } from "./markdown";
import { pdfColor, pdfFileName, hasRestrictedContent, manualDate, pdfText } from "./document";
import { getManual } from "../loader";

const text = (value: string) => [{ type: "text", value }];

describe("Markdown del manual para PDF", () => {
  it("convierte el mdast sin renderizar y conserva start en listas anidadas", () => {
    const tree = unified().use(remarkParse).use(remarkGfm).parse("3. Primero\n\n   7. Dentro\n   8. Otro\n4. Segundo\n\n- Viñeta");
    const blocks = mdastToBlocks(tree);
    expect(blocks[0]).toMatchObject({ type: "list", ordered: true, start: 3, items: [
      [{ type: "paragraph", children: text("Primero") }, { type: "list", ordered: true, start: 7, items: expect.any(Array) }],
      [{ type: "paragraph", children: text("Segundo") }],
    ] });
    expect(blocks[1]).toMatchObject({ type: "list", ordered: false, start: 1 });
  });
  it("convierte tablas GFM con cabecera, alineación y proporciones", () => {
    const [table] = parseMarkdown("| A | Descripción más larga |\n| :-- | --: |\n| Uno | Dos |");
    expect(table).toMatchObject({ type: "table", align: ["left", "right"], rows: [
      [text("A"), text("Descripción más larga")], [text("Uno"), text("Dos")],
    ] });
    if (table.type !== "table") throw new Error("Se esperaba una tabla");
    expect(table.widths[1]).toBeGreaterThan(table.widths[0]);
    expect(table.widths.reduce((sum, width) => sum + width, 0)).toBeCloseTo(1);
  });
  it("separa imágenes del texto y lee su tamaño intrínseco", () => {
    expect(parseMarkdown('Antes ![Vista de caja](/manual/capturas/caja.jpg "1366x860") después')).toEqual([
      { type: "paragraph", children: text("Antes ") },
      { type: "image", src: "/manual/capturas/caja.jpg", alt: "Vista de caja", width: 1366, height: 860 },
      { type: "paragraph", children: text(" después") },
    ]);
    expect(parseMarkdown('![Sin tamaño](foto.jpg "0xNaN")')[0]).toMatchObject({ type: "image", width: undefined, height: undefined });
  });
  it("conserva notas, títulos, formatos, código y separadores", () => {
    expect(parseMarkdown('## Pasos\n\n> **Nota** con `código` y *énfasis*.\n\n---')).toMatchObject([
      { type: "heading", depth: 2, children: text("Pasos") },
      { type: "quote", blocks: [{ type: "paragraph", children: [
        { type: "strong", children: text("Nota") }, { type: "text", value: " con " },
        { type: "code", value: "código" }, { type: "text", value: " y " },
        { type: "emphasis", children: text("énfasis") }, { type: "text", value: "." },
      ] }] }, { type: "rule" },
    ]);
  });
  it("desenlaza ayuda y anclas; añade la URL externa, incluso en referencias", () => {
    const [block] = parseMarkdown('[Ventas](/ayuda/ventas) [Aquí](#pasos) [Web](https://example.com) [Referencia][r]\n\n[r]: https://example.org');
    expect(block).toEqual({ type: "paragraph", children: [
      ...text("Ventas"), ...text(" "), ...text("Aquí"), ...text(" "),
      { type: "externalLink", children: text("Web"), url: "https://example.com" }, ...text(" "),
      { type: "externalLink", children: text("Referencia"), url: "https://example.org" },
    ] });
  });
});

describe("datos del documento", () => {
  it("conserva acentos y ñ y sustituye los símbolos que Helvetica no representa", () => {
    expect(pdfText("Configuración → Catálogo · − 1 · ✓ · año")).toBe("Configuración > Catálogo · - 1 · [x] · año");
  });
  it.each([
    ["Clínica Ñandú & Hijos, C.A.", "manual-clinica-nandu-hijos-c-a.pdf"],
    ["  Mi EMPRESA  ", "manual-mi-empresa.pdf"], ["🩺", "manual-empresa.pdf"],
    ['A\r\n"/B', "manual-a-b.pdf"],
  ])("genera un archivo seguro para %s", (name, expected) => expect(pdfFileName(name)).toBe(expected));
  it.each([null, "", "#fff", "red", "#12345678", "#GG0000"])("usa el color de respaldo para %s", (color) => {
    expect(pdfColor(color)).toBe("#0EA5E9");
  });
  it("acepta sólo seis dígitos hexadecimales", () => expect(pdfColor("#aB1234")).toBe("#aB1234"));
  it("detecta flujos ocultos aunque todas las secciones estén presentes", () => {
    const all = getManual();
    expect(hasRestrictedContent(all, all)).toBe(false);
    expect(hasRestrictedContent(all.map((section, i) => i ? section : { ...section, flows: section.flows.slice(1) }), all)).toBe(true);
  });
  it("usa la fecha de Caracas incluso después de medianoche UTC", () => {
    expect(manualDate(new Date("2026-12-02T02:00:00Z"))).toBe(manualDate(new Date("2026-12-01T22:00:00Z")));
    expect(manualDate(new Date("2026-12-02T02:00:00Z"))).toContain("2026");
  });
});

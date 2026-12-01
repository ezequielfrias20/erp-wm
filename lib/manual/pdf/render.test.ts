import { cloneElement } from "react";
import { renderToBuffer } from "@react-pdf/renderer";
import { expect, it } from "vitest";
import { getManual, getManualCaptures } from "../loader";
import { prepareManualSections } from "./document";
import { loadCaptures } from "./assets";
import { ManualPDF } from "@/components/manual/manual-pdf";

it("genera un PDF con dos flujos reales, tablas, acentos y ñ, sin logo", async () => {
  const all = getManual();
  const sections = [{ ...all[0], flows: all[0].flows.slice(0, 2) }];
  const prepared = prepareManualSections(sections, "Mi empresa", getManualCaptures());
  expect(prepared[0].flows).toHaveLength(2);
  expect(JSON.stringify(prepared)).not.toMatch(/captura:|\{\{empresa\}\}/);
  const buffer = await renderToBuffer(ManualPDF({
    companyName: "Mi empresa", color: "#0EA5E9", date: "1 de diciembre de 2026",
    restricted: true, sections: prepared, images: {},
  }));
  expect(buffer.subarray(0, 4).toString()).toBe("%PDF");
  expect(buffer.length).toBeGreaterThan(3000);
}, 30_000);

// onRender expone este árbol para diagnóstico aunque no figure en sus tipos públicos.
type LayoutNode = {
  type: string;
  box?: { top: number; height: number; width: number };
  props?: { id?: string; fixed?: boolean; minPresenceAhead?: number };
  children?: LayoutNode[];
};

it("pagina el manual completo con capturas y conserva el pie dentro de todas las páginas carta", async () => {
  const sections = prepareManualSections(getManual(), "Mi empresa", getManualCaptures());
  const images = await loadCaptures(sections.flatMap((section) => section.flows.flatMap((flow) => flow.blocks)));
  let layout: LayoutNode | undefined;
  const document = cloneElement(ManualPDF({
    sections, companyName: "Mi empresa", color: "#0EA5E9", date: "1 de diciembre de 2026",
    restricted: false, images,
  }), { onRender: (event: unknown) => {
    layout = (event as { _INTERNAL__LAYOUT__DATA_: LayoutNode })._INTERNAL__LAYOUT__DATA_;
  } });
  const buffer = await renderToBuffer(document);
  expect(buffer.subarray(0, 4).toString()).toBe("%PDF");
  const pages = layout?.children ?? [];
  expect(pages.length).toBeGreaterThan(sections.length);
  // Los destinos deben tener coordenadas de página, no las de un texto anidado.
  const destinations = pages.flatMap((page) => page.children?.flatMap((node) => node.props?.id ? [node.props.id] : []) ?? []);
  expect(destinations.sort()).toEqual(sections.flatMap((section) => [section.id, ...section.flows.map((flow) => flow.id)]).sort());
  pages.forEach((page, index) => {
    expect(page.box?.width).toBe(612);
    expect(page.box?.height).toBe(792);
    const readable: LayoutNode[] = [];
    function collect(node: LayoutNode) {
      if (node.props?.fixed) return;
      if (node.type === "TEXT" && (node.box?.height ?? 0) > 0) readable.push(node);
      else node.children?.forEach(collect);
    }
    collect(page);
    // Un título visible no puede ser el último bloque de texto de la página.
    expect(readable.at(-1)?.props?.minPresenceAhead ?? 0, `Página ${index + 1}`).toBe(0);
    const footer = page.children?.find((node) => node.props?.fixed);
    if (index === 0) expect(footer).toBeUndefined();
    else {
      expect(footer?.box?.top).toBeGreaterThan(700);
      expect(footer?.box?.height).toBeLessThan(40);
    }
  });
}, 60_000);

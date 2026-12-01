import { transformBody } from "../content";
import type { ManualCaptures, ManualSection } from "../types";
import { parseMarkdown, type PdfBlock } from "./markdown";

export type PdfFlow = { id: string; title: string; summary: string; blocks: PdfBlock[] };
export type PdfSection = { id: string; title: string; flows: PdfFlow[] };

export function pdfFileName(companyName: string): string {
  const slug = companyName.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 100).replace(/-+$/g, "");
  return `manual-${slug || "empresa"}.pdf`;
}

export function pdfColor(color?: string | null): string {
  return color && /^#[\da-f]{6}$/i.test(color) ? color : "#0EA5E9";
}

/** Equivalentes legibles de los tres glifos del manual ausentes en Helvetica/WinAnsi. */
export function pdfText(value: string): string {
  return value.replace(/→/g, ">").replace(/−/g, "-").replace(/✓/g, "[x]");
}

export function companyInitials(companyName: string): string {
  return companyName.trim().split(/\s+/).slice(0, 2).map((part) => part[0] ?? "").join("").toUpperCase() || "ME";
}

export function manualDate(date = new Date()): string {
  return new Intl.DateTimeFormat("es-VE", {
    day: "numeric", month: "long", year: "numeric", timeZone: "America/Caracas",
  }).format(date);
}

export function hasRestrictedContent(visible: readonly ManualSection[], all: readonly ManualSection[]): boolean {
  return all.some((section) => section.flows.some((flow) => !visible.some((candidate) =>
    candidate.slug === section.slug && candidate.flows.some((item) => item.slug === flow.slug))));
}

export function prepareManualSections(sections: readonly ManualSection[], companyName: string, captures: ManualCaptures): PdfSection[] {
  return sections.map((section) => ({
    id: `section-${section.slug}`, title: section.title,
    flows: section.flows.map((flow) => ({
      id: `flow-${section.slug}-${flow.slug}`, title: flow.titulo, summary: flow.resumen,
      blocks: parseMarkdown(transformBody(flow.body, section.slug, companyName, sections, captures)),
    })),
  }));
}

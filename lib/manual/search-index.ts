import { plainText, transformBody } from "./content";
import { flowHref, type ManualSearchEntry, type ManualSection } from "./types";

export function buildSearchIndex(visible: readonly ManualSection[], companyName: string): ManualSearchEntry[] {
  return visible.flatMap((section) => section.flows.map((flow) => ({
    href: flowHref(flow), title: flow.titulo, summary: flow.resumen, section: section.title,
    text: plainText(transformBody(flow.body, section.slug, companyName, visible)),
  })));
}

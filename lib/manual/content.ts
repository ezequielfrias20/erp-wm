// Reutiliza el parser CommonMark instalado por react-markdown; no agrega dependencias.
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import type { Nodes, Root, Definition } from "mdast";
import { splitManualHeader } from "./parser";
import type { ManualSection, ManualCaptures } from "./types";

const parser = unified().use(remarkParse).use(remarkGfm);
const parse = (markdown: string) => parser.parse(markdown);

export function headingSlug(text: string): string {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-");
}

type ManualTarget = { href: string; section: string; slug?: string };

/** null = enlace externo o ancla local; los destinos inválidos se conservan para validarlos. */
export function resolveManualLink(href: string, section: string): ManualTarget | null {
  if (!href || href.startsWith("#") || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(href)) return null;
  if (href.startsWith("/") && !href.startsWith("/ayuda/")) return null;
  const url = new URL(href, `https://manual.invalid/${section}/`);
  const parts = url.pathname.replace(/^\/ayuda\//, "/").split("/").filter(Boolean);
  const targetSection = parts[0] ?? "";
  const slug = parts.length > 1 ? parts.slice(1).join("/").replace(/\.md$/, "") : undefined;
  return { section: targetSection, slug, href: `/ayuda/${targetSection}${slug ? `/${slug}` : ""}${url.hash}` };
}

function walk(node: Nodes, visit: (node: Nodes) => void) {
  visit(node);
  if ("children" in node) node.children.forEach((child) => walk(child, visit));
}

function definitions(tree: Root): Map<string, Definition> {
  const result = new Map<string, Definition>();
  walk(tree, (node) => {
    if (node.type === "definition" && !result.has(node.identifier)) result.set(node.identifier, node);
  });
  return result;
}

export function manualLinks(markdown: string): string[] {
  const tree = parse(markdown);
  const refs = definitions(tree);
  const links: string[] = [];
  walk(tree, (node) => {
    if (node.type === "link") links.push(node.url);
    if (node.type === "linkReference") {
      const url = refs.get(node.identifier)?.url;
      if (url) links.push(url);
    }
  });
  return links;
}

function visibleTarget(target: ManualTarget, sections: readonly ManualSection[]): boolean {
  const section = sections.find((item) => item.slug === target.section);
  return Boolean(section?.flows.length && (!target.slug || section.flows.some((flow) => flow.slug === target.slug)));
}

function escapeMarkdown(text: string): string {
  return text.replace(/([\\`*_{}\[\]()<>#+.!|~:/-])/g, "\\$1");
}

/** Opera sobre posiciones del AST: no reescribe código literal ni cambia la indentación de listas. */
export function transformBody(source: string, section: string, companyName: string, visible: readonly ManualSection[], captures: ManualCaptures = {}): string {
  let body = splitManualHeader(source).body;
  const firstHeading = parse(body).children.find((node) => node.type === "heading" && node.depth === 1);
  if (firstHeading?.position) {
    body = body.slice(0, firstHeading.position.start.offset) + body.slice(firstHeading.position.end.offset);
  }
  body = body.replace(/<!--\s*captura:\s*([\w-]+)\s*\|\s*([\s\S]*?)-->/g, (_comment, id: string, description: string) => {
    const capture = captures[id];
    if (!capture) return "";
    // El comentario ocupa su propia línea; no se consume su sangría (listas).
    // El título lleva el tamaño intrínseco hasta el render, sin importar fs al cliente.
    return `![${escapeMarkdown(description.trim())}](${capture.file} "${capture.width}x${capture.height}")`;
  }).replace(/\{\{empresa\}\}/g, () => escapeMarkdown(companyName));
  const tree = parse(body);
  const refs = definitions(tree);
  const edits: { start: number; end: number; value: string }[] = [];
  walk(tree, (node) => {
    if (node.type !== "link" && node.type !== "linkReference") return;
    const url = node.type === "link" ? node.url : refs.get(node.identifier)?.url;
    if (!url || !node.position) return;
    const target = resolveManualLink(url, section);
    if (!target) return;
    const start = node.position.start.offset!;
    const end = node.position.end.offset!;
    const labelStart = node.children[0]?.position?.start.offset;
    const labelEnd = node.children.at(-1)?.position?.end.offset;
    const label = labelStart !== undefined && labelEnd !== undefined ? body.slice(labelStart, labelEnd) : "";
    edits.push({ start, end, value: visibleTarget(target, visible) ? `[${label}](${target.href})` : label });
  });
  for (const edit of edits.sort((a, b) => b.start - a.start)) {
    body = body.slice(0, edit.start) + edit.value + body.slice(edit.end);
  }
  return body.trim();
}

function nodeText(node: Nodes): string {
  if (node.type === "html" || node.type === "definition") return "";
  if ("value" in node) return node.value;
  if (node.type === "image" || node.type === "imageReference") return node.alt ?? "";
  if ("children" in node) {
    const separator = ["root", "list", "listItem", "blockquote", "table", "tableRow", "tableCell"].includes(node.type) ? " " : "";
    return node.children.map(nodeText).join(separator);
  }
  return node.type === "break" ? " " : "";
}

export function plainText(markdown: string): string {
  return nodeText(parse(markdown)).replace(/\s+/g, " ").trim();
}

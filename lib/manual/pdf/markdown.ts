import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import type { Nodes, Root, Definition } from "mdast";

export type PdfInline =
  | { type: "text" | "code"; value: string }
  | { type: "strong" | "emphasis" | "delete"; children: PdfInline[] }
  | { type: "externalLink"; children: PdfInline[]; url: string };

export type PdfBlock =
  | { type: "paragraph"; children: PdfInline[] }
  | { type: "heading"; depth: number; children: PdfInline[] }
  | { type: "list"; ordered: boolean; start: number; items: PdfBlock[][] }
  | { type: "quote"; blocks: PdfBlock[] }
  | { type: "table"; rows: PdfInline[][][]; widths: number[]; align: ("left" | "right" | "center" | null)[] }
  | { type: "image"; src: string; alt: string; width?: number; height?: number }
  | { type: "code"; value: string }
  | { type: "rule" };

const parser = unified().use(remarkParse).use(remarkGfm);

function inlineText(nodes: PdfInline[]): string {
  return nodes.map((node) => "value" in node ? node.value : inlineText(node.children)).join("");
}

/** Conversión pura: sin React, archivos ni peticiones; las definiciones se resuelven por documento. */
export function mdastToBlocks(tree: Root): PdfBlock[] {
  const refs = new Map<string, Definition>();
  function collect(node: Nodes) {
    if (node.type === "definition" && !refs.has(node.identifier)) refs.set(node.identifier, node);
    if ("children" in node) node.children.forEach(collect);
  }
  collect(tree);

  function inline(node: Nodes): PdfInline[] {
    switch (node.type) {
      case "text": return [{ type: "text", value: node.value }];
      case "inlineCode": return [{ type: "code", value: node.value }];
      case "break": return [{ type: "text", value: "\n" }];
      case "strong": case "emphasis": case "delete":
        return [{ type: node.type, children: node.children.flatMap(inline) }];
      case "link": case "linkReference": {
        const children = node.children.flatMap(inline);
        const url = node.type === "link" ? node.url : refs.get(node.identifier)?.url;
        // Los enlaces de ayuda y las anclas se imprimen como texto, sin destinos ocultos/rotos.
        if (!url || /^(?:\/ayuda(?:[/?#]|$)|#)/.test(url) || !/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(url)) return children;
        return [{ type: "externalLink", children, url }];
      }
      case "image": case "imageReference": return [{ type: "text", value: node.alt ?? "" }];
      default: return [];
    }
  }

  function image(node: Extract<Nodes, { type: "image" | "imageReference" }>): PdfBlock[] {
    const ref = node.type === "imageReference" ? refs.get(node.identifier) : node;
    if (!ref) return [];
    const size = /^(\d+)x(\d+)$/.exec(ref.title ?? "");
    const validSize = size && Number(size[1]) > 0 && Number(size[2]) > 0
      && Number.isFinite(Number(size[1])) && Number.isFinite(Number(size[2]));
    return [{ type: "image", src: ref.url, alt: node.alt ?? "",
      width: validSize ? Number(size[1]) : undefined, height: validSize ? Number(size[2]) : undefined }];
  }

  function block(node: Nodes): PdfBlock[] {
    switch (node.type) {
      case "paragraph": {
        const result: PdfBlock[] = [];
        let pending: PdfInline[] = [];
        const flush = () => {
          if (pending.length) result.push({ type: "paragraph", children: pending });
          pending = [];
        };
        for (const child of node.children) {
          if (child.type === "image" || child.type === "imageReference") {
            flush();
            result.push(...image(child));
          } else pending.push(...inline(child));
        }
        flush();
        return result;
      }
      case "heading": return [{ type: "heading", depth: node.depth, children: node.children.flatMap(inline) }];
      case "list": return [{ type: "list", ordered: Boolean(node.ordered), start: node.start ?? 1,
        items: node.children.map((item) => item.children.flatMap(block)) }];
      case "blockquote": return [{ type: "quote", blocks: node.children.flatMap(block) }];
      case "table": {
        const rows = node.children.map((row) => row.children.map((cell) => cell.children.flatMap(inline)));
        // Acotar la proporción evita columnas ilegibles por un único texto muy largo.
        const weights = (rows[0] ?? []).map((_, column) => Math.min(48, Math.max(12,
          ...rows.map((row) => inlineText(row[column] ?? []).length))));
        const total = weights.reduce((sum, weight) => sum + weight, 0);
        return [{ type: "table", rows, widths: weights.map((weight) => weight / total), align: node.align ?? [] }];
      }
      case "thematicBreak": return [{ type: "rule" }];
      case "code": return [{ type: "code", value: node.value }];
      default: return [];
    }
  }
  return tree.children.flatMap(block);
}

export function parseMarkdown(markdown: string): PdfBlock[] {
  return mdastToBlocks(parser.parse(markdown));
}

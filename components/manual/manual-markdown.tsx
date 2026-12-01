import Link from "next/link";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { headingSlug } from "@/lib/manual/content";

// Los títulos pueden contener énfasis o código; el id usa todo el texto visible del nodo.
type TextNode = { type: string; value?: unknown; children?: TextNode[] };
function nodeText(node?: TextNode): string {
  if (!node) return "";
  return typeof node.value === "string" ? node.value : (node.children ?? []).map(nodeText).join("");
}

function anchorHref(href: string): string {
  const hash = href.indexOf("#");
  if (hash < 0 || (!href.startsWith("#") && !href.startsWith("/ayuda/"))) return href;
  try {
    return `${href.slice(0, hash)}#${headingSlug(decodeURIComponent(href.slice(hash + 1)))}`;
  } catch { return href; }
}

const components: Components = {
  h2: ({ children, node }) => <h2 id={headingSlug(nodeText(node))} className="mt-9 mb-4 scroll-mt-6 text-xl font-bold tracking-tight text-foreground">{children}</h2>,
  h3: ({ children, node }) => <h3 id={headingSlug(nodeText(node))} className="mt-7 mb-3 scroll-mt-6 text-base font-semibold text-foreground">{children}</h3>,
  // Una imagen Markdown llega envuelta en <p>; <figure> necesita un contenedor de bloque.
  p: ({ children, node }) => node?.children.some((child) => child.type === "element" && child.tagName === "img")
    ? <div className="my-3 leading-7 text-text-2">{children}</div>
    : <p className="my-3 leading-7 text-text-2">{children}</p>,
  img: ({ src, alt, title }) => {
    const size = /^(\d+)x(\d+)$/.exec(title ?? "");
    return (
      <figure className="my-4 min-w-0">
        {/* Capturas estáticas ya comprimidas; dimensiones del manifiesto, sin optimizador. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt ?? ""} loading="lazy" width={size ? Number(size[1]) : undefined} height={size ? Number(size[2]) : undefined}
          className="max-w-full h-auto rounded-xl border border-border shadow-card-sm" />
        {alt && <figcaption className="mt-2 text-xs leading-5 text-text-3">{alt}</figcaption>}
      </figure>
    );
  },
  ul: ({ children }) => <ul className="my-3 list-disc space-y-2 pl-6 marker:text-text-3 [&_ul]:my-2 [&_ul]:list-[circle]">{children}</ul>,
  ol: ({ children, start }) => <ol start={start} className="my-4 list-decimal space-y-3 pl-6 marker:font-semibold marker:text-foreground">{children}</ol>,
  li: ({ children }) => <li className="pl-1 leading-7 text-text-2 [&>p]:my-2">{children}</li>,
  strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
  code: ({ children }) => <code className="rounded border border-border bg-surface-2 px-1.5 py-0.5 font-mono text-[0.88em] text-foreground">{children}</code>,
  pre: ({ children }) => <pre className="my-4 max-w-full overflow-x-auto rounded-xl border border-border bg-surface-2 p-4 [&>code]:border-0 [&>code]:p-0">{children}</pre>,
  blockquote: ({ children }) => <blockquote className="my-5 rounded-r-xl border-l-4 border-brand bg-brand-soft px-4 py-1 text-text-2">{children}</blockquote>,
  table: ({ children }) => (
    <div role="region" aria-label="Tabla del manual" tabIndex={0} className="my-5 max-w-full overflow-x-auto rounded-xl border border-border focus-visible:outline-2 focus-visible:outline-brand">
      <table className="w-full min-w-[480px] border-collapse text-left text-[13px] leading-relaxed">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-surface-2 text-foreground">{children}</thead>,
  th: ({ children, style }) => <th style={style} className="border-b border-border px-4 py-3 align-top font-semibold">{children}</th>,
  td: ({ children, style }) => <td style={style} className="border-b border-border px-4 py-3 align-top text-text-2 [&>p]:my-0">{children}</td>,
  a: ({ children, href }) => {
    if (!href) return <>{children}</>;
    const className = "lk text-brand underline underline-offset-2";
    return href.startsWith("/") || href.startsWith("#")
      ? <Link href={anchorHref(href)} className={className}>{children}</Link>
      : <a href={href} className={className}>{children}</a>;
  },
  hr: () => <hr className="my-7 border-border" />,
};

export function ManualMarkdown({ body }: { body: string }) {
  return <div className="min-w-0 text-[14px] break-words [overflow-wrap:anywhere]"><Markdown remarkPlugins={[remarkGfm]} components={components}>{body}</Markdown></div>;
}

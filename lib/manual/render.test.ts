import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ManualMarkdown } from "@/components/manual/manual-markdown";

describe("Markdown del manual", () => {
  it("renderiza tablas GFM, listas anidadas, avisos y código con los tokens del proyecto", () => {
    const body = '## Pasos\n\n1. Uno\n   - Hijo **fuerte**\n2. Dos con `código`\n\n> Este flujo sólo aplica si…\n\n| Aviso | Solución |\n|---|---|\n| Error | Revisa |';
    const html = renderToStaticMarkup(createElement(ManualMarkdown, { body }));
    expect(html).toContain('id="pasos"');
    expect(html).toMatch(/<ol[^>]*>[\s\S]*<li[^>]*>[\s\S]*<ul/);
    expect(html).toContain("<strong");
    expect(html).toContain("<code");
    expect(html).toContain("bg-brand-soft");
    expect(html).toContain("overflow-x-auto");
    expect(html).toContain("<thead");
    expect(html).toContain("border-border");
  });
  it("las anclas del manual coinciden con h2/h3, incluso con acentos y énfasis", () => {
    const html = renderToStaticMarkup(createElement(ManualMarkdown, {
      body: '[SKU](#cómo-se-arma-el-sku)\n\n## Cómo se arma el **SKU**\n\n### Pedidos vencidos\n\n[Vencidos](#pedidos-vencidos)',
    }));
    expect(html).toContain('id="como-se-arma-el-sku"');
    expect(html).toContain('href="#como-se-arma-el-sku"');
    expect(html).toContain('id="pedidos-vencidos"');
    expect(html).toContain('href="#pedidos-vencidos"');
  });
});

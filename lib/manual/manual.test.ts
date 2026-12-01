import { describe, expect, it } from "vitest";
import { MODULES } from "@/lib/database.types";
import type { PermissionMap } from "@/lib/queries/session";
import { getManual } from "./loader";
import { parseManual } from "./parser";
import { getVisibleSections, isFlowVisible } from "./visibility";
import { headingSlug, manualLinks, resolveManualLink, transformBody, plainText } from "./content";
import { buildSearchIndex } from "./search-index";
import { searchManual } from "./search";
import { helpHref } from "./navigation";

const source = `---
titulo: Un título
modulo: Ventas
permiso: editar
roles: [Cajero, Super Admin]
orden: 2
opcional: false
resumen: Un resumen con dos puntos: ejemplo.
---

# Un título

Hola **{{empresa}}**.
`;
const permissions = (level: number) => Object.fromEntries(MODULES.map((m) => [m, level])) as PermissionMap;
const features = { cashea: false, "tienda-online": false };

describe("encabezado del manual", () => {
  it("lee el subconjunto YAML, listas, números, booleanos y texto con dos puntos", () => {
    expect(parseManual(source, "ventas", "01-prueba")).toMatchObject({
      titulo: "Un título", modulo: "Ventas", permiso: "editar", roles: ["Cajero", "Super Admin"],
      orden: 2, opcional: false, resumen: "Un resumen con dos puntos: ejemplo.", slug: "01-prueba",
    });
  });
  it.each(["titulo", "modulo", "permiso", "orden", "resumen"])("identifica el campo obligatorio ausente: %s", (field) => {
    expect(() => parseManual(source.replace(new RegExp(`^${field}:.*\\n`, "m"), ""), "ventas", "01-prueba"))
      .toThrow(new RegExp(`ventas/01-prueba.*${field}`));
  });
  it.each([
    ["permiso: editar", "permiso: desconocido"], ["orden: 2", "orden: dos"],
    ["modulo: Ventas", "modulo: Desconocido"], ["opcional: false", "opcional: sí"],
    ["roles: [Cajero, Super Admin]", "roles: Cajero"],
    ["opcional: false", "opcional: true"],
    ["opcional: false", "opcional: false\nfuncion: cashea"],
    ["modulo: Ventas", "modulo: Primeros pasos"],
  ])("rechaza metadatos inválidos (%s)", (before, after) => {
    expect(() => parseManual(source.replace(before, after), "ventas", "01-prueba")).toThrow();
  });
  it("acepta texto entre comillas y comentarios fuera de comillas", () => {
    const flow = parseManual(source.replace("titulo: Un título", 'titulo: "Un título # 1" # comentario').replace("orden: 2", "orden: 2 # comentario"), "ventas", "01-prueba");
    expect(flow.titulo).toBe("Un título # 1");
    expect(flow.orden).toBe(2);
  });
});

describe("archivos reales", () => {
  it("carga los 38 flujos, ignora README y conserva el orden por sección y flujo", () => {
    const sections = getManual();
    expect(sections.flatMap((s) => s.flows)).toHaveLength(38);
    expect(sections.map((s) => s.slug)).toEqual([
      "primeros-pasos", "ventas", "cierres", "pedidos-online", "clientes", "productos",
      "inventario", "cashea", "reportes", "usuarios", "sucursales", "configuracion",
    ]);
    for (const section of sections) {
      expect(section.flows.map((f) => f.orden)).toEqual(section.flows.map((f) => f.orden).sort((a, b) => a - b));
    }
    expect(getManual()).toBe(sections);
  });
  it("ningún enlace interno apunta a una sección o flujo inexistente", () => {
    const sections = getManual();
    const links = sections.flatMap((section) => section.flows.flatMap((flow) =>
      manualLinks(flow.body).map((href) => ({ flow, href, target: resolveManualLink(href, section.slug) })),
    ));
    expect(links.length).toBeGreaterThan(50);
    for (const { flow, href, target } of links) {
      if (!target) continue;
      const section = sections.find((s) => s.slug === target.section);
      expect(section, `${flow.section}/${flow.slug}: ${href}`).toBeDefined();
      if (target.slug) expect(section?.flows.some((f) => f.slug === target.slug), href).toBe(true);
    }
  });
});

describe("visibilidad según la matriz real", () => {
  const flow = parseManual(source, "ventas", "01-prueba");
  it("distingue ninguno, lectura y edición; roles es sólo informativo", () => {
    expect(isFlowVisible({ ...flow, permiso: "ninguno" }, { permissions: permissions(0), features })).toBe(true);
    expect(isFlowVisible(flow, { permissions: permissions(1), features })).toBe(false);
    expect(isFlowVisible({ ...flow, permiso: "ver" }, { permissions: permissions(1), features })).toBe(true);
    expect(isFlowVisible({ ...flow, roles: ["Otro rol"] }, { permissions: permissions(2), features })).toBe(true);
  });
  it.each(["cashea", "tienda-online"] as const)("exige función activa y permiso para %s", (funcion) => {
    const optional = { ...flow, opcional: true, funcion };
    expect(isFlowVisible(optional, { permissions: permissions(2), features })).toBe(false);
    expect(isFlowVisible(optional, { permissions: permissions(2), features: { ...features, [funcion]: true } })).toBe(true);
    expect(isFlowVisible(optional, { permissions: permissions(0), features: { cashea: true, "tienda-online": true } })).toBe(false);
  });
  it("omite secciones vacías y no cambia la caché compartida", () => {
    const all = getManual();
    expect(getVisibleSections(all, { permissions: permissions(0), features }).map((s) => s.slug)).toEqual(["primeros-pasos"]);
    expect(all.flatMap((s) => s.flows)).toHaveLength(38);
  });
});

describe("contenido y búsqueda", () => {
  const visible = getVisibleSections(getManual(), { permissions: permissions(2), features });
  it("quita YAML, primer h1 y capturas, y sustituye la empresa", () => {
    const result = transformBody(source + '\n<!-- captura: prueba | Una foto -->\n## Pasos\n', "ventas", "Tu negocio", visible);
    expect(result).toContain("Hola **Tu negocio**.");
    expect(result).toContain("## Pasos");
    expect(result).not.toMatch(/titulo:|# Un título|captura:/);
  });
  it("reescribe enlaces locales, entre secciones, secciones y anclas; desenlaza destinos ocultos", () => {
    const input = '[Cliente](02-cliente.md) [Producto](../productos/02-crear-y-editar.md#pasos) [Catálogo](../productos/) [Aquí](#algo) [Cashea](04-cashea.md) [Online](../pedidos-online/)';
    const result = transformBody(input, "ventas", "Negocio", visible);
    expect(result).toContain("[Cliente](/ayuda/ventas/02-cliente)");
    expect(result).toContain("[Producto](/ayuda/productos/02-crear-y-editar#pasos)");
    expect(result).toContain("[Catálogo](/ayuda/productos)");
    expect(result).toContain("[Aquí](#algo)");
    expect(result).toContain(" Cashea Online");
    expect(result).not.toContain("04-cashea");
  });
  it("conserva enlaces externos y código literal; procesa enlaces de referencia", () => {
    const result = transformBody('[Sitio](https://example.com) `clic [x](02-cliente.md)`\n\n[Cliente][cliente]\n\n[cliente]: 02-cliente.md', "ventas", "Negocio", visible);
    expect(result).toContain("https://example.com");
    expect(result).toContain("`clic [x](02-cliente.md)`");
    expect(result).toContain("[Cliente](/ayuda/ventas/02-cliente)");
  });
  it("crea anclas sin acentos y texto plano sin URLs ni sintaxis", () => {
    expect(headingSlug("¿Cómo se arma el SKU? Ágil")).toBe("como-se-arma-el-sku-agil");
    expect(plainText("## Título\n\n**Fuerte** y `código` [Cliente](/ayuda/clientes)\n\n<!-- oculto -->")).toBe("Título Fuerte y código Cliente");
  });
  it("sólo indexa flujos visibles y busca sin distinguir acentos ni mayúsculas", () => {
    const index = buildSearchIndex(visible, "Tu negocio");
    expect(index).not.toEqual(expect.arrayContaining([expect.objectContaining({ href: "/ayuda/ventas/04-cashea" })]));
    expect(searchManual(index, "CEDULA").length).toBeGreaterThan(0);
    expect(searchManual(index, "  ")).toEqual(index);
    expect(searchManual(index, "zzzz-no-existe")).toEqual([]);
    expect(index.every((item) => item.title && item.summary && item.section && item.text)).toBe(true);
  });
  it("escapa marcas en el nombre del negocio para mostrarlas como texto", () => {
    const result = transformBody("Hola {{empresa}}", "ventas", "Mi [negocio] *central*", visible);
    expect(manualLinks(result)).toEqual([]);
    expect(plainText(result)).toBe("Hola Mi [negocio] *central*");
  });
});

describe("acceso contextual", () => {
  it.each([
    ["/dashboard", "/ayuda/primeros-pasos"], ["/productos/abc", "/ayuda/productos"],
    ["/pedidos-online/abc", "/ayuda/pedidos-online"], ["/cierres", "/ayuda/cierres"],
    ["/proyectos", "/ayuda"], ["/ayuda/ventas", "/ayuda"],
  ])("%s lleva a %s", (pathname, href) => expect(helpHref(pathname)).toBe(href));
});

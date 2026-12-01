import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MODULES } from "@/lib/database.types";
import { DEFAULT_COMPANY_NAME } from "@/lib/brand-defaults";

const mocks = vi.hoisted(() => ({ session: vi.fn(), branding: vi.fn(), features: vi.fn() }));
vi.mock("@/lib/queries/session", () => ({ getSession: mocks.session }));
vi.mock("@/lib/queries/branding", () => ({ getBranding: mocks.branding }));
vi.mock("@/lib/queries/manual", () => ({ getManualFeatures: mocks.features }));
vi.mock("next/navigation", () => ({
  redirect: (href: string) => { throw new Error(`redirect:${href}`); },
  notFound: () => { throw new Error("notFound:404"); },
}));

import HelpPage from "@/app/(app)/ayuda/page";
import HelpSectionPage from "@/app/(app)/ayuda/[seccion]/page";
import HelpFlowPage from "@/app/(app)/ayuda/[seccion]/[flujo]/page";
import { getManualContext } from "./server";

function allow(level: number) {
  mocks.session.mockResolvedValue({ permissions: Object.fromEntries(MODULES.map((module) => [module, level])) });
}
const section = (seccion: string) => HelpSectionPage({ params: Promise.resolve({ seccion }) });
const flow = (seccion: string, flujo: string) => HelpFlowPage({ params: Promise.resolve({ seccion, flujo }) });

beforeEach(() => {
  vi.clearAllMocks();
  allow(2);
  mocks.branding.mockResolvedValue({ companyName: "Negocio de prueba" });
  mocks.features.mockResolvedValue({ cashea: false, "tienda-online": false });
});

describe("rutas de ayuda", () => {
  it("exige sesión en los tres niveles antes de consultar funciones", async () => {
    mocks.session.mockResolvedValue(null);
    await expect(HelpPage()).rejects.toThrow("redirect:/login");
    await expect(section("ventas")).rejects.toThrow("redirect:/login");
    await expect(flow("ventas", "01-vender")).rejects.toThrow("redirect:/login");
    expect(mocks.features).not.toHaveBeenCalled();
  });
  it("muestra el nombre del negocio y usa el genérico cuando falta", async () => {
    expect(renderToStaticMarkup(await HelpPage())).toContain("Guía de Negocio de prueba");
    mocks.branding.mockResolvedValue({ companyName: null });
    expect((await getManualContext()).companyName).toBe(DEFAULT_COMPANY_NAME);
  });
  it("los usuarios sin permisos sólo reciben primeros pasos", async () => {
    allow(0);
    const html = renderToStaticMarkup(await HelpPage());
    expect(html).toContain("/ayuda/primeros-pasos/01-activar-cuenta");
    expect(html).not.toContain('href="/ayuda/ventas');
    await expect(section("ventas")).rejects.toThrow("redirect:/ayuda");
    await expect(flow("ventas", "01-vender")).rejects.toThrow("notFound:404");
  });
  it("las secciones y flujos inexistentes devuelven 404", async () => {
    await expect(section("desconocida")).rejects.toThrow("notFound:404");
    await expect(flow("ventas", "no-existe")).rejects.toThrow("notFound:404");
    await expect(flow("otra", "01-vender")).rejects.toThrow("notFound:404");
  });
  it("las funciones desactivadas ocultan rutas y enlaces; anterior/siguiente saltan el flujo oculto", async () => {
    await expect(section("pedidos-online")).rejects.toThrow("redirect:/ayuda");
    await expect(flow("ventas", "04-cashea")).rejects.toThrow("notFound:404");
    const html = renderToStaticMarkup(await flow("ventas", "03-pago-mixto"));
    expect(html).toContain('href="/ayuda/ventas/02-cliente"');
    expect(html).toContain('href="/ayuda/ventas/05-borradores"');
    expect(html).not.toContain('href="/ayuda/ventas/04-cashea"');
    const first = renderToStaticMarkup(await flow("ventas", "01-vender"));
    expect(first).not.toContain('rel="prev"');
    const last = renderToStaticMarkup(await flow("ventas", "07-problemas"));
    expect(last).not.toContain('rel="next"');
  });
  it("sustituye la marca en el contenido sin contaminar otros negocios", async () => {
    mocks.features.mockResolvedValue({ cashea: false, "tienda-online": true });
    expect(renderToStaticMarkup(await flow("pedidos-online", "01-atender-pedido"))).toContain("tienda online de Negocio de prueba");
    mocks.branding.mockResolvedValue({ companyName: "Otra tienda" });
    const html = renderToStaticMarkup(await flow("pedidos-online", "01-atender-pedido"));
    expect(html).toContain("tienda online de Otra tienda");
    expect(html).not.toContain("Negocio de prueba");
  });
});

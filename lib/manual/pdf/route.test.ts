import { createElement } from "react";
import { Document } from "@react-pdf/renderer";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { redirect } from "next/navigation";
import { getManual } from "../loader";

const mocks = vi.hoisted(() => ({
  context: vi.fn(), branding: vi.fn(), render: vi.fn(), logo: vi.fn(), captures: vi.fn(), document: vi.fn(),
}));
vi.mock("@/components/manual/manual-pdf", () => ({ ManualPDF: mocks.document }));
vi.mock("../server", () => ({ getManualContext: mocks.context }));
vi.mock("@/lib/queries/branding", () => ({ getBranding: mocks.branding }));
vi.mock("@react-pdf/renderer", async (original) => ({
  ...await original<typeof import("@react-pdf/renderer")>(), renderToBuffer: mocks.render,
}));
vi.mock("./assets", () => ({ loadLogo: mocks.logo, loadCaptures: mocks.captures }));
import { GET } from "@/app/(app)/ayuda/pdf/route";

beforeEach(() => {
  vi.resetAllMocks();
  mocks.document.mockReturnValue(createElement(Document));
  mocks.branding.mockResolvedValue({ companyName: "Clínica Ñandú", primaryColor: "#123456", logoUrl: null });
  mocks.render.mockResolvedValue(Buffer.from("%PDF-test"));
  mocks.captures.mockResolvedValue({});
});

describe("GET /ayuda/pdf", () => {
  it("exige el contexto autenticado antes de consultar la marca o generar el PDF", async () => {
    mocks.context.mockImplementation(() => redirect("/login"));
    await expect(GET()).rejects.toMatchObject({ digest: expect.stringContaining("NEXT_REDIRECT") });
    expect(mocks.branding).not.toHaveBeenCalled();
    expect(mocks.render).not.toHaveBeenCalled();
  });
  it("entrega sólo los flujos visibles con encabezados de descarga privada", async () => {
    const all = getManual();
    mocks.context.mockResolvedValue({ companyName: "Clínica Ñandú", sections: [{ ...all[0], flows: all[0].flows.slice(0, 1) }] });
    const response = await GET();
    expect(response.headers.get("content-type")).toBe("application/pdf");
    expect(response.headers.get("content-disposition")).toBe('attachment; filename="manual-clinica-nandu.pdf"');
    expect(response.headers.get("cache-control")).toBe("private, no-store");
    expect(await response.text()).toBe("%PDF-test");
    const props = mocks.document.mock.calls[0][0];
    expect(props.restricted).toBe(true);
    expect(props.sections).toHaveLength(1);
    expect(props.sections[0].flows).toHaveLength(1);
    expect(props.sections[0].flows[0].title).toBe(all[0].flows[0].titulo);
  });
  it("incluye el manual completo si el contexto permite todos sus flujos", async () => {
    mocks.context.mockResolvedValue({ companyName: "Mi empresa", sections: getManual() });
    await GET();
    const props = mocks.document.mock.calls[0][0];
    expect(props.restricted).toBe(false);
    expect(props.sections.flatMap((section: { flows: unknown[] }) => section.flows)).toHaveLength(38);
  });
  it("reintenta con iniciales si un logo impide renderizar", async () => {
    mocks.context.mockResolvedValue({ companyName: "Mi empresa", sections: getManual().slice(0, 1) });
    mocks.logo.mockResolvedValue({ data: Buffer.from("logo"), format: "png", width: 10, height: 10 });
    mocks.render.mockRejectedValueOnce(new Error("Logo corrupto"));
    const response = await GET();
    expect(response.status).toBe(200);
    expect(mocks.render).toHaveBeenCalledTimes(2);
    expect(mocks.document.mock.calls[1][0].logo).toBeUndefined();
  });
});

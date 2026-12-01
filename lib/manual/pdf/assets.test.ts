import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getManualCaptures } from "../loader";
import { isAllowedLogoUrl, loadLogo, loadCaptures } from "./assets";

// Imagen mínima local: estas pruebas no hacen peticiones de red.
const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=", "base64");
const LOGO = "https://proyecto.supabase.co/storage/v1/object/public/wm-public/brand/logo";
beforeEach(() => vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://proyecto.supabase.co"));
afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

describe("assets del PDF", () => {
  it("acepta PNG por sus bytes aunque la URL no tenga extensión", async () => {
    const fetcher = vi.fn().mockResolvedValue(new Response(png));
    vi.stubGlobal("fetch", fetcher);
    expect(await loadLogo(LOGO)).toMatchObject({ data: png, format: "png" });
    expect(fetcher.mock.calls[0][1].signal).toBeInstanceOf(AbortSignal);
    expect(fetcher.mock.calls[0][1].redirect).toBe("error");
  });
  it("sólo descarga logos del almacenamiento público del propio proyecto", async () => {
    expect(isAllowedLogoUrl(LOGO)).toBe(true);
    for (const url of [
      "https://otro.example.com/storage/v1/object/public/logo.png",
      "http://169.254.169.254/latest/meta-data",
      "http://localhost:3000/api/keep-alive",
      "https://proyecto.supabase.co/rest/v1/settings",
      "https://user:pass@proyecto.supabase.co/storage/v1/object/public/logo.png",
      "no es una url",
    ]) expect(isAllowedLogoUrl(url)).toBe(false);
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    expect(await loadLogo("http://169.254.169.254/latest/meta-data")).toBeUndefined();
    expect(fetcher).not.toHaveBeenCalled();
  });
  it.each(["<svg></svg>", "GIF89a", "no es una imagen"])("descarta un formato no compatible: %s", async (body) => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(body)));
    expect(await loadLogo(LOGO)).toBeUndefined();
  });
  it("descarta bytes de PNG corruptos", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(png.subarray(0, 12))));
    expect(await loadLogo(LOGO)).toBeUndefined();
  });
  it("respalda logos ausentes, HTTP fallido o petición abortada", async () => {
    expect(await loadLogo(null)).toBeUndefined();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 404 })));
    expect(await loadLogo(LOGO)).toBeUndefined();
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new DOMException("Timeout", "TimeoutError")));
    expect(await loadLogo(LOGO)).toBeUndefined();
  });
  it("omite capturas inexistentes y rutas fuera de la carpeta de capturas", async () => {
    const images = await loadCaptures([
      { type: "image", src: "/manual/capturas/no-existe-para-prueba.jpg", alt: "Ausente" },
      { type: "image", src: "/manual/capturas/../../archivo.jpg", alt: "Otra ruta" },
      { type: "image", src: "https://example.com/image.jpg", alt: "Remota" },
    ]);
    expect(images).toEqual({});
  });
  it("lee una captura real del disco, también dentro de una lista", async () => {
    const capture = Object.values(getManualCaptures())[0];
    const images = await loadCaptures([{ type: "list", ordered: false, start: 1, items: [[
      { type: "image", src: capture.file, alt: "Captura", width: capture.width, height: capture.height },
    ]] }]);
    expect(images[capture.file].data.length).toBeGreaterThan(100);
    expect(images[capture.file].format).toBe("jpg");
  });
});

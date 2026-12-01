import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
// Usa el mismo decodificador ya instalado por renderer para validar antes de dibujar.
import resolveImage from "@react-pdf/image";
import type { PdfBlock } from "./markdown";

export type PdfImage = { data: Buffer; format: "png" | "jpg"; width: number; height: number };
export type PdfImages = Record<string, PdfImage>;
const MAX_LOGO_BYTES = 5 * 1024 * 1024;

async function raster(data: Buffer): Promise<PdfImage | undefined> {
  const png = data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  const jpg = data[0] === 255 && data[1] === 216 && data[2] === 255;
  if (!png && !jpg) return;
  try {
    const decoded = await resolveImage(data, { cache: false });
    if (!decoded || !decoded.width || !decoded.height || decoded.format === "svg") return;
    return { data, format: png ? "png" : "jpg", width: decoded.width, height: decoded.height };
  } catch {
    return;
  }
}

/**
 * El servidor sólo descarga logos del almacenamiento público del propio proyecto Supabase:
 * la URL sale de los ajustes y, sin este límite, serviría para pedir direcciones internas.
 */
export function isAllowedLogoUrl(url: string, supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL): boolean {
  if (!supabaseUrl) return false;
  try {
    const target = new URL(url);
    const storage = new URL(supabaseUrl);
    return target.origin === storage.origin
      && target.pathname.startsWith("/storage/v1/object/public/")
      && !target.username && !target.password;
  } catch {
    return false;
  }
}

/** El plazo cubre tanto las cabeceras como la descarga del cuerpo. Nunca pasa una URL al renderer. */
export async function loadLogo(url?: string | null): Promise<PdfImage | undefined> {
  if (!url || !isAllowedLogoUrl(url)) return;
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(5_000), cache: "no-store", redirect: "error" });
    if (!response.ok || Number(response.headers.get("content-length")) > MAX_LOGO_BYTES) return;
    const reader = response.body?.getReader();
    if (!reader) return;
    const chunks: Buffer[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_LOGO_BYTES) {
        await reader.cancel();
        return;
      }
      chunks.push(Buffer.from(value));
    }
    return await raster(Buffer.concat(chunks));
  } catch {
    return;
  }
}

/** Sólo imágenes del manual visible; restringe la ruta, incluso si cambia un Markdown. */
export async function loadCaptures(blocks: readonly PdfBlock[]): Promise<PdfImages> {
  const sources = new Set<string>();
  function collect(items: readonly PdfBlock[]) {
    for (const item of items) {
      if (item.type === "image" && /^\/manual\/capturas\/[\w-]+\.jpg$/.test(item.src)) sources.add(item.src);
      if (item.type === "list") item.items.forEach(collect);
      if (item.type === "quote") collect(item.blocks);
    }
  }
  collect(blocks);
  const images: PdfImages = {};
  await Promise.all([...sources].map(async (src) => {
    try {
      const data = await readFile(path.join(process.cwd(), "public", src));
      const image = await raster(data);
      if (image) images[src] = image;
    } catch {
      // Una captura ausente no impide descargar el manual.
    }
  }));
  return images;
}

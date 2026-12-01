import { renderToBuffer } from "@react-pdf/renderer";
import { ManualPDF } from "@/components/manual/manual-pdf";
import { getManualContext } from "@/lib/manual/server";
import { getManual, getManualCaptures } from "@/lib/manual/loader";
import { getBranding } from "@/lib/queries/branding";
import { loadCaptures, loadLogo } from "@/lib/manual/pdf/assets";
import { hasRestrictedContent, manualDate, pdfColor, pdfFileName, prepareManualSections } from "@/lib/manual/pdf/document";

export const runtime = "nodejs";

export async function GET() {
  // Comparte la comprobación de sesión y el filtrado por permisos/funciones de /ayuda.
  const { companyName, sections } = await getManualContext();
  const branding = await getBranding();
  const prepared = prepareManualSections(sections, companyName, getManualCaptures());
  const [images, logo] = await Promise.all([
    loadCaptures(prepared.flatMap((section) => section.flows.flatMap((flow) => flow.blocks))),
    loadLogo(branding.logoUrl),
  ]);
  const props = {
    companyName, sections: prepared, images, logo,
    color: pdfColor(branding.primaryColor), date: manualDate(),
    restricted: hasRestrictedContent(sections, getManual()),
  };
  let buffer: Buffer;
  try {
    buffer = await renderToBuffer(ManualPDF(props));
  } catch (error) {
    if (!logo) throw error;
    // Un PNG/JPG puede tener cabecera válida y fallar al incrustarse. La marca nunca bloquea el manual.
    buffer = await renderToBuffer(ManualPDF({ ...props, logo: undefined }));
  }
  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${pdfFileName(companyName)}"`,
      "Cache-Control": "private, no-store",
    },
  });
}

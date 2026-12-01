import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getManualContext } from "@/lib/manual/server";
import { transformBody } from "@/lib/manual/content";
import { getManualCaptures } from "@/lib/manual/loader";
import { flowHref } from "@/lib/manual/types";
import { ManualMarkdown } from "@/components/manual/manual-markdown";

export const metadata = { title: "Ayuda" };

export default async function HelpFlowPage({ params }: { params: Promise<{ seccion: string; flujo: string }> }) {
  const { companyName, sections } = await getManualContext();
  const { seccion, flujo } = await params;
  const section = sections.find((item) => item.slug === seccion);
  const index = section?.flows.findIndex((flow) => flow.slug === flujo) ?? -1;
  if (!section || index < 0) notFound();
  const flow = section.flows[index];
  const previous = section.flows[index - 1];
  const next = section.flows[index + 1];
  const body = transformBody(flow.body, section.slug, companyName, sections, getManualCaptures());
  return (
    <article className="mx-auto w-full max-w-[808px] min-w-0 px-4 py-6 sm:px-6 sm:py-8">
      <nav aria-label="Migas de pan" className="mb-5 flex flex-wrap items-center gap-2 text-[13px] text-text-2">
        <Link href="/ayuda" className="lk text-brand">Ayuda</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/ayuda/${section.slug}`} className="lk text-brand">{section.title}</Link>
      </nav>
      <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-[28px]">{flow.titulo}</h1>
      <p className="mt-3 mb-6 border-b border-border pb-6 text-base leading-relaxed text-text-2">{flow.resumen}</p>
      <ManualMarkdown body={body} />
      <nav aria-label="Flujos de esta sección" className="mt-10 grid grid-cols-1 gap-3 border-t border-border pt-5 sm:grid-cols-2">
        {previous ? (
          <Link rel="prev" href={flowHref(previous)} className="lk flex min-w-0 items-center gap-3 rounded-xl border border-border bg-card p-4 hover:bg-surface-2">
            <ArrowLeft aria-hidden="true" className="size-4 flex-none text-brand" />
            <span className="min-w-0"><span className="block text-xs text-text-3">Anterior</span><span className="font-medium text-foreground">{previous.titulo}</span></span>
          </Link>
        ) : <span className="hidden sm:block" />}
        {next && (
          <Link rel="next" href={flowHref(next)} className="lk flex min-w-0 items-center justify-end gap-3 rounded-xl border border-border bg-card p-4 text-right hover:bg-surface-2">
            <span className="min-w-0"><span className="block text-xs text-text-3">Siguiente</span><span className="font-medium text-foreground">{next.titulo}</span></span>
            <ArrowRight aria-hidden="true" className="size-4 flex-none text-brand" />
          </Link>
        )}
      </nav>
    </article>
  );
}

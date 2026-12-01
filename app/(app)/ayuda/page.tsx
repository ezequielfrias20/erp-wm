import Link from "next/link";
import { FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getManualContext } from "@/lib/manual/server";
import { buildSearchIndex } from "@/lib/manual/search-index";
import { ManualSearch } from "@/components/manual/manual-search";
import { FlowList } from "@/components/manual/flow-list";

export const metadata = { title: "Ayuda" };

export default async function HelpPage() {
  const { companyName, sections } = await getManualContext();
  const index = buildSearchIndex(sections, companyName);
  return (
    <div className="mx-auto w-full max-w-[1120px] min-w-0 px-4 py-6 sm:px-6 sm:py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Ayuda</h1>
        <Button asChild variant="secondary">
          <Link href="/ayuda/pdf" prefetch={false} download title="Incluye los temas que puedes ver con tu usuario.">
            <FileDown aria-hidden="true" />
            Descargar PDF
          </Link>
        </Button>
      </div>
      <p className="mt-2 mb-6 leading-relaxed text-text-2">Guía de {companyName}. Encuentra cómo hacer tus tareas en el sistema.</p>
      <ManualSearch index={index} />
      <div className="grid min-w-0 items-start gap-5 md:grid-cols-2">
        {sections.map((section) => (
          <section key={section.slug} className="min-w-0 overflow-hidden rounded-xl border border-border bg-card shadow-card-sm">
            <h2 className="border-b border-border px-4 py-4 text-base font-bold text-foreground">
              <Link href={`/ayuda/${section.slug}`} className="lk hover:text-brand">{section.title}</Link>
            </h2>
            <FlowList flows={section.flows} />
          </section>
        ))}
      </div>
    </div>
  );
}

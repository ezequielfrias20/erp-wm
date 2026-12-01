import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { MANUAL_SECTIONS } from "@/lib/manual/types";
import { getManualContext } from "@/lib/manual/server";
import { FlowList } from "@/components/manual/flow-list";

export const metadata = { title: "Ayuda" };

export default async function HelpSectionPage({ params }: { params: Promise<{ seccion: string }> }) {
  const { sections } = await getManualContext();
  const { seccion } = await params;
  if (!MANUAL_SECTIONS.some((section) => section.slug === seccion)) notFound();
  const section = sections.find((item) => item.slug === seccion);
  // El acceso contextual del header siempre tiene una salida útil, incluso sin permiso.
  if (!section) redirect("/ayuda");
  return (
    <div className="mx-auto w-full max-w-[808px] min-w-0 px-4 py-6 sm:px-6 sm:py-8">
      <nav aria-label="Migas de pan" className="mb-5 text-[13px] text-text-2"><Link href="/ayuda" className="lk text-brand">Ayuda</Link></nav>
      <h1 className="text-2xl font-bold tracking-tight text-foreground">{section.title}</h1>
      <p className="mt-2 mb-6 text-text-2">Elige el flujo que necesitas consultar.</p>
      <div className="rounded-xl border border-border bg-card shadow-card-sm"><FlowList flows={section.flows} /></div>
    </div>
  );
}

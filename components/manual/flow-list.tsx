import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { flowHref, type ManualFlow } from "@/lib/manual/types";

export function FlowList({ flows }: { flows: readonly ManualFlow[] }) {
  return (
    <ul className="divide-y divide-border">
      {flows.map((flow) => (
        <li key={flow.slug}>
          <Link href={flowHref(flow)} className="group flex items-start gap-3 rounded-lg px-4 py-4 transition-colors hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-brand">
            <div className="min-w-0 flex-1">
              <span className="lk font-semibold text-foreground group-hover:text-brand">{flow.titulo}</span>
              <p className="mt-1 text-[13px] leading-relaxed text-text-2">{flow.resumen}</p>
            </div>
            <ArrowRight aria-hidden="true" className="mt-0.5 size-4 flex-none text-text-3 group-hover:text-brand" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

"use client";

import { Suspense, use } from "react";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";
import { BrandMark } from "@/components/shell/brand-mark";
import { NAV_SECTIONS, type NavItem } from "@/components/shell/nav-items";
import { useCan } from "@/context/session";
import { fmtVES } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { BcvRate } from "@/lib/bcv";
import type { ShellSummary } from "@/components/shell/shell-data";

/** Sólo el badge espera el resumen; la navegación se pinta de inmediato. */
function SidebarBadge({ shell, badgeKey }: { shell: Promise<ShellSummary>; badgeKey: NonNullable<NavItem["badgeKey"]> }) {
  const count = use(shell)[badgeKey];
  if (!count) return null;
  return (
    <span className="flex-none rounded-full bg-warning-soft px-[7px] py-px text-[10.5px] font-bold text-warning">
      {count}
    </span>
  );
}

export function Sidebar({
  collapsed,
  shell,
  bcv,
  logoUrl,
  logoDarkUrl,
  companyName,
  onNavigate,
  className,
  width,
}: {
  collapsed: boolean;
  shell: Promise<ShellSummary>;
  bcv: BcvRate;
  logoUrl: string | null;
  logoDarkUrl: string | null;
  companyName: string | null;
  onNavigate?: (href: string) => void;
  className?: string;
  width?: number | string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { view } = useCan();
  const expanded = !collapsed;

  return (
    <aside
      data-collapsed={collapsed}
      className={cn(
        "relative flex flex-none flex-col border-r border-border bg-sidebar transition-[width] duration-200",
        className,
      )}
      style={{ width: width ?? (collapsed ? 76 : 262) }}
    >
      <div className="flex h-16 flex-none items-center border-b border-border px-4">
        <BrandMark
          variant="sidebar"
          collapsed={collapsed}
          logoUrl={logoUrl}
          logoDarkUrl={logoDarkUrl}
          companyName={companyName}
        />
      </div>

      <nav className="flex-1 overflow-x-hidden overflow-y-auto py-[14px]">
        {NAV_SECTIONS.map((section) => {
          const items = section.items.filter((i) => !i.module || view(i.module));
          if (items.length === 0) return null;
          return (
            <div key={section.label}>
              {expanded && (
                <div className="px-[26px] pt-1.5 pb-1.5 text-[10.5px] font-bold tracking-[0.09em] text-text-3 uppercase">
                  {section.label}
                </div>
              )}
              {items.map((item) => {
                const active =
                  pathname === item.href || pathname.startsWith(item.href + "/");
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={false}
                    onPointerEnter={() => router.prefetch(item.href)}
                    onFocus={() => router.prefetch(item.href)}
                    onClick={() => {
                      if (!active) onNavigate?.(item.href);
                    }}
                    data-active={active}
                    title={collapsed ? item.label : undefined}
                    className="nav-item mx-3 my-0.5 flex items-center gap-3 rounded-[10px] px-[14px] py-[9px] text-[13.5px] font-medium whitespace-nowrap text-text-2"
                  >
                    <Icon className="size-5 flex-none" strokeWidth={1.8} />
                    {expanded && <span className="flex-1">{item.label}</span>}
                    {expanded && item.badgeKey ? (
                      <Suspense fallback={null}>
                        <SidebarBadge shell={shell} badgeKey={item.badgeKey} />
                      </Suspense>
                    ) : null}
                  </Link>
                );
              })}
            </div>
          );
        })}
      </nav>

      {expanded && (
        <div className="m-3 flex-none rounded-xl border border-border bg-surface-2 p-[14px]">
          <div className="mb-2 flex items-center gap-2">
            <RefreshCw className="size-[18px] text-brand" />
            <span className="text-[12px] font-semibold text-foreground">
              Tasa BCV
            </span>
          </div>
          <div className="text-[18px] font-bold tracking-tight text-foreground">
            {fmtVES(bcv.rate)}
          </div>
          <div className="mt-0.5 text-[11px] text-text-3">por 1 USD · oficial</div>
        </div>
      )}
    </aside>
  );
}

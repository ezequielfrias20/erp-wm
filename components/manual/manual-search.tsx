"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { searchManual } from "@/lib/manual/search";
import type { ManualSearchEntry } from "@/lib/manual/types";

export function ManualSearch({ index }: { index: readonly ManualSearchEntry[] }) {
  const [query, setQuery] = useState("");
  const searching = query.trim().length > 0;
  const results = searching ? searchManual(index, query) : [];

  return (
    <section aria-label="Buscar en la ayuda" className="mb-8">
      <label htmlFor="manual-search" className="mb-2 block text-[13px] font-semibold text-foreground">¿Qué necesitas hacer?</label>
      <div className="relative">
        <Search aria-hidden="true" className="pointer-events-none absolute top-3.5 left-3.5 size-[18px] text-text-3" />
        <input
          id="manual-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Busca por tema, palabra o tarea…"
          aria-controls="manual-search-results"
          className="h-12 w-full rounded-xl border border-border bg-card pr-4 pl-11 text-base text-foreground shadow-card-sm outline-none placeholder:text-text-3 focus:border-brand focus:ring-2 focus:ring-brand/20 sm:text-sm"
        />
      </div>
      <p role="status" className="mt-2 text-[13px] text-text-2">
        {searching ? `${results.length} ${results.length === 1 ? "resultado" : "resultados"}` : "Busca en los flujos disponibles para tu usuario."}
      </p>
      <div id="manual-search-results">
        {searching && (
          results.length ? (
            <ul className="mt-3 divide-y divide-border rounded-xl border border-border bg-card">
              {results.map((result) => (
                <li key={result.href}>
                  <Link href={result.href} className="block rounded-xl p-4 hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-brand">
                    <span className="text-[11px] font-semibold text-brand">{result.section}</span>
                    <h2 className="mt-1 font-semibold text-foreground">{result.title}</h2>
                    <p className="mt-1 text-[13px] leading-relaxed text-text-2">{result.summary}</p>
                  </Link>
                </li>
              ))}
            </ul>
          ) : <p className="mt-3 rounded-xl border border-border bg-surface-2 p-4 text-text-2">No encontramos flujos con esas palabras. Prueba con otra búsqueda.</p>
        )}
      </div>
    </section>
  );
}

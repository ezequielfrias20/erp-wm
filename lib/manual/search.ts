import type { ManualSearchEntry } from "./types";

function normalize(text: string) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es-VE");
}

export function searchManual(index: readonly ManualSearchEntry[], query: string): ManualSearchEntry[] {
  const words = normalize(query).trim().split(/\s+/).filter(Boolean);
  return index.filter((item) => {
    const text = normalize(`${item.title} ${item.summary} ${item.section} ${item.text}`);
    return words.every((word) => text.includes(word));
  });
}

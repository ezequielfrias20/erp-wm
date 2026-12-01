export function inventoryQuantitiesError(...values: unknown[]): string | null {
  return values.every((value) => typeof value === "number" && Number.isInteger(value) && value >= 0)
    ? null
    : "Las cantidades deben ser números enteros mayores o iguales a 0.";
}

/** null viaja por la acción sin confundir una celda vacía o inválida con stock cero. */
export function parseImportStock(value: unknown): number | null {
  if (value == null || (typeof value !== "string" && typeof value !== "number")) return null;
  if (typeof value === "string" && !value.trim()) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

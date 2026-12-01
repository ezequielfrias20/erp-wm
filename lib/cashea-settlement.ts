export function settledAmountError(value: string | number): string | null {
  if ((typeof value !== "string" && typeof value !== "number") || (typeof value === "string" && !value.trim()) || !Number.isFinite(Number(value)) || Number(value) < 0) {
    return "Ingresa el monto depositado por Cashea.";
  }
  return null;
}

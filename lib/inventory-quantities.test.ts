import { describe, expect, it } from "vitest";
import { inventoryQuantitiesError, parseImportStock } from "./inventory-quantities";

describe("inventoryQuantitiesError", () => {
  it("acepta enteros no negativos, incluido cero", () => {
    expect(inventoryQuantitiesError(0, 12, 3)).toBeNull();
  });
  it.each([-1, 1.5, NaN, Infinity, -Infinity, null, "2"])("rechaza %s sin truncar ni convertir a cero", (value) => {
    expect(inventoryQuantitiesError(0, value, 0)).toBe("Las cantidades deben ser números enteros mayores o iguales a 0.");
  });
});

describe("parseImportStock", () => {
  it.each([undefined, null, "", "  ", "abc", NaN, Infinity])("marca %s para omitir la fila", (value) => {
    expect(parseImportStock(value)).toBeNull();
  });
  it("conserva cero y cantidades inválidas para la validación del servidor", () => {
    expect(parseImportStock("0")).toBe(0);
    expect(parseImportStock(" 12 ")).toBe(12);
    expect(parseImportStock("-1")).toBe(-1);
    expect(parseImportStock("1.5")).toBe(1.5);
  });
});

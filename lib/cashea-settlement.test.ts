import { describe, expect, it } from "vitest";
import { settledAmountError } from "./cashea-settlement";

describe("settledAmountError", () => {
  it.each(["", "  ", "abc", "Infinity", NaN, Infinity, -Infinity, -1])("rechaza el depósito %s", (value) => {
    expect(settledAmountError(value)).toBe("Ingresa el monto depositado por Cashea.");
  });
  it.each(["0", 0, "12.50", 12.5])("acepta el depósito explícito %s", (value) => {
    expect(settledAmountError(value)).toBeNull();
  });
});

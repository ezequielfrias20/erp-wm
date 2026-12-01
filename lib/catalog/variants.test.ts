import { describe, expect, it } from "vitest";
import { findDuplicate, legacyText, missingCombinations, variantDeleteBlockers, variantKey, variantMastersChanged } from "./variants";

describe("variantMastersChanged", () => {
  it("exige validar los maestros al crear una variante", () => {
    expect(variantMastersChanged(null, { colorId: null, optionValueId: null })).toBe(true);
  });

  it("conserva los maestros cuando ambos identificadores siguen iguales", () => {
    expect(variantMastersChanged(
      { colorId: "rojo", optionValueId: null },
      { colorId: "rojo", optionValueId: null },
    )).toBe(false);
  });

  it("detecta el cambio de color o de opción, incluso hacia null", () => {
    const current = { colorId: "rojo", optionValueId: "M" };
    expect(variantMastersChanged(current, { colorId: "azul", optionValueId: "M" })).toBe(true);
    expect(variantMastersChanged(current, { colorId: "rojo", optionValueId: null })).toBe(true);
  });
});

describe("variantKey", () => {
  it("distingue null de un identificador literal y separa los ejes", () => {
    expect(variantKey(null, "talla")).not.toBe(variantKey("null", "talla"));
    expect(variantKey("a", "b")).not.toBe(variantKey("b", "a"));
  });
});

describe("findDuplicate", () => {
  it("permite editar variantes importadas sin cambiar sus maestros nulos", () => {
    const existing = [
      { id: "v1", colorId: null, optionValueId: null },
      { id: "v2", colorId: null, optionValueId: null },
    ];
    expect(findDuplicate(existing, { ...existing[0] })).toBeNull();
    expect(findDuplicate(existing, { colorId: null, optionValueId: null })).toBe(existing[0]);
  });

  it("comprueba duplicados al cambiar color u opción de una variante", () => {
    const existing = [
      { id: "v1", colorId: "rojo", optionValueId: "M" },
      { id: "v2", colorId: "azul", optionValueId: "M" },
      { id: "v3", colorId: "rojo", optionValueId: "L" },
    ];
    expect(findDuplicate(existing, { ...existing[0], colorId: "azul" })).toBe(existing[1]);
    expect(findDuplicate(existing, { ...existing[0], optionValueId: "L" })).toBe(existing[2]);
  });

  it("encuentra la misma combinación con opción null", () => {
    const existing = [{ id: "v1", colorId: "rojo", optionValueId: null }];
    expect(findDuplicate(existing, { colorId: "rojo", optionValueId: null })).toBe(existing[0]);
  });

  it("no considera duplicada la misma variante", () => {
    const existing = [{ id: "v1", colorId: "rojo", optionValueId: null }];
    expect(findDuplicate(existing, { id: "v1", colorId: "rojo", optionValueId: null })).toBeNull();
  });
});

describe("missingCombinations", () => {
  it("devuelve cinco de seis combinaciones en orden color y talla", () => {
    expect(missingCombinations(
      [{ colorId: "rojo", optionValueId: "M" }],
      ["rojo", "azul"],
      ["S", "M", "L"],
    )).toEqual([
      { colorId: "rojo", optionValueId: "S" },
      { colorId: "rojo", optionValueId: "L" },
      { colorId: "azul", optionValueId: "S" },
      { colorId: "azul", optionValueId: "M" },
      { colorId: "azul", optionValueId: "L" },
    ]);
  });
});

describe("legacyText", () => {
  it("sin color ni opción devuelve todos los textos null", () => {
    expect(legacyText(null, null)).toEqual({ color: null, color_hex: null, size: null });
  });

  it("con color y opción devuelve nombre, hex y etiqueta", () => {
    expect(legacyText({ name: "Rojo", hex: "#ff0000" }, { label: "M" }))
      .toEqual({ color: "Rojo", color_hex: "#ff0000", size: "M" });
  });
});

describe("variantDeleteBlockers", () => {
  it("sin referencias ni stock no bloquea", () => {
    expect(variantDeleteBlockers({ saleLines: 0, purchaseLines: 0, stock: 0, aliases: 0 })).toEqual([]);
  });

  it("stock y alias bloquean en ese orden", () => {
    expect(variantDeleteBlockers({ saleLines: 0, purchaseLines: 0, stock: 1, aliases: 1 }))
      .toEqual(["stock", "aliases"]);
  });
});

import { describe, expect, it } from "vitest";
import { STATUS_LABEL, STATUS_TONE, availableActions, branchScopeError, canConvertGroup, expiredOrderNotice, groupByBranch, isUuid, shouldNotify, timeLeftLabel } from "./rules";
import type { BranchGroup, OnlineOrderItemView } from "./types";

const itemA1: OnlineOrderItemView = {
  id: "a1", variantId: "v1", branchId: "A", branchName: "Caracas Centro",
  quantity: 2, unitPrice: 31.25, productName: "Bata", variantLabel: "Azul",
  sku: "SKU-1", saleId: null, invoiceNumber: null, releasedAt: null,
};
const itemA2 = { ...itemA1, id: "a2", quantity: 1, unitPrice: 12.1 };
const itemB1 = { ...itemA1, id: "b1", branchId: "B", branchName: "Valencia" };
const pendingGroupA: BranchGroup = {
  branchId: "A", branchName: "Caracas Centro", items: [itemA1], subtotal: 62.5, state: "pendiente",
};

describe("shouldNotify", () => {
  const older = "2026-11-19T10:00:00Z";
  const newer = "2026-11-19T10:01:00Z";

  it("no avisa en la primera lectura ni si no hay solicitud nueva", () => {
    expect(shouldNotify(null, newer)).toBe(false);
    expect(shouldNotify(older, null)).toBe(false);
  });

  it("avisa sólo si la fecha más reciente avanzó", () => {
    expect(shouldNotify(older, newer)).toBe(true);
    expect(shouldNotify(older, older)).toBe(false);
    expect(shouldNotify(newer, older)).toBe(false);
  });
});

describe("groupByBranch", () => {
  it("agrupa y ordena por nombre de sucursal", () => {
    expect(groupByBranch([itemB1, itemA1, itemA2]).map((group) => group.branchName)).toEqual(["Caracas Centro", "Valencia"]);
    expect(groupByBranch([itemB1, itemA1, itemA2])[0].items.map((item) => item.id)).toEqual(["a1", "a2"]);
  });

  it("marca vendido si hay venta y no quedan líneas pendientes", () => {
    expect(groupByBranch([{ ...itemA1, saleId: "s1" }])[0].state).toBe("vendido");
    expect(groupByBranch([{ ...itemA1, saleId: "s1" }, { ...itemA2, releasedAt: "2026-11-19T10:00:00Z" }])[0].state).toBe("vendido");
    expect(groupByBranch([{ ...itemA1, saleId: "s1" }, itemA2])[0].state).toBe("pendiente");
  });

  it("marca liberado sólo si todas las líneas se liberaron sin venta", () => {
    expect(groupByBranch([{ ...itemA1, releasedAt: "2026-11-19T10:00:00Z" }])[0].state).toBe("liberado");
    expect(groupByBranch([{ ...itemA1, releasedAt: "2026-11-19T10:00:00Z" }, itemA2])[0].state).toBe("pendiente");
  });

  it("redondea el subtotal del grupo a dos decimales", () => {
    expect(groupByBranch([itemA1])[0].subtotal).toBe(62.5);
    expect(groupByBranch([{ ...itemA1, quantity: 3, unitPrice: 0.335 }])[0].subtotal).toBe(1.01);
  });
});

describe("estados y acciones", () => {
  it("expone las etiquetas y tonos acordados", () => {
    expect(STATUS_LABEL).toEqual({ solicitada: "Nueva", aceptada: "Aceptada", completada: "Completada", rechazada: "Rechazada", cancelada: "Cancelada", vencida: "Vencida" });
    expect(STATUS_TONE).toEqual({ solicitada: "brand", aceptada: "warning", completada: "success", rechazada: "muted", cancelada: "muted", vencida: "danger" });
  });

  it("permite aceptar o rechazar una solicitud incluso vencida", () => {
    expect(availableActions({ status: "vencida", storedStatus: "solicitada" }, true)).toEqual(["aceptar", "rechazar"]);
  });

  it("permite gestionar una aceptación incluso vencida", () => {
    expect(availableActions({ status: "vencida", storedStatus: "aceptada" }, true)).toEqual(["convertir", "extender", "cancelar"]);
  });

  it("no ofrece acciones para estados cerrados o sin permiso", () => {
    expect(availableActions({ status: "completada", storedStatus: "completada" }, true)).toEqual([]);
    expect(availableActions({ status: "solicitada", storedStatus: "solicitada" }, false)).toEqual([]);
  });
});

describe("expiredOrderNotice", () => {
  it("sólo avisa en pedidos vencidos", () => {
    expect(expiredOrderNotice({ status: "solicitada", storedStatus: "solicitada" }, true)).toBeNull();
    expect(expiredOrderNotice({ status: "completada", storedStatus: "completada" }, true)).toBeNull();
  });

  it("explica qué hacer con una solicitud vencida", () => {
    expect(expiredOrderNotice({ status: "vencida", storedStatus: "solicitada" }, true)).toContain("recházala");
    expect(expiredOrderNotice({ status: "vencida", storedStatus: "solicitada" }, false)).not.toContain("recházala");
  });

  it("explica qué hacer con un apartado firme vencido", () => {
    expect(expiredOrderNotice({ status: "vencida", storedStatus: "aceptada" }, true)).toContain("Extiéndelo");
    expect(expiredOrderNotice({ status: "vencida", storedStatus: "aceptada" }, false)).not.toContain("Extiéndelo");
  });
});

describe("canConvertGroup", () => {
  it("acepta un grupo pendiente dentro del alcance", () => {
    expect(canConvertGroup(pendingGroupA, { assignedBranchId: "A" })).toEqual({ ok: true });
    expect(canConvertGroup(pendingGroupA, { assignedBranchId: null })).toEqual({ ok: true });
  });

  it("rechaza una sucursal diferente", () => {
    expect(canConvertGroup(pendingGroupA, { assignedBranchId: "B" })).toEqual({ ok: false, reason: "Sólo puedes vender en tu sucursal" });
  });

  it("rechaza grupos sin líneas pendientes", () => {
    expect(canConvertGroup({ ...pendingGroupA, state: "vendido" }, { assignedBranchId: null })).toEqual({ ok: false, reason: "Este grupo ya no tiene productos pendientes" });
  });
});

describe("branchScopeError", () => {
  it("permite gestionar cualquier sucursal sin asignación", () => {
    expect(branchScopeError(null, ["A"], ["B"])).toBeNull();
    expect(branchScopeError(null, [], [])).toBeNull();
  });

  it("exige que el pedido tenga una línea en la sucursal asignada", () => {
    expect(branchScopeError("A", ["B"], [])).toBe("Este pedido no tiene productos de tu sucursal");
    expect(branchScopeError("A", [], ["B"])).toBe("Este pedido no tiene productos de tu sucursal");
  });

  it("impide asignar líneas a otra sucursal", () => {
    expect(branchScopeError("A", ["A", "B"], ["B"])).toBe("Sólo puedes asignar productos a tu sucursal");
    expect(branchScopeError("A", ["A"], ["A", "B"])).toBe("Sólo puedes asignar productos a tu sucursal");
  });

  it("permite cambios dentro de la sucursal asignada", () => {
    expect(branchScopeError("A", ["A", "B"], ["A"])).toBeNull();
    expect(branchScopeError("A", ["A"], [])).toBeNull();
  });
});

describe("isUuid", () => {
  it("acepta UUID y rechaza valores inválidos", () => {
    expect(isUuid("0d9e5258-72d3-4c0c-9fce-6fdaabf81750")).toBe(true);
    expect(isUuid("no-es-un-uuid")).toBe(false);
    expect(isUuid(null)).toBe(false);
  });
});

describe("timeLeftLabel", () => {
  const now = new Date("2026-11-19T10:00:00Z");

  it("muestra raya si no hay vencimiento", () => {
    expect(timeLeftLabel(null, now)).toBe("—");
  });

  it("muestra minutos cuando falta menos de una hora", () => {
    expect(timeLeftLabel("2026-11-19T10:30:00Z", now)).toBe("Vence en 30 min");
    expect(timeLeftLabel("2026-11-19T10:59:59Z", now)).toBe("Vence en 59 min");
    expect(timeLeftLabel("2026-11-19T10:00:01Z", now)).toBe("Vence en 1 min");
  });

  it("muestra horas y minutos desde una hora", () => {
    expect(timeLeftLabel("2026-11-19T11:00:00Z", now)).toBe("Vence en 1 h 0 min");
    expect(timeLeftLabel("2026-11-19T12:15:00Z", now)).toBe("Vence en 2 h 15 min");
  });

  it("marca el vencimiento al llegar a la hora límite", () => {
    expect(timeLeftLabel("2026-11-19T09:00:00Z", now)).toBe("Vencido");
    expect(timeLeftLabel("2026-11-19T10:00:00Z", now)).toBe("Vencido");
  });
});

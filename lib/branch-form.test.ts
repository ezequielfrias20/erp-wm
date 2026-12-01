import { describe, expect, it } from "vitest";
import { parseBranchForm } from "./branch-form";

describe("parseBranchForm", () => {
  it.each(["none", "", "  "])("envía null al elegir Sin asignar (%s)", (manager) => {
    const form = new FormData();
    form.set("manager_id", manager);
    expect(parseBranchForm(form).manager_id).toBeNull();
  });
  it("conserva el identificador de un responsable", () => {
    const form = new FormData();
    form.set("manager_id", " responsable-id ");
    expect(parseBranchForm(form).manager_id).toBe("responsable-id");
  });
  it("crea sucursales activas por defecto y permite desactivarlas", () => {
    const form = new FormData();
    expect(parseBranchForm(form).is_active).toBe(true);
    form.set("is_active", "false");
    expect(parseBranchForm(form).is_active).toBe(false);
    form.set("is_active", "true");
    expect(parseBranchForm(form).is_active).toBe(true);
  });
});

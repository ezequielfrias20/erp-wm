import { describe, expect, it } from "vitest";
import { permissionChangeError } from "./permissions-guard";

const change = { actorRole: "Administrador", actorLevelInModule: 1, targetRole: "Cajero", newLevel: 1, module: "Ventas" };

describe("permissionChangeError", () => {
  it("permite al Super Admin cambiar cualquier rol, incluido el propio", () => {
    expect(permissionChangeError({ ...change, actorRole: "Super Admin", targetRole: "Super Admin", newLevel: 2 })).toBeNull();
  });
  it("protege Super Admin antes de evaluar los demás límites", () => {
    expect(permissionChangeError({ ...change, targetRole: "Super Admin", newLevel: 2 })).toBe("Solo un Super Admin puede cambiar permisos de Super Admin.");
  });
  it("impide cambiar el propio rol incluso para bajar el acceso", () => {
    expect(permissionChangeError({ ...change, targetRole: change.actorRole, newLevel: 0 })).toBe("No puedes cambiar los permisos de tu propio rol.");
  });
  it("impide otorgar más acceso del que tiene el actor en ese módulo", () => {
    expect(permissionChangeError({ ...change, newLevel: 2 })).toBe("No puedes dar más acceso del que tienes en Ventas.");
    expect(permissionChangeError({ ...change, actorLevelInModule: 0 })).toBe("No puedes dar más acceso del que tienes en Ventas.");
  });
  it("permite niveles iguales o menores en otro rol", () => {
    expect(permissionChangeError(change)).toBeNull();
    expect(permissionChangeError({ ...change, newLevel: 0 })).toBeNull();
  });
});

import { describe, expect, it } from "vitest";
import { canViewConfigurationSection } from "./configuration-sections";

const sections = ["perfil", "empresa", "marca", "apariencia", "ventas", "tienda", "catalogo", "usuarios", "notif", "auditoria"];

describe("canViewConfigurationSection", () => {
  it("sin Configuración sólo muestra Mi perfil y Apariencia", () => {
    expect(sections.filter((section) => canViewConfigurationSection(section, { canViewSettings: false, canEditCatalog: false })))
      .toEqual(["perfil", "apariencia"]);
  });
  it("permite Catálogo con Inventario de edición aunque no pueda ver Configuración", () => {
    expect(sections.filter((section) => canViewConfigurationSection(section, { canViewSettings: false, canEditCatalog: true })))
      .toEqual(["perfil", "apariencia", "catalogo"]);
  });
  it("con Configuración de lectura muestra todas las secciones", () => {
    expect(sections.every((section) => canViewConfigurationSection(section, { canViewSettings: true, canEditCatalog: false }))).toBe(true);
  });
});

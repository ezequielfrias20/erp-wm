export function canViewConfigurationSection(
  section: string,
  { canViewSettings, canEditCatalog }: { canViewSettings: boolean; canEditCatalog: boolean },
): boolean {
  return canViewSettings || section === "perfil" || section === "apariencia" ||
    (section === "catalogo" && canEditCatalog);
}

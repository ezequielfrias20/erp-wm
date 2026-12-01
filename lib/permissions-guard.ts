export function permissionChangeError({
  actorRole, actorLevelInModule, targetRole, newLevel, module,
}: {
  actorRole: string;
  actorLevelInModule: number;
  targetRole: string;
  newLevel: number;
  module: string;
}): string | null {
  if (actorRole === "Super Admin") return null;
  if (targetRole === "Super Admin") return "Solo un Super Admin puede cambiar permisos de Super Admin.";
  if (targetRole === actorRole) return "No puedes cambiar los permisos de tu propio rol.";
  if (newLevel > actorLevelInModule) return `No puedes dar más acceso del que tienes en ${module}.`;
  return null;
}

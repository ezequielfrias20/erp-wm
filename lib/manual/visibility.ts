import { canEdit, canView } from "@/lib/permissions";
import type { ManualAccess, ManualFlow, ManualSection } from "./types";

export function isFlowVisible(flow: ManualFlow, { permissions, features }: ManualAccess): boolean {
  if (flow.opcional && (!flow.funcion || !features[flow.funcion])) return false;
  if (flow.permiso === "ninguno") return true;
  if (flow.modulo === "Primeros pasos") return false;
  return flow.permiso === "editar" ? canEdit(permissions, flow.modulo) : canView(permissions, flow.modulo);
}

export function getVisibleSections(sections: readonly ManualSection[], access: ManualAccess): ManualSection[] {
  return sections.map((section) => ({ ...section, flows: section.flows.filter((flow) => isFlowVisible(flow, access)) }))
    .filter((section) => section.flows.length > 0);
}

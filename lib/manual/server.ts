import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { DEFAULT_COMPANY_NAME } from "@/lib/brand-defaults";
import { getSession } from "@/lib/queries/session";
import { getBranding } from "@/lib/queries/branding";
import { getManualFeatures } from "@/lib/queries/manual";
import { getManual } from "./loader";
import { getVisibleSections } from "./visibility";

/** La sesión se comprueba antes de consultar funciones o enviar contenido al cliente. */
export const getManualContext = cache(async () => {
  const session = await getSession();
  if (!session) redirect("/login");
  const [branding, features] = await Promise.all([getBranding(), getManualFeatures()]);
  const sections = getVisibleSections(getManual(), { permissions: session.permissions, features });
  return { companyName: branding.companyName ?? DEFAULT_COMPANY_NAME, sections };
});

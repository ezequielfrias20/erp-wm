import { MANUAL_SECTIONS } from "./types";

export function helpHref(pathname: string): string {
  const screen = pathname.split("/")[1];
  const section = screen === "dashboard" ? "primeros-pasos" : screen;
  return MANUAL_SECTIONS.some((item) => item.slug === section) ? `/ayuda/${section}` : "/ayuda";
}

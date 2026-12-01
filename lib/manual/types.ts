import type { ModuleName } from "@/lib/database.types";
import type { PermissionMap } from "@/lib/queries/session";

export const MANUAL_SECTIONS = [
  { slug: "primeros-pasos", title: "Primeros pasos" },
  { slug: "ventas", title: "Ventas" },
  { slug: "cierres", title: "Cierres diarios" },
  { slug: "pedidos-online", title: "Pedidos online" },
  { slug: "clientes", title: "Clientes" },
  { slug: "productos", title: "Productos" },
  { slug: "inventario", title: "Inventario" },
  { slug: "cashea", title: "Cashea" },
  { slug: "reportes", title: "Reportes" },
  { slug: "usuarios", title: "Usuarios" },
  { slug: "sucursales", title: "Sucursales" },
  { slug: "configuracion", title: "Configuración" },
] as const;

export type ManualFeature = "cashea" | "tienda-online";
export type ManualFeatures = Record<ManualFeature, boolean>;
export type ManualAccess = { permissions: PermissionMap; features: ManualFeatures };
export type ManualFlow = {
  titulo: string;
  modulo: ModuleName | "Primeros pasos";
  permiso: "ninguno" | "ver" | "editar";
  roles: readonly string[];
  orden: number;
  opcional: boolean;
  funcion?: ManualFeature;
  resumen: string;
  section: string;
  slug: string;
  body: string;
};
export type ManualSection = { slug: string; title: string; flows: readonly ManualFlow[] };
export type ManualCaptures = Readonly<Record<string, { file: string; width: number; height: number }>>;
export type ManualSearchEntry = {
  href: string;
  title: string;
  summary: string;
  section: string;
  text: string;
};

export function flowHref(flow: Pick<ManualFlow, "section" | "slug">): string {
  return `/ayuda/${flow.section}/${flow.slug}`;
}

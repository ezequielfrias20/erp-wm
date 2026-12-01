import {
  LayoutDashboard,
  ShoppingCart,
  Globe,
  Boxes,
  Shirt,
  Users,
  FolderKanban,
  Store,
  Shield,
  BarChart3,
  Wallet,
  Settings,
  ClipboardCheck,
  CircleHelp,
  type LucideIcon,
} from "lucide-react";
import type { ModuleName } from "@/lib/database.types";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  module?: ModuleName;
  badgeKey?: "lowStock" | "onlineNew";
};

export type NavSection = { label: string; items: NavItem[] };

export const NAV_SECTIONS: NavSection[] = [
  {
    label: "Principal",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, module: "Dashboard" },
      { href: "/ventas", label: "Ventas", icon: ShoppingCart, module: "Ventas" },
      { href: "/pedidos-online", label: "Pedidos online", icon: Globe, module: "Ventas", badgeKey: "onlineNew" },
      { href: "/inventario", label: "Inventario", icon: Boxes, module: "Inventario", badgeKey: "lowStock" },
      { href: "/productos", label: "Productos", icon: Shirt, module: "Productos" },
      { href: "/clientes", label: "Clientes", icon: Users, module: "Clientes" },
      { href: "/proyectos", label: "Proyectos", icon: FolderKanban, module: "Proyectos" },
    ],
  },
  {
    label: "Gestión",
    items: [
      { href: "/sucursales", label: "Sucursales", icon: Store, module: "Sucursales" },
      { href: "/usuarios", label: "Usuarios", icon: Shield, module: "Usuarios" },
      { href: "/reportes", label: "Reportes", icon: BarChart3, module: "Reportes" },
      { href: "/cashea", label: "Cashea", icon: Wallet, module: "Reportes" },
      { href: "/cierres", label: "Cierres diarios", icon: ClipboardCheck, module: "Ventas" },
    ],
  },
  {
    label: "Sistema",
    items: [
      { href: "/configuracion", label: "Configuración", icon: Settings, module: "Configuración" },
      { href: "/ayuda", label: "Ayuda", icon: CircleHelp },
    ],
  },
];

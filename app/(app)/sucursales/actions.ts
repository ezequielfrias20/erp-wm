"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { audit } from "@/lib/audit";
import { getSession } from "@/lib/queries/session";
import { canEdit } from "@/lib/permissions";
import { parseBranchForm } from "@/lib/branch-form";

export type FormState = { error?: string; ok?: boolean } | null;

export async function saveBranch(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const session = await getSession();
  if (!session) return { error: "Debes iniciar sesión." };
  if (!canEdit(session.permissions, "Sucursales")) {
    return { error: "No tienes permiso para editar sucursales." };
  }

  const id = String(formData.get("id") ?? "").trim();
  const values = parseBranchForm(formData);
  if (!values.code || !values.city || !values.name) {
    return { error: "Código, ciudad y nombre son obligatorios." };
  }

  const supabase = await createClient();
  if (id) {
    const { error } = await supabase.from("branches").update(values).eq("id", id);
    if (error) return { error: error.message };
    await audit(`Editó la sucursal ${values.city}`, "Sucursales");
  } else {
    const { error } = await supabase.from("branches").insert(values);
    if (error) return { error: error.message };
    await audit(`Creó la sucursal ${values.city}`, "Sucursales");
  }

  revalidatePath("/sucursales");
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function deleteBranch(id: string): Promise<FormState> {
  const session = await getSession();
  if (!session) return { error: "Debes iniciar sesión." };
  if (!canEdit(session.permissions, "Sucursales")) {
    return { error: "No tienes permiso para editar sucursales." };
  }

  const supabase = await createClient();
  const references = await Promise.all(
    (["sales", "inventory", "profiles", "customers", "daily_closures"] as const).map((table) =>
      supabase.from(table).select("id").eq("branch_id", id).limit(1),
    ),
  );
  const failed = references.find((result) => result.error);
  if (failed?.error) return { error: failed.error.message };
  if (references.some((result) => result.data?.length)) {
    return { error: "No se puede borrar: la sucursal tiene ventas, inventario, usuarios o clientes. Desactívala en su lugar." };
  }
  const { error } = await supabase.from("branches").delete().eq("id", id);
  if (error) return { error: error.message };
  await audit("Eliminó una sucursal", "Sucursales", "warn");
  revalidatePath("/sucursales");
  revalidatePath("/", "layout");
  return { ok: true };
}

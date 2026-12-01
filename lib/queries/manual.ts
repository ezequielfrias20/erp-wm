import "server-only";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import type { ManualFeatures } from "@/lib/manual/types";

/** Deduplica por petición, sin congelar funciones ni el alcance RLS entre usuarios. */
export const getManualFeatures = cache(async (): Promise<ManualFeatures> => {
  const supabase = await createClient();
  const [payments, branches] = await Promise.all([
    supabase.from("payment_methods").select("id").eq("enabled", true).eq("is_financed", true).limit(1),
    supabase.from("branches").select("id").eq("online_enabled", true).limit(1),
  ]);
  if (payments.error || branches.error) {
    throw new Error("No se pudieron consultar las funciones del manual.");
  }
  return { cashea: Boolean(payments.data?.length), "tienda-online": Boolean(branches.data?.length) };
});

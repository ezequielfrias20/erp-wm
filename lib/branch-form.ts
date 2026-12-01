export function parseBranchForm(formData: FormData) {
  const num = (k: string) => {
    const v = formData.get(k);
    return v === null || v === "" ? null : Number(v);
  };
  const managerId = String(formData.get("manager_id") ?? "").trim();
  return {
    is_active: !formData.has("is_active") || ["on", "true"].includes(String(formData.get("is_active"))),
    code: String(formData.get("code") ?? "").trim(),
    city: String(formData.get("city") ?? "").trim(),
    name: String(formData.get("name") ?? "").trim(),
    address: String(formData.get("address") ?? "").trim() || null,
    phone: String(formData.get("phone") ?? "").trim() || null,
    monthly_goal: num("monthly_goal") ?? 0,
    color: String(formData.get("color") ?? "").trim() || null,
    manager_id: managerId && managerId !== "none" ? managerId : null,
    map_x: num("map_x"),
    map_y: num("map_y"),
  };
}


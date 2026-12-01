import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  session: vi.fn(), from: vi.fn(), admin: vi.fn(), authDelete: vi.fn(), fetchRows: vi.fn(),
}));
vi.mock("@/lib/queries/session", () => ({ getSession: mocks.session, invalidateSessionCache: vi.fn() }));
vi.mock("@/lib/supabase/server", () => ({ createClient: async () => ({ from: mocks.from }) }));
vi.mock("@/lib/supabase/admin", () => ({ createAdminClient: mocks.admin }));
vi.mock("@/lib/supabase/pagination", () => ({ fetchAllRows: mocks.fetchRows }));
vi.mock("@/lib/queries/inventory-options", () => ({ getInventoryOptions: vi.fn() }));
vi.mock("@/lib/audit", () => ({ audit: vi.fn() }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("next/headers", () => ({ headers: vi.fn() }));

import { deleteBranch, saveBranch } from "@/app/(app)/sucursales/actions";
import { deleteUser, setPermission } from "@/app/(app)/usuarios/actions";
import { createStockEntry, importInventory, updateStock } from "@/app/(app)/inventario/actions";
import { updateAvatar, updateMyProfile } from "@/app/(app)/configuracion/actions";

const writes: { table: string; operation: string; payload?: unknown; filters: string[] }[] = [];
const reads: { table: string; filters: string[] }[] = [];
let references: Record<string, object[]>;
let queryError: string | null;
let insertCode: string | null;

function query(table: string) {
  const filters: string[] = [];
  let operation = "select";
  let payload: unknown;
  const result = () => ({
    data: references[table] ?? [],
    error: queryError ? { message: queryError } : operation === "insert" && insertCode ? { code: insertCode, message: "duplicate" } : null,
  });
  const recordWrite = () => {
    if (operation !== "select") writes.push({ table, operation, payload, filters: [...filters] });
    else reads.push({ table, filters: [...filters] });
  };
  return {
    select() { return this; },
    eq(column: string, value: unknown) { filters.push(`${column}=${value}`); return this; },
    or(expression: string) { filters.push(expression); return this; },
    limit() { return this; },
    order() { return this; },
    in() { return this; },
    insert(value: unknown) { operation = "insert"; payload = value; return this; },
    upsert(value: unknown) { operation = "upsert"; payload = value; return this; },
    update(value: unknown) { operation = "update"; payload = value; return this; },
    delete() { operation = "delete"; return this; },
    maybeSingle: async () => ({ ...result(), data: references[table]?.[0] ?? null }),
    then(resolve: (value: ReturnType<typeof result>) => unknown) { recordWrite(); return Promise.resolve(resolve(result())); },
  };
}

beforeEach(() => {
  vi.clearAllMocks();
  writes.length = 0;
  reads.length = 0;
  references = {};
  queryError = null;
  insertCode = null;
  mocks.session.mockResolvedValue({
    profile: { id: "actor", role: "Super Admin", user_id: "auth-actor", branch_id: null },
    permissions: { Usuarios: 2, Sucursales: 2, Inventario: 2 },
  });
  mocks.from.mockImplementation(query);
  mocks.admin.mockReturnValue({ auth: { admin: { deleteUser: mocks.authDelete } } });
  mocks.authDelete.mockResolvedValue({ error: null });
});

function stockForm() {
  const form = new FormData();
  for (const [key, value] of Object.entries({ id: "inv", variant_id: "variant", branch_id: "branch", quantity: "3", reserved: "0", min_stock: "1" })) form.set(key, value);
  return form;
}

describe("borrado de sucursales", () => {
  it.each(["sales", "inventory", "profiles", "customers", "daily_closures"])("bloquea referencias en %s sin borrar nada", async (table) => {
    references[table] = [{ id: "reference" }];
    expect(await deleteBranch("branch")).toEqual({ error: "No se puede borrar: la sucursal tiene ventas, inventario, usuarios o clientes. Desactívala en su lugar." });
    expect(writes).toEqual([]);
  });
  it("no borra si no puede comprobar las referencias", async () => {
    queryError = "No se pudo consultar";
    expect(await deleteBranch("branch")).toEqual({ error: queryError });
    expect(writes).toEqual([]);
  });
  it("borra una sucursal sin referencias", async () => {
    expect(await deleteBranch("branch")).toEqual({ ok: true });
    expect(writes).toEqual([{ table: "branches", operation: "delete", payload: undefined, filters: ["id=branch"] }]);
  });
  it("exige permiso tanto para guardar como para borrar", async () => {
    mocks.session.mockResolvedValue({ profile: {}, permissions: { Sucursales: 1 } });
    expect(await deleteBranch("branch")).toEqual({ error: "No tienes permiso para editar sucursales." });
    expect(await saveBranch(null, new FormData())).toEqual({ error: "No tienes permiso para editar sucursales." });
    expect(mocks.from).not.toHaveBeenCalled();
  });
});

describe("borrado de usuarios", () => {
  it("busca ventas por cajero o vendedor antes de eliminar el perfil o Auth", async () => {
    references.profiles = [{ id: "target", user_id: "auth-target", role: "Cajero" }];
    references.sales = [{ id: "sale" }];
    expect(await deleteUser("target")).toEqual({ error: "No se puede eliminar: tiene ventas registradas. Desactívalo en su lugar." });
    expect(writes).toEqual([]);
    expect(mocks.admin).not.toHaveBeenCalled();
    expect(reads).toContainEqual({ table: "sales", filters: ["user_id.eq.target,seller_id.eq.target"] });
  });
});

describe("matriz de permisos en servidor", () => {
  it("usa el nivel de Ventas del actor, aunque pueda gestionar Usuarios", async () => {
    mocks.session.mockResolvedValue({ profile: { role: "Administrador" }, permissions: { Usuarios: 2, Ventas: 1 } });
    expect(await setPermission("Cajero", "Ventas", 2)).toEqual({ error: "No puedes dar más acceso del que tienes en Ventas." });
    expect(mocks.from).not.toHaveBeenCalled();
  });
  it("impide cambiar el propio rol", async () => {
    mocks.session.mockResolvedValue({ profile: { role: "Administrador" }, permissions: { Usuarios: 2 } });
    expect(await setPermission("Administrador", "Usuarios", 0)).toEqual({ error: "No puedes cambiar los permisos de tu propio rol." });
    expect(writes).toEqual([]);
  });
});

describe("perfil propio", () => {
  it("ignora el id, correo y cargo enviados y sólo edita al usuario de sesión", async () => {
    mocks.session.mockResolvedValue({ profile: { id: "actor", role: "Cajero", user_id: "auth-actor" }, permissions: {} });
    const form = new FormData();
    for (const [key, value] of Object.entries({ id: "otra-persona", full_name: "Mi nombre", phone: "123", role: "Super Admin", email: "otro" })) form.set(key, value);
    expect(await updateMyProfile(null, form)).toEqual({ ok: true });
    expect(await updateAvatar("/foto.png")).toEqual({ ok: true });
    expect(writes).toEqual([
      { table: "profiles", operation: "update", payload: { full_name: "Mi nombre", phone: "123" }, filters: ["id=actor"] },
      { table: "profiles", operation: "update", payload: { avatar_url: "/foto.png" }, filters: ["id=actor"] },
    ]);
  });
});

describe("inventario en servidor", () => {
  it("inserta sin reemplazar existencias y traduce el conflicto 23505", async () => {
    references.product_variants = [{ id: "variant", sku: "SKU", product_id: "product" }];
    references.branches = [{ id: "branch", city: "Ciudad" }];
    insertCode = "23505";
    expect(await createStockEntry(null, stockForm())).toEqual({ error: "Ese producto ya tiene inventario en esta sucursal. Usa «Ajustar inventario» para cambiarlo." });
    expect(writes[0].operation).toBe("insert");
    expect(writes).toHaveLength(1);
  });
  it.each(["-1", "1.5", "NaN", "Infinity"])("rechaza %s al agregar y ajustar", async (value) => {
    const form = stockForm();
    form.set("reserved", value);
    const error = { error: "Las cantidades deben ser números enteros mayores o iguales a 0." };
    expect(await createStockEntry(null, form)).toEqual(error);
    expect(await updateStock(null, form)).toEqual(error);
    expect(writes).toEqual([]);
  });
  it("omite Stock vacío y no numérico, sin crear conflictos ni pisar existencias", async () => {
    references.branches = [{ id: "branch", city: "Ciudad", code: "SUC1" }];
    mocks.fetchRows.mockResolvedValueOnce([{ id: "variant", sku: "SKU" }]).mockResolvedValueOnce([]);
    const result = await importInventory([
      { sku: "SKU", branch: "SUC1", quantity: null },
      { sku: "SKU", branch: "SUC1", quantity: NaN },
      { sku: "SKU", branch: "SUC1", quantity: 0 },
    ]);
    expect(result).toEqual({ imported: 1, skipped: 2 });
    expect(writes[0].payload).toEqual([{ variant_id: "variant", branch_id: "branch", quantity: 0, reserved: 0, min_stock: 0 }]);
  });
  it.each([{ quantity: -1 }, { quantity: 1.5 }, { quantity: 2, reserved: NaN }, { quantity: 2, min_stock: -1 }])("rechaza cantidades inválidas al importar: %s", async (values) => {
    expect(await importInventory([{ sku: "SKU", branch: "SUC1", ...values }])).toEqual({ error: "Las cantidades deben ser números enteros mayores o iguales a 0." });
    expect(writes).toEqual([]);
  });
});

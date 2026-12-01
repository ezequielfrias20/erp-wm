import { beforeEach, describe, expect, it, vi } from "vitest";

const { from } = vi.hoisted(() => ({ from: vi.fn() }));
vi.mock("@/lib/supabase/server", () => ({ createClient: async () => ({ from }) }));
import { getManualFeatures } from "@/lib/queries/manual";

type Row = Record<string, unknown>;
let tables: Record<string, Row[]>;
let failedTable: string | null;

beforeEach(() => {
  tables = { payment_methods: [], branches: [] };
  failedTable = null;
  from.mockReset().mockImplementation((table: string) => {
    let rows = tables[table];
    return {
      select() { return this; },
      eq(key: string, value: unknown) { rows = rows.filter((row) => row[key] === value); return this; },
      limit() { return this; },
      then(resolve: (value: unknown) => unknown) {
        return Promise.resolve(resolve({ data: rows.slice(0, 1), error: table === failedTable ? { message: "Consulta fallida" } : null }));
      },
    };
  });
});

describe("funciones del negocio", () => {
  it("Cashea requiere al menos un método financiado habilitado", async () => {
    tables.payment_methods = [{ enabled: false, is_financed: true }, { enabled: true, is_financed: false }];
    expect(await getManualFeatures()).toEqual({ cashea: false, "tienda-online": false });
    tables.payment_methods.push({ enabled: true, is_financed: true });
    expect((await getManualFeatures()).cashea).toBe(true);
  });
  it("tienda online depende de cualquier sucursal con online_enabled", async () => {
    tables.branches = [{ online_enabled: false }, { online_enabled: true }];
    expect(await getManualFeatures()).toEqual({ cashea: false, "tienda-online": true });
  });
  it("reporta errores de consulta en vez de confundirlos con funciones desactivadas", async () => {
    failedTable = "branches";
    await expect(getManualFeatures()).rejects.toThrow("funciones del manual");
  });
});

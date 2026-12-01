#!/usr/bin/env node
// Ejecutar contra la demo ya levantada: DEMO_PASSWORD=… node scripts/manual/capturas.mjs
// No levanta servicios ni siembra datos. --solo id1,id2 conserva el resto del manifiesto.
import { readdir, readFile, mkdir, writeFile, rename } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const TIMEOUT = 20_000;
const VIEWPORT = { width: 1366, height: 860 };
const CSS = `nextjs-portal { display:none !important }
*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}`;
const USERS = {
  admin: "admin@demo.test", cajero: "cajero@demo.test", gerente: "gerente@demo.test",
  inventario: "inventario@demo.test", vendedor: "vendedor@demo.test",
};

/** @typedef {import("playwright").Page} Page */
/** @typedef {{ context: import("playwright").BrowserContext, page: Page, authenticated: boolean, loginError?: Error }} CaptureSession */
/** @typedef {{ id: string, user: keyof typeof USERS | "anonymous", path: string, prepare?: (page: Page) => Promise<void>, target?: string | ((page: Page) => import("playwright").Locator), mutates?: boolean, reuseAfter?: string }} CaptureScenario */

export const omitted = {
  "inventario-plantilla-excel": "Requiere Excel; no es una pantalla de la app.",
  "reportes-pdf": "Requiere renderizar un PDF; se omite a propósito.",
};

export async function discoverCaptures(directory) {
  const markers = new Map();
  async function visit(root) {
    const entries = await readdir(root, { withFileTypes: true });
    for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      const file = path.join(root, entry.name);
      if (entry.isDirectory()) await visit(file);
      else if (entry.name.endsWith(".md") && entry.name !== "README.md") {
        const source = await readFile(file, "utf8");
        for (const match of source.matchAll(/<!--\s*captura:\s*([\w-]+)\s*\|\s*([\s\S]*?)-->/g)) {
          if (markers.has(match[1])) throw new Error(`Captura duplicada: ${match[1]} (${file})`);
          markers.set(match[1], match[2].trim());
        }
      }
    }
  }
  await visit(directory);
  return markers;
}

export function parseArgs(args) {
  if (!args.length) return undefined;
  if (args.length !== 2 || args[0] !== "--solo" || !/^[\w-]+(?:,[\w-]+)*$/.test(args[1])) {
    throw new Error("Uso: node scripts/manual/capturas.mjs [--solo id1,id2]");
  }
  return [...new Set(args[1].split(","))];
}

export function mergeManifest(existing, generated, partial) {
  return Object.fromEntries(Object.entries({ ...(partial ? existing : {}), ...generated })
    .sort(([a], [b]) => a.localeCompare(b)));
}

export async function withDeadline(task, milliseconds = TIMEOUT, cancel = () => {}) {
  let timer;
  try {
    return await Promise.race([
      Promise.resolve().then(task),
      new Promise((_, reject) => {
        timer = setTimeout(() => {
          cancel();
          reject(new Error(`Se agotó el plazo de ${milliseconds / 1000} s del escenario.`));
        }, milliseconds);
      }),
    ]);
  } finally { clearTimeout(timer); }
}

export function jpegDimensions(buffer) {
  if (buffer[0] === 0xff && buffer[1] === 0xd8) {
    let offset = 2;
    while (offset + 8 < buffer.length && buffer[offset] === 0xff) {
      const marker = buffer[offset + 1];
      if ([0xc0, 0xc1, 0xc2].includes(marker)) {
        return { width: buffer.readUInt16BE(offset + 7), height: buffer.readUInt16BE(offset + 5) };
      }
      offset += 2 + buffer.readUInt16BE(offset + 2);
    }
  }
  throw new Error("La captura no contiene dimensiones JPEG válidas.");
}

function businessDate(daysAgo = 0) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Caracas", year: "numeric", month: "2-digit", day: "2-digit" })
    .format(new Date(Date.now() - daysAgo * 86_400_000));
}
const reportsPath = `/reportes?from=${businessDate(60)}&to=${businessDate()}`;
/** @param {Page} page */
const dialog = (page) => page.getByRole("dialog");
/** @returns {(page: Page) => Promise<void>} */
const click = (name) => async (page) => { await page.getByRole("button", { name, exact: true }).click(); };
/** @param {Page} page */
const card = (page, title) => page.getByText(title, { exact: true }).locator("..");

/** @param {Page} page */
async function openProduct(page, name = null) {
  // Batas siempre tiene color y talla: sirve también para el generador de variantes.
  await page.getByRole("row").filter({ hasText: name ?? "Batas" }).first().getByRole("link").first().click();
  await page.waitForURL(/\/productos\/[^/?]+$/);
  await page.locator("#galeria-producto").waitFor();
}
/** @param {Page} page */
async function selectVip(page) {
  await page.getByPlaceholder("Buscar por nombre, cédula o teléfono…").fill("V-12345601");
  await page.getByRole("button").filter({ hasText: "María Fernanda Rojas" }).click();
  await page.getByRole("heading", { name: "María Fernanda Rojas", exact: true }).waitFor();
}
/** @param {Page} page */
function customerCard(page) {
  return page.locator("div")
    .filter({ has: page.getByRole("heading", { name: "María Fernanda Rojas", exact: true }) })
    .filter({ has: page.getByText("Total gastado", { exact: true }) }).last();
}
/** @param {Page} page */
async function openOrder(page, name) {
  await page.getByRole("link", { name: /^Ver pedido / }).filter({ hasText: name }).click();
  await page.waitForURL(/\/pedidos-online\/[^/?]+$/);
  await page.getByRole("heading", { name: /^Pedido W-/ }).waitFor();
}
/** @param {Page} page */
async function convertOrder(page) {
  await openOrder(page, "Martín Aguilar");
  await page.getByRole("region", { name: "Sucursal Tienda Centro", exact: true })
    .getByRole("button", { name: "Convertir en venta", exact: true }).click();
  await page.waitForURL(/\/ventas\?pedido=/);
  await page.getByText(/^Convirtiendo pedido /).waitFor();
}
/** @param {Page} page */
async function addProducts(page) {
  const search = page.getByPlaceholder("Buscar por nombre, talla, color, modelo o SKU…");
  for (const sku of ["CON-STR-CE-M", "BAT-CLA-BL-M"]) {
    await search.fill(sku);
    // Las tarjetas tienen title con nombre/color/talla; el SKU sólo está en el filtro.
    await page.getByRole("button").filter({ hasText: /\d+ disp\./ }).first().click();
  }
  await search.fill("");
  await page.getByText("2 líneas · 2 unidades", { exact: true }).waitFor();
}
/** @param {Page} page */
async function chooseCustomer(page) {
  // Hay otro botón «Selecciona un cliente» para cobrar: se elige el que dice Cambiar.
  await page.getByRole("button").filter({ hasText: "Selecciona un cliente" }).filter({ hasText: "Cambiar" }).click();
  await dialog(page).getByLabel("Documento / Cédula").fill("V-12345601");
  await dialog(page).getByRole("button", { name: "Buscar", exact: true }).click();
  await dialog(page).getByRole("button", { name: "Usar este cliente", exact: true }).click();
  await dialog(page).waitFor({ state: "hidden" });
}
/** @param {Page} page */
async function chooseSeller(page) {
  // Es el único combobox del ticket; los filtros del catálogo son <select> nativos.
  await page.locator("aside").getByRole("combobox").click();
  await page.getByRole("option", { name: "Víctor Vendedor", exact: true }).click();
}
/** @param {Page} page */
async function readyTicket(page) {
  await addProducts(page);
  await chooseCustomer(page);
  await chooseSeller(page);
}
/** @param {Page} page */
async function mixedPayment(page) {
  await readyTicket(page);
  await click("Mixto")(page);
  await dialog(page).getByRole("combobox").first().click();
  await page.getByRole("option", { name: "Efectivo USD (USD)", exact: true }).click();
  await dialog(page).getByPlaceholder("Monto $").fill("10.00");
  await dialog(page).getByRole("button", { name: "Agregar método", exact: true }).click();
  await dialog(page).getByRole("combobox").nth(1).click();
  await page.getByRole("option", { name: "Zelle (USD)", exact: true }).click();
  await dialog(page).getByPlaceholder("Monto $").nth(1).fill("5.00");
  await dialog(page).getByPlaceholder("N° referencia").fill("DEMO-123456");
}
/** @param {Page} page */
async function completedSale(page) {
  await readyTicket(page);
  await page.getByRole("button", { name: /^Efectivo USD/ }).click();
  await page.getByRole("button", { name: /^Cobrar / }).click();
  await page.getByRole("dialog", { name: "Venta completada", exact: true }).waitFor();
}
/** @type {(section: string, heading: string) => (page: Page) => Promise<void>} */
const configuration = (section, heading) => async (page) => {
  await click(section)(page);
  await page.getByText(heading, { exact: true }).waitFor();
};

/** Un escenario por marcador. Los que escriben datos siempre van al final.
 * @type {CaptureScenario[]}
 */
export const scenarios = [
  { id: "login", user: "anonymous", path: "/login" },
  { id: "activar-cuenta", user: "anonymous", path: `/invite?email=x@demo.test&token=${"A".repeat(43)}` },
  { id: "pantalla-general", user: "admin", path: "/dashboard" },
  { id: "cambiar-sucursal", user: "admin", path: "/dashboard", prepare: click("Todas las sucursales"), target: (page) => page.getByRole("menu") },

  { id: "pos-catalogo", user: "cajero", path: "/ventas" },
  { id: "pos-ticket-con-productos", user: "cajero", path: "/ventas", prepare: addProducts,
    target: (page) => page.locator("section").filter({ hasText: "Productos en carrito" }) },
  { id: "pos-metodo-pago", user: "cajero", path: "/ventas", prepare: async (page) => {
    await readyTicket(page);
    await page.getByRole("button", { name: /^Pago Móvil/ }).click();
    await page.getByPlaceholder("N° de referencia (Pago Móvil)").fill("12345678");
  }, target: (page) => page.getByRole("button", { name: "Mixto", exact: true }).locator("../..") },
  { id: "pos-cliente-dialogo", user: "cajero", path: "/ventas", prepare: async (page) => {
    await page.getByRole("button").filter({ hasText: "Selecciona un cliente" }).filter({ hasText: "Cambiar" }).click();
  }, target: dialog },
  { id: "pos-cliente-nuevo", user: "cajero", path: "/ventas", prepare: async (page) => {
    await page.getByRole("button").filter({ hasText: "Selecciona un cliente" }).filter({ hasText: "Cambiar" }).click();
    await dialog(page).getByLabel("Documento / Cédula").fill("V-99999999");
    await dialog(page).getByRole("button", { name: "Buscar", exact: true }).click();
    await dialog(page).getByPlaceholder("Nombre completo *").waitFor();
  }, target: dialog },
  { id: "pos-mixto", user: "cajero", path: "/ventas", prepare: mixedPayment, target: dialog },
  { id: "pos-monto-no-coincide", user: "cajero", path: "/ventas", prepare: async (page) => {
    await mixedPayment(page);
    // Confirmar sólo carga los pagos al ticket. No se pulsa «Continuar y crear orden».
    await dialog(page).getByRole("button", { name: "Confirmar pago", exact: true }).click();
    await page.getByRole("button", { name: /^Cobrar / }).click();
    await page.getByRole("dialog", { name: "El monto cobrado no coincide", exact: true }).waitFor();
  }, target: dialog },
  { id: "pos-cashea", user: "cajero", path: "/ventas", prepare: async (page) => {
    await readyTicket(page);
    await click("Cashea")(page);
    await dialog(page).getByPlaceholder("Referencia de la orden Cashea").fill("DEMO-CASHEA-001");
    await dialog(page).getByPlaceholder("0.00", { exact: true }).fill("10.00");
    await dialog(page).getByRole("combobox").click();
    await page.getByRole("option", { name: "Efectivo USD (USD)", exact: true }).click();
    await dialog(page).getByPlaceholder("Monto $").fill("10.00");
  }, target: dialog },

  { id: "cierre-vista-previa", user: "cajero", path: "/cierres", prepare: async (page) => {
    await page.getByRole("columnheader", { name: "Modalidad", exact: true }).waitFor();
  } },
  { id: "cierre-ticket", user: "cajero", path: "/cierres", prepare: async (page) => {
    // Usa el cierre de ayer ya guardado; no guarda el de hoy.
    await page.getByRole("complementary").filter({ hasText: "Cierres guardados" }).getByRole("link").first().click();
    await page.getByRole("heading", { name: "Ticket de cierre", exact: true }).waitFor();
  }, target: (page) => page.getByRole("heading", { name: "Ticket de cierre", exact: true }).locator("../..") },

  { id: "pedidos-lista", user: "admin", path: "/pedidos-online" },
  { id: "pedido-detalle", user: "admin", path: "/pedidos-online", prepare: (page) => openOrder(page, "Laura Fuentes") },
  { id: "pedido-aceptar", user: "admin", path: "/pedidos-online", prepare: async (page) => {
    await openOrder(page, "Laura Fuentes");
    await click("Aceptar")(page);
  }, target: dialog },
  { id: "pedido-convertir", user: "admin", path: "/pedidos-online", prepare: (page) => openOrder(page, "Martín Aguilar"),
    target: (page) => page.getByRole("region", { name: "Sucursal Tienda Centro", exact: true }) },

  { id: "clientes-pantalla", user: "admin", path: "/clientes", prepare: selectVip },
  { id: "clientes-ficha", user: "admin", path: "/clientes", prepare: selectVip, target: customerCard },
  { id: "clientes-nuevo", user: "admin", path: "/clientes", prepare: click("Nuevo cliente"), target: dialog },
  { id: "clientes-editar", user: "admin", path: "/clientes", prepare: async (page) => {
    await selectVip(page);
    await click("Editar")(page);
  }, target: dialog },

  { id: "productos-lista", user: "admin", path: "/productos" },
  { id: "productos-catalogo", user: "admin", path: "/productos/catalogo" },
  { id: "productos-nuevo", user: "admin", path: "/productos", prepare: click("Nuevo producto"), target: dialog },
  { id: "productos-ficha", user: "admin", path: "/productos", prepare: openProduct },
  { id: "productos-fotos", user: "admin", path: "/productos", prepare: openProduct, target: "#galeria-producto" },
  { id: "productos-variante-nueva", user: "admin", path: "/productos", prepare: async (page) => {
    await openProduct(page);
    await page.locator("#variantes").getByRole("button", { name: "Agregar", exact: true }).click();
  }, target: dialog },
  { id: "productos-generar-combinaciones", user: "admin", path: "/productos", prepare: async (page) => {
    await openProduct(page);
    const existingColors = await page.locator("#variantes").getByRole("region").evaluateAll((regions) => regions.map((region) => region.getAttribute("aria-label")));
    await click("Generar combinaciones")(page);
    const colors = dialog(page).getByRole("group", { name: "Colores", exact: true }).getByRole("checkbox");
    // Escoge un color aún sin variantes para que la lista realmente incluya combinaciones nuevas.
    for (const checkbox of await colors.all()) {
      const name = await checkbox.evaluate((element) => element.closest("label")?.textContent?.trim());
      if (name && !existingColors.includes(name)) { await checkbox.check(); break; }
    }
    await dialog(page).getByRole("checkbox", { name: "M", exact: true }).check();
    await dialog(page).getByRole("checkbox", { name: "L", exact: true }).check();
    await dialog(page).getByText(/^[1-9]\d* combinaciones por crear$/).waitFor();
  }, target: dialog },
  { id: "productos-listo-tienda", user: "admin", path: "/productos", prepare: async (page) => {
    // La demo deja este producto sin descripción para mostrar el indicador «Incompleto».
    await openProduct(page, "Estetoscopio pediátrico");
    await page.getByRole("button", { name: /^(Incompleto\.|Listo para tienda[.;])/ }).click();
  }, target: (page) => page.getByRole("dialog") },

  { id: "inventario-lista", user: "admin", path: "/inventario" },
  { id: "inventario-fila-stock", user: "admin", path: "/inventario", prepare: async (page) => {
    // Asegura que la página incluya las variantes con apartado, sin suponer qué SKU pidió Laura.
    await page.getByRole("combobox", { name: /por página/i }).selectOption("50");
  }, target: (page) => page.getByRole("row").filter({
    has: page.getByRole("cell").nth(6).filter({ hasText: /^[1-9]\d*$/ }),
  }).first() },
  { id: "inventario-agregar", user: "admin", path: "/inventario", prepare: async (page) => {
    await click("Agregar inventario")(page);
    await dialog(page).getByLabel("Producto o SKU").fill("EST-DOB-NE");
    await dialog(page).getByRole("button").filter({ hasText: "EST-DOB-NE" }).click();
    const branchSelect = dialog(page).getByLabel("Sucursal", { exact: true });
    const branchValue = await branchSelect.getByRole("option", { name: /S01/ }).getAttribute("value");
    if (!branchValue) throw new Error("No se encontró la sucursal S01 para agregar inventario.");
    await branchSelect.selectOption(branchValue);
    await dialog(page).getByLabel("Stock inicial", { exact: true }).fill("12");
  }, target: dialog },
  { id: "inventario-ajustar", user: "admin", path: "/inventario", prepare: async (page) => {
    await page.getByRole("button", { name: /^Editar inventario de / }).first().click();
  }, target: dialog },
  { id: "inventario-importar", user: "admin", path: "/inventario", prepare: click("Importar"), target: dialog },

  { id: "cashea-resumen", user: "admin", path: "/cashea" },
  { id: "cashea-conciliar", user: "admin", path: "/cashea", prepare: async (page) => {
    await page.getByRole("button", { name: "Marcar cobrada", exact: true }).first().click();
    // Deja el depósito un 5% por debajo del financiado para mostrar la comisión.
    const input = dialog(page).getByRole("spinbutton");
    const financed = Number(await input.inputValue());
    await input.fill((financed * 0.95).toFixed(2));
  }, target: dialog },
  { id: "reportes-resumen", user: "admin", path: reportsPath },
  { id: "reportes-metodos", user: "admin", path: reportsPath,
    target: (page) => page.getByText("Facturado por método de pago", { exact: true }).locator("../..") },
  { id: "reportes-factura", user: "admin", path: reportsPath, prepare: async (page) => {
    await page.getByRole("button", { name: /^FAC-/ }).first().click();
    await page.getByRole("button", { name: "Imprimir factura", exact: true }).waitFor();
  }, target: (page) => page.getByRole("button", { name: "Imprimir factura", exact: true }).locator("../../..") },

  { id: "usuarios-lista", user: "admin", path: "/usuarios" },
  { id: "usuarios-detalle", user: "admin", path: "/usuarios", prepare: async (page) => {
    await page.getByText("Víctor Vendedor", { exact: true }).click();
  }, target: dialog },
  { id: "usuarios-crear-perfil", user: "admin", path: "/usuarios", prepare: click("Nuevo perfil"), target: dialog },
  { id: "usuarios-matriz", user: "admin", path: "/usuarios",
    target: (page) => page.getByText("Matriz de permisos", { exact: true }).locator("../../..") },
  { id: "sucursales-pantalla", user: "admin", path: "/sucursales" },
  { id: "sucursales-formulario", user: "admin", path: "/sucursales", prepare: click("Nueva sucursal"), target: dialog },

  { id: "config-empresa", user: "admin", path: "/configuracion", prepare: configuration("Empresa", "Información de la empresa"),
    target: (page) => card(page, "Información de la empresa") },
  { id: "config-marca", user: "admin", path: "/configuracion", prepare: configuration("Marca", "Logotipo y marca"),
    target: (page) => card(page, "Logotipo y marca") },
  { id: "config-metodos-pago", user: "admin", path: "/configuracion", prepare: configuration("Ventas", "Métodos de pago"),
    target: (page) => card(page, "Métodos de pago") },
  { id: "config-catalogo", user: "admin", path: "/configuracion", prepare: configuration("Catálogo", "Nuevo departamento") },
  { id: "config-tienda-online", user: "admin", path: "/configuracion", prepare: configuration("Tienda online", "Apartados y mensajes") },
  { id: "config-auditoria", user: "admin", path: "/configuracion", prepare: configuration("Auditoría", "Registro de auditoría"),
    target: (page) => card(page, "Registro de auditoría") },

  // Mutaciones: no afectan a las capturas anteriores. No se aceptan/rechazan pedidos,
  // no se concilia Cashea, no se envían invitaciones ni se guarda ningún cierre nuevo.
  { id: "productos-importar", user: "admin", path: "/productos", mutates: true, prepare: async (page) => {
    const { default: ExcelJS } = await import("exceljs");
    const workbook = new ExcelJS.Workbook();
    workbook.addWorksheet("Productos").addRow(["Nombre"]);
    const variants = workbook.addWorksheet("Variantes");
    variants.addRow(["Producto", "Talla", "Color", "Precio (USD)"]);
    // Una referencia inexistente produce un resumen real de avisos sin crear productos.
    // El importador sí anota la operación en la auditoría, por eso va al final.
    variants.addRow(["DEMO: producto inexistente para mostrar aviso", "M", "Blanco", 25]);
    await click("Importar")(page);
    await dialog(page).locator('input[type="file"]').setInputFiles({
      name: "ejemplo-productos.xlsx", mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      buffer: Buffer.from(await workbook.xlsx.writeBuffer()),
    });
    await dialog(page).getByRole("button", { name: "Importar", exact: true }).click();
    await dialog(page).getByText(/Productos: 0 nuevos/).waitFor();
  }, target: dialog },
  { id: "pos-borradores", user: "cajero", path: "/ventas", mutates: true, prepare: async (page) => {
    await readyTicket(page);
    await click("Guardar borrador")(page);
    await page.getByText("Borrador guardado", { exact: true }).waitFor();
    await page.getByRole("button", { name: /^Borradores/ }).click();
  }, target: dialog },
  { id: "pos-venta-completada", user: "cajero", path: "/ventas", mutates: true, prepare: completedSale, target: dialog },
  { id: "pos-factura", user: "cajero", path: "/ventas", mutates: true, reuseAfter: "pos-venta-completada", prepare: async (page) => {
    if (!await page.getByRole("dialog", { name: "Venta completada", exact: true }).isVisible()) await completedSale(page);
    await dialog(page).getByRole("button", { name: "Imprimir factura", exact: true }).click();
    await page.getByRole("dialog", { name: /^Venta registrada/ }).waitFor();
  }, target: dialog },
  { id: "pos-modo-pedido", user: "cajero", path: "/pedidos-online", mutates: true, prepare: convertOrder },
  { id: "pos-pedido-convertido", user: "cajero", path: "/pedidos-online", mutates: true, reuseAfter: "pos-modo-pedido", prepare: async (page) => {
    if (!await page.getByText(/^Convirtiendo pedido /).isVisible()) await convertOrder(page);
    const createCustomer = page.getByRole("button", { name: "Crear cliente del pedido", exact: true });
    if (await createCustomer.isVisible()) {
      await createCustomer.click();
      await page.getByText("Cliente del pedido registrado y seleccionado", { exact: true }).waitFor();
    }
    await chooseSeller(page);
    await page.getByRole("button", { name: /^Efectivo USD/ }).click();
    await page.getByRole("button", { name: /^Cobrar / }).click();
    await page.getByRole("dialog", { name: "Venta completada", exact: true }).waitFor();
    await dialog(page).getByRole("button", { name: "Cerrar", exact: true }).click();
    await page.getByText(/^Pedido W-.*: venta .* registrada$/).waitFor();
  }, target: (page) => page.getByText(/^Pedido W-.*: venta .* registrada$/)
    .locator("xpath=ancestor::div[contains(@class, 'rounded-xl')][1]") },
];

/** @param {Page} page */
async function ready(page) {
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await page.addStyleTag({ content: CSS });
}

/** @param {Page} page
 * @param {CaptureScenario["target"]} target
 * @param {string} destination
 */
async function takeScreenshot(page, target, destination) {
  // Los avisos emergentes se ocultan sólo al fotografiar: los escenarios pueden esperarlos.
  const hideToasts = await page.addStyleTag({ content: "[data-sonner-toaster] { display:none !important }" });
  let clip;
  if (target) {
    const locator = typeof target === "string" ? page.locator(target) : target(page);
    await locator.waitFor({ state: "visible" });
    await locator.scrollIntoViewIfNeeded();
    const box = await locator.boundingBox();
    if (!box || box.width <= 0 || box.height <= 0) throw new Error("El recorte no tiene tamaño visible.");
    const document = await page.evaluate(() => ({
      x: window.scrollX, y: window.scrollY,
      width: Math.max(document.documentElement.scrollWidth, window.innerWidth),
      height: Math.max(document.documentElement.scrollHeight, window.innerHeight),
    }));
    const x = Math.max(0, Math.floor(box.x + document.x - 8));
    const y = Math.max(0, Math.floor(box.y + document.y - 8));
    clip = { x, y, width: Math.min(document.width - x, Math.ceil(box.width + 16)), height: Math.min(document.height - y, Math.ceil(box.height + 16)) };
  }
  const bytes = await page.screenshot({ type: "jpeg", quality: 80, animations: "disabled", ...(clip ? { clip, fullPage: true } : {}) });
  // Se quita: un escenario que reutiliza esta página puede necesitar esperar un aviso.
  await hideToasts.evaluate((element) => element.remove());
  await writeFile(destination, bytes);
  return jpegDimensions(bytes);
}

async function readManifest(file) {
  try { return JSON.parse(await readFile(file, "utf8")); }
  catch (error) { if (error.code === "ENOENT") return {}; throw error; }
}

export async function main(args = process.argv.slice(2), env = process.env) {
  const only = parseArgs(args);
  if (!env.DEMO_PASSWORD) throw new Error("DEMO_PASSWORD es obligatoria.");
  const baseURL = env.BASE_URL || "http://localhost:3150";
  const markers = await discoverCaptures(path.join(ROOT, "docs/manual"));
  const requested = new Set(only ?? markers.keys());
  const selected = scenarios.filter((scenario) => requested.has(scenario.id) && markers.has(scenario.id));
  const skipped = [...requested].filter((id) => markers.has(id) && !scenarios.some((scenario) => scenario.id === id)).sort();
  const failures = [...requested].filter((id) => !markers.has(id)).map((id) => ({ id, error: "No existe este marcador en el manual." }));
  const output = path.join(ROOT, "public/manual/capturas");
  const manifestFile = path.join(ROOT, "docs/manual/capturas.json");
  const existing = only ? await readManifest(manifestFile) : {};
  const generated = {};
  await mkdir(output, { recursive: true });
  /** @type {import("playwright").Browser | undefined} */
  let browser;
  /** @type {Map<string, CaptureSession>} */
  const sessions = new Map();
  let previous;

  async function sessionFor(user) {
    let session = sessions.get(user);
    if (!session) {
      const context = await browser.newContext({ baseURL, viewport: VIEWPORT, deviceScaleFactor: 1,
        locale: "es-VE", timezoneId: "America/Caracas", colorScheme: "light", reducedMotion: "reduce" });
      await context.addInitScript(() => { localStorage.setItem("theme", "light"); });
      session = { context, page: await context.newPage(), authenticated: user === "anonymous" };
      sessions.set(user, session);
    }
    if (session.loginError) throw session.loginError;
    if (session.page.isClosed()) session.page = await session.context.newPage();
    session.page.setDefaultTimeout(TIMEOUT);
    session.page.setDefaultNavigationTimeout(TIMEOUT);
    return session;
  }

  try {
    if (selected.length) browser = await chromium.launch();
    for (const scenario of selected) {
      /** @type {CaptureSession | undefined} */
      let session;
      try {
        generated[scenario.id] = await withDeadline(async () => {
          session = await sessionFor(scenario.user);
          const page = session.page;
          if (!session.authenticated) {
            try {
              await page.goto("/login");
              await ready(page);
              await page.locator("#email").fill(USERS[scenario.user]);
              await page.locator("#password").fill(env.DEMO_PASSWORD);
              await page.locator('button[type="submit"]').click();
              await page.waitForURL(/\/dashboard(?:[/?#]|$)/);
              session.authenticated = true;
            } catch (error) { session.loginError = error; throw error; }
          }
          if (!scenario.reuseAfter || previous !== scenario.reuseAfter) await page.goto(scenario.path);
          await ready(page);
          if (scenario.prepare) await scenario.prepare(page);
          await ready(page);
          const file = `/manual/capturas/${scenario.id}.jpg`;
          const size = await takeScreenshot(page, scenario.target, path.join(output, `${scenario.id}.jpg`));
          return { file, ...size };
        }, TIMEOUT, () => { if (session) void session.page.close().catch(() => {}); });
        previous = scenario.id;
        console.log(`✓ ${scenario.id}`);
      } catch (error) {
        previous = undefined;
        failures.push({ id: scenario.id, error: error.message });
        console.error(`✗ ${scenario.id}: ${error.message}`);
        // Interrumpe acciones pendientes antes de pasar al siguiente escenario.
        if (session && !session.page.isClosed()) await session.page.close().catch(() => {});
      }
    }
  } catch (error) {
    for (const scenario of selected) {
      if (!generated[scenario.id] && !failures.some((failure) => failure.id === scenario.id)) failures.push({ id: scenario.id, error: error.message });
    }
  } finally {
    if (browser) await browser.close();
  }

  const manifest = mergeManifest(existing, generated, Boolean(only));
  // Publica el JSON completo de una vez; no deja un archivo a medio escribir.
  await writeFile(`${manifestFile}.tmp`, `${JSON.stringify(manifest, null, 2)}\n`);
  await rename(`${manifestFile}.tmp`, manifestFile);
  console.log(`\nCapturas generadas: ${Object.keys(generated).length}/${selected.length}.`);
  console.log(`Fallidas (${failures.length}):${failures.length ? "" : " ninguna"}`);
  for (const { id, error } of failures) console.log(`  ${id}: ${error}`);
  console.log(`Sin escenario / omitidas (${skipped.length}):${skipped.length ? "" : " ninguna"}`);
  for (const id of skipped) console.log(`  ${id}: ${omitted[id] ?? "No hay escenario definido."}`);
  return failures.length ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().then((code) => { process.exitCode = code; }).catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

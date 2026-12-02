#!/usr/bin/env node
/** Fotos ficticias para pruebas. Recibe URL y secreto por el entorno; nunca lee .env.local. */
import sharp from 'sharp';
import { createHash } from 'node:crypto';
import { setTimeout as esperar } from 'node:timers/promises';

const REF = 'hgsfxeuvsufithhrqpak';
const BUCKET = 'wm-public';
const CONCURRENCIA = 6;
const PAGINA = 100;
const base = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').replace(/\/$/, '');
const secreto = process.env.SUPABASE_SECRET_KEY;
if (base !== `https://${REF}.supabase.co` || !secreto) {
  console.error('Faltan las variables del cliente pruebas o la URL no corresponde al proyecto permitido.');
  process.exit(1);
}
if (process.argv.slice(2).some((arg) => arg !== '--limpiar') || process.argv.length > 3) {
  console.error('Uso: node scripts/pruebas/fotos.mjs [--limpiar]');
  process.exit(1);
}

// Los errores no reproducen cuerpos de respuesta, cabeceras ni variables secretas.
async function peticion(ruta, opciones = {}) {
  for (let intento = 0; intento <= 3; intento += 1) {
    let fallo;
    try {
      const respuesta = await fetch(`${base}${ruta}`, {
        ...opciones,
        headers: { apikey: secreto, Authorization: `Bearer ${secreto}`, ...opciones.headers },
        signal: AbortSignal.timeout(60_000),
      });
      if (respuesta.ok) {
        const cuerpo = await respuesta.text();
        return cuerpo ? JSON.parse(cuerpo) : null;
      }
      const reintentable = [408, 409, 425, 429].includes(respuesta.status) || respuesta.status >= 500;
      fallo = new Error(`La API devolvió HTTP ${respuesta.status}.`);
      if (!reintentable) {
        fallo.definitivo = true;
        throw fallo;
      }
      await respuesta.body?.cancel();
    } catch (error) {
      if (error.definitivo) throw error;
      fallo = new Error('No se pudo completar una petición a Supabase (red o plazo agotado).');
    }
    if (intento === 3) throw fallo;
    await esperar(1000 * (2 ** intento));
  }
}

const cabecerasWm = { 'Accept-Profile': 'wm', 'Content-Profile': 'wm' };
async function todas(tabla, select, orden = 'id', filtro = {}) {
  const filas = [];
  for (let offset = 0; ; offset += PAGINA) {
    const parametros = new URLSearchParams({ select, order: `${orden}.asc`, limit: String(PAGINA), offset: String(offset), ...filtro });
    const pagina = await peticion(`/rest/v1/${tabla}?${parametros}`, { headers: cabecerasWm });
    if (!Array.isArray(pagina)) throw new Error('PostgREST no devolvió una lista.');
    filas.push(...pagina);
    if (pagina.length < PAGINA) return filas;
  }
}

async function borrarObjetos(rutas) {
  for (let inicio = 0; inicio < rutas.length; inicio += 100) {
    await peticion(`/storage/v1/object/${BUCKET}`, {
      method: 'DELETE', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prefixes: rutas.slice(inicio, inicio + 100) }),
    });
  }
}

async function limpiar() {
  const rutas = [];
  async function recorrer(prefijo) {
    for (let offset = 0; ; offset += PAGINA) {
      const pagina = await peticion(`/storage/v1/object/list/${BUCKET}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prefix: prefijo, limit: PAGINA, offset, sortBy: { column: 'name', order: 'asc' } }),
      });
      if (!Array.isArray(pagina)) throw new Error('Storage no devolvió una lista.');
      for (const objeto of pagina) {
        if (typeof objeto.name !== 'string' || /[\/\\]/.test(objeto.name) || ['.', '..'].includes(objeto.name)) {
          throw new Error('Storage devolvió una ruta de objeto inesperada.');
        }
        const ruta = `${prefijo}/${objeto.name}`;
        if (objeto.id == null && objeto.metadata == null) await recorrer(ruta);
        else rutas.push(ruta);
      }
      if (pagina.length < PAGINA) return;
    }
  }
  // Se termina de listar antes de borrar: el offset no salta archivos al reducir la lista.
  await recorrer('product-images');
  await borrarObjetos(rutas);
  console.log(`Storage: ${rutas.length} objetos de product-images/ eliminados. Las filas se borran con reset.sql.`);
}

const xml = (valor) => String(valor ?? '').replace(/[&<>"']/g, (letra) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[letra]);
const normalizar = (valor) => String(valor ?? '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
function numero(valor) { return createHash('sha256').update(valor).digest().readUInt32BE(0); }
function uuid(valor) {
  const hex = createHash('sha256').update(`pruebas-fotos:${valor}`).digest('hex');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-5${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}
function textoPartido(valor, ancho = 34) {
  const lineas = [];
  let linea = '';
  for (const palabra of String(valor).split(/\s+/)) {
    if (linea && `${linea} ${palabra}`.length > ancho) { lineas.push(linea); linea = palabra; }
    else linea = `${linea} ${palabra}`.trim();
  }
  if (linea) lineas.push(linea);
  return lineas;
}
function luminancia(hex) {
  const rgb = hex.slice(1).match(/.{2}/g).map((parte) => parseInt(parte, 16) / 255)
    .map((valor) => valor <= 0.04045 ? valor / 12.92 : ((valor + 0.055) / 1.055) ** 2.4);
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

// Siluetas SVG originales y simples; no se descargan imágenes ni fuentes externas.
function silueta(categoria) {
  const texto = normalizar(categoria);
  if (/estetoscopio/.test(texto)) return '<path d="M320 260v150c0 165 260 165 260 0V260M320 285h-45m305 0h45M450 535v80c0 140 210 140 210 0v-70" fill="none"/><circle cx="660" cy="510" r="47"/>';
  if (/botella|termo/.test(texto)) return '<path d="M375 250h150v80l45 60v300q0 45-45 45H375q-45 0-45-45V390l45-60z"/><path d="M370 245h160m-180 170h200m-200 230h200" fill="none"/>';
  if (/bolso/.test(texto)) return '<path d="M260 420h380l35 285q4 35-30 35H255q-34 0-30-35z"/><path d="M355 420v-65a95 95 0 0 1 190 0v65m-175 110h160v135H370z" fill="none"/>';
  if (/zueco|zapato/.test(texto)) return '<path d="M245 475q105 20 165-65l65 95q65 45 150 55 95 10 100 85v65H215q-35-100 30-235z"/><path d="M235 655h470M460 535l-70 35m100-15-65 35" fill="none"/>';
  if (/gorro/.test(texto)) return '<path d="M250 510q-15-235 200-235t200 235l-35 95H285z"/><path d="M285 555h330m-15 45 85 105m-82-80 95 45" fill="none"/>';
  if (/esterilla/.test(texto)) return '<path d="m300 325 325 65-105 360-325-65z"/><ellipse cx="465" cy="355" rx="165" ry="65"/><path d="m290 485 270 55m-295 45 270 55" fill="none"/>';
  if (/organizador|carnet/.test(texto)) return '<path d="M350 270q100 180 200 0M370 460h160v240H370z" fill="none"/><path d="M320 465h260v280H320z"/><path d="M370 535h160m-160 65h160m-160 65h110" fill="none"/>';
  if (/media/.test(texto)) return '<path d="M335 280h165v300q55 65 130 90l-40 80q-160-5-255-150z"/><path d="M335 340h165m-165 45h165m0 195-100 45" fill="none"/>';
  if (/pantalon|legging|short/.test(texto)) return '<path d="M305 270h290l35 475H485l-35-300-35 300H270z"/><path d="M310 330h280m-140 0v115m-130-95-15 110m275-110 15 110" fill="none"/>';
  return '<path d="m320 280 90-35q40 60 80 0l90 35 125 155-100 75-45-65v300H340V445l-45 65-100-75z"/><path d="M410 245q0 95 80 0M380 480h100v100H380m80-200v340" fill="none"/>';
}

function svgProducto(producto, marca, categoria, color, toma) {
  const hex = /^#[0-9a-f]{6}$/i.test(color?.hex ?? '') ? color.hex : '#e8edf0';
  const tinta = luminancia(hex) > 0.179 ? '#17242b' : '#ffffff';
  const nombre = textoPartido(producto.name);
  const titulo = nombre.map((linea, i) => `<tspan x="70" dy="${i ? 44 : 0}">${xml(linea)}</tspan>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1125" viewBox="0 0 900 1125">
    <defs><linearGradient id="fondo" x2="1" y2="1"><stop stop-color="${hex}"/><stop offset="1" stop-color="${hex}"/></linearGradient><radialGradient id="luz"><stop stop-color="#fff" stop-opacity=".32"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
    <rect width="900" height="1125" fill="url(#fondo)"/><rect width="900" height="1125" fill="url(#luz)"/>
    <circle cx="740" cy="170" r="255" fill="${tinta}" opacity=".035"/>
    <g transform="translate(${toma ? 28 : 0} ${toma ? 35 : 0}) rotate(${toma ? -5 : 0} 450 520)" fill="${tinta}" fill-opacity=".12" stroke="${tinta}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round">${silueta(categoria)}</g>
    <g fill="${tinta}" font-family="sans-serif"><text x="70" y="95" font-size="25" letter-spacing="3">CATÁLOGO DE PRUEBA</text>
      <text x="70" y="${nombre.length > 2 ? 865 : 900}" font-size="35" font-weight="700">${titulo}</text>
      <text x="70" y="1040" font-size="25">${xml(marca)} · ${xml(color?.name ?? 'General')}</text>
      <text x="830" y="1080" text-anchor="end" font-size="18" opacity=".65">${toma + 1} / DATOS FICTICIOS</text></g></svg>`;
}

async function generar() {
  const [productos, variantes, colores, marcas, categorias, fotos] = await Promise.all([
    todas('products', 'id,name,brand_id,category_id,tags'),
    todas('product_variants', 'id,product_id,color_id', 'id', { is_active: 'eq.true' }),
    todas('colors', 'id,name,hex'), todas('brands', 'id,name'),
    todas('categories', 'id,name,parent_id'), todas('product_media', 'id,product_id'),
  ]);
  const conFotos = new Set(fotos.map((foto) => foto.product_id));
  const porColor = new Map(colores.map((color) => [color.id, color]));
  const porMarca = new Map(marcas.map((marca) => [marca.id, marca.name]));
  const porCategoria = new Map(categorias.map((categoria) => [categoria.id, categoria]));
  const coloresProducto = new Map();
  for (const variante of variantes) {
    if (!variante.color_id) continue;
    if (!coloresProducto.has(variante.product_id)) coloresProducto.set(variante.product_id, new Set());
    coloresProducto.get(variante.product_id).add(variante.color_id);
  }
  const pendientes = productos.filter((producto) => !conFotos.has(producto.id) && !producto.tags?.includes('caso:sin-fotos'));
  let siguiente = 0;
  let creadas = 0;
  let completados = 0;
  const fallos = [];
  async function procesar(producto) {
    const categoria = porCategoria.get(producto.category_id);
    const clasificacion = `${categoria?.name ?? ''} ${porCategoria.get(categoria?.parent_id)?.name ?? ''}`;
    const grupos = [];
    if (!producto.tags?.includes('caso:solo-color')) grupos.push(null);
    if (!producto.tags?.includes('caso:solo-general')) {
      for (const id of [...(coloresProducto.get(producto.id) ?? [])].sort()) {
        const color = porColor.get(id);
        if (!color) throw new Error('Una variante apunta a un color inexistente.');
        grupos.push(color);
      }
    }
    const filas = [];
    for (const color of grupos) {
      const cantidad = 1 + (numero(`${producto.name}:${color?.name ?? 'general'}`) % 2);
      for (let toma = 0; toma < cantidad; toma += 1) {
        const id = uuid(`${producto.id}:${color?.id ?? 'general'}:${toma}`);
        const path = `product-images/${producto.id}/${id}.jpg`;
        const buffer = await sharp(Buffer.from(svgProducto(producto, porMarca.get(producto.brand_id) ?? 'Sin marca', clasificacion, color, toma)))
          .jpeg({ quality: 80 }).toBuffer();
        await peticion(`/storage/v1/object/${BUCKET}/${path}`, {
          method: 'POST', headers: { 'Content-Type': 'image/jpeg', 'x-upsert': 'true', 'Cache-Control': 'max-age=3600' }, body: buffer,
        });
        filas.push({ id, product_id: producto.id, color_id: color?.id ?? null, path, sort_order: toma, alt: `${producto.name} · ${color?.name ?? 'General'} · toma ${toma + 1}` });
      }
    }
    if (filas.length) {
      // Una sola inserción por producto evita dejar medios parciales ante errores de subida.
      // IDs estables + merge hacen seguros los reintentos de una respuesta HTTP perdida.
      await peticion('/rest/v1/product_media?on_conflict=id', {
        method: 'POST', headers: { ...cabecerasWm, 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(filas),
      });
    }
    creadas += filas.length;
    completados += 1;
    if (completados % 10 === 0 || completados === pendientes.length) console.log(`Fotos: ${completados}/${pendientes.length} productos; ${creadas} imágenes.`);
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCIA, pendientes.length) }, async () => {
    while (siguiente < pendientes.length) {
      const producto = pendientes[siguiente++];
      try { await procesar(producto); }
      catch (error) { fallos.push(producto.id); console.error(`Falló el producto ${producto.id}: ${error.message}`); }
    }
  }));
  console.log(`Final: ${creadas} fotos creadas; ${conFotos.size} productos ya tenían fotos; ${fallos.length} fallos.`);
  if (fallos.length) throw new Error('Quedaron productos pendientes. Repite --solo-fotos; se reutilizan las rutas de subidas incompletas.');
}

try {
  if (process.argv.includes('--limpiar')) await limpiar();
  else await generar();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}

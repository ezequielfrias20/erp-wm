# Datos ficticios de Pruebas

Juego reutilizable para probar el ERP y los ecommerce de uniformes médicos y ropa
deportiva. Sólo admite el proyecto Supabase `hgsfxeuvsufithhrqpak` y la empresa
`Tienda de Pruebas`. No contiene datos personales reales.

Desde la raíz del repo, con Node, `psql`, `openssl` y las dependencias instaladas:

```bash
scripts/pruebas/sembrar.sh               # Base vacía: SQL y fotos
scripts/pruebas/sembrar.sh --reset       # Borrar fotos/datos y volver a sembrar
scripts/pruebas/sembrar.sh --solo-fotos  # Completar fotos de productos sin filas media
scripts/pruebas/sembrar.sh --solo-reset  # Borrar fotos/datos; dejar bootstrap
```

La conexión sale de `.env.cliente-pruebas`: `PGHOST`, `PGPASSWORD`,
`NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SECRET_KEY` y `PRUEBAS_ACCESO`. Si falta la
última, el orquestador la genera y la añade al archivo ignorado. La contraseña del
personal queda allí; los scripts no la imprimen. Los valores del archivo deben ir
sin comillas. El SQL también puede ejecutarse
con `psql -X -v ON_ERROR_STOP=1 -v acceso=… -f supabase/demo/pruebas/seed.sql`
contra la conexión de Pruebas. El seed rechaza productos o ventas existentes.

La muestra contiene 123 productos, 1.952 variantes, 410 clientes, 1.500 ventas
históricas más 26 conversiones por sucursal de 20 pedidos, 60 pedidos online, 25 compras y 180 tasas
diarias. Incluye marcas y líneas ficticias, características, alias de SKU,
financiamiento Cashea y cierres de S01/S02 de los últimos 45 días salvo ayer y hoy.
Las fechas se calculan respecto al día de ejecución en Caracas. Antes de las
09:01, la venta física más reciente queda en ayer para evitar ventas futuras. La selección usa
una semilla fija; los UUID y las imágenes se regeneran al restablecer.

S01 «Tienda Centro» y S02 «Tienda Este» venden online; S03 «Tienda Valencia» tiene
stock pero no vende online; S04 «Tienda Maracay» está inactiva y sin inventario.
Las fotos son ilustraciones de prueba generadas con SVG, sin fotografías reales.

| Tag de producto | Caso que permite probar |
| --- | --- |
| `caso:incompleto` | Sin descripción o característica requerida; no se publica. |
| `caso:inactivo` | Producto desactivado; no se publica ni se vende en POS. |
| `caso:oculto` | Activo, oculto del catálogo público. |
| `caso:agotado` | Existencia cero en todas las sucursales. |
| `caso:solo-valencia` | Existencia sólo en S03; no hay disponibilidad online. |
| `caso:sin-fotos` | Ninguna foto; las fotos no bloquean la publicación. |
| `caso:solo-general` | Únicamente fotos generales. |
| `caso:solo-color` | Únicamente fotos asociadas a colores. |
| `caso:variante-inactiva` | Mezcla de variantes activas e inactivas. |
| `caso:precio-cero-inactivo` | Una variante sin precio que permanece desactivada. |
| `caso:categoria-inactiva`, `caso:marca-inactiva` | Maestros desactivados impiden publicar. |
| `caso:nombre-repetido` | Dos productos homónimos con slugs distintos. |

También hay categoría y marca inactivas, una categoría activa vacía, variantes
sin color para organizadores, tallas combinadas, calzado 35–44, nombres con acentos,
ñ, `&` y comillas, dos nombres iguales con slugs diferentes, y una variante de
precio cero desactivada. Los pedidos cubren solicitada/aceptada vigente y vencida,
completada, rechazada y cancelada; algunos agrupan S01 y S02. El resumen final
permite revisar los conteos de publicación, variantes públicas, ventas y fotos.

Personal ficticio (todos usan `PRUEBAS_ACCESO`):

| Correo | Rol / alcance |
| --- | --- |
| `gerente.general@pruebas.test` | Gerente, sin sucursal fija. |
| `administrador.general@pruebas.test` | Administrador, sin sucursal fija. |
| `cajero.s01@pruebas.test`, `cajero.s02@pruebas.test`, `cajero.s03@pruebas.test` | Cajero por sucursal. |
| `vendedor1.s01@pruebas.test`, `vendedor2.s01@pruebas.test` | Vendedores S01. |
| `vendedor1.s02@pruebas.test`, `vendedor2.s02@pruebas.test` | Vendedores S02. |
| `vendedor1.s03@pruebas.test`, `vendedor2.s03@pruebas.test` | Vendedores S03. |
| `inventario.s01@pruebas.test` | Inventario S01. |
| `inactivo.s01@pruebas.test` | Perfil inactivo: debe rechazarse el acceso. |

Hay además dos vendedores sin acceso al sistema, sin correo, con códigos `9901` y
`9902`. El owner original conserva sus credenciales. El reset identifica personal
con dominio `@pruebas.test` y los dos IDs fijos de vendedores sin acceso; siempre
excluye Super Admin y conserva los demás perfiles. Borra movimientos y catálogo,
reinicia factura/OC/pedido online, restaura S01 «Principal», conserva talla/amarre,
sus valores, familias de color, roles y métodos de pago. La limpieza de Storage
sólo afecta al prefijo `product-images/` de `wm-public`.

**Fechas relativas.** Los pedidos «solicitada vigente» vencen 24 h después de sembrar y
los «aceptada vigente», 48 h después. Pasado ese plazo pasan a «vencida». Para volver a tener
pedidos vigentes y ventas hasta hoy, ejecuta `--reset`; tarda unos 3 minutos.

La tienda lee la base con el rol `storefront` y el esquema `shop`
(`docs/TIENDA-INTEGRACION.md`); las fotos se sirven desde
`https://hgsfxeuvsufithhrqpak.supabase.co/storage/v1/object/public/wm-public/<ruta>`.

Si falla el SQL, la transacción completa se revierte. La conexión usa keepalives TCP: si el
pooler corta la red en silencio, `psql` falla en unos 2 minutos en vez de quedar colgado;
basta con repetir el comando. Si falla la subida de fotos,
puede haberse confirmado el seed: `--solo-fotos` completa los productos sin media.
Un producto con alguna fila media se omite para evitar duplicados; para rehacer
todas las fotos y los datos usa `--reset`. Verifica después el catálogo público,
los apartados vigentes, los cierres y el acceso por sucursal en la app.

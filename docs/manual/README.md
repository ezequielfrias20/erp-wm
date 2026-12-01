# Manual de usuario

Manual del ERP para el personal de cada negocio: cajeros, vendedores, inventario, encargados y
administración. Está organizado **por flujo** (lo que la persona quiere hacer), no por pantalla.

Es la **única fuente** del manual. De aquí salen la ayuda dentro del ERP (`/ayuda`, con la marca
de cada negocio y filtrada por el rol de quien la abre) y el PDF de entrega. Por eso:

- **Nada de un cliente va aquí.** Ni nombres de negocio, ni sucursales, ni personas, ni montos
  reales. Donde haga falta el nombre del negocio se escribe `{{empresa}}`.
- **Se escribe desde el código**, no de memoria: los nombres de botones, avisos y campos van
  exactamente como aparecen en pantalla (en **negrita**).
- **Al cambiar un flujo en la app, se actualiza su archivo aquí** en el mismo cambio.
- **Verificación:** `node scripts/manual/check-ui-strings.mjs` busca en el código cada texto
  citado en **negrita** o «comillas». Lo que no aparece se revisa a mano: puede ser énfasis, un
  ejemplo, o un texto que cambió en la app y hay que actualizar aquí.

## Estructura de cada archivo

Cada flujo es un `.md` con este encabezado:

```yaml
---
titulo: Vender en el punto de venta
modulo: Ventas            # módulo del menú (y de la matriz de permisos)
permiso: editar           # ninguno | ver | editar: lo mínimo para hacer el flujo
                          # (modulo = el permiso que decide, no la carpeta)
roles: [Cajero, Vendedor, Gerente, Administrador, Super Admin]  # roles que lo tienen por defecto, o [Todos]
orden: 1                  # orden dentro del módulo
opcional: false           # true = sólo aplica si el negocio usa esa función (p. ej. Cashea)
funcion: cashea           # sólo si opcional: true → cashea | tienda-online (qué función lo activa)
resumen: Una línea que dice para qué sirve.
---
```

Y este cuerpo, en este orden: **para qué sirve**, **antes de empezar**, **pasos** numerados,
**qué pasa después**, **problemas frecuentes**. Lo que no aplique se omite.

Las capturas se marcan con un comentario que el generador de capturas (Playwright contra el
entorno de pruebas) reemplaza por la imagen:

```md
<!-- captura: ejemplo-pantalla | Descripción de lo que debe verse en la imagen -->
```

El identificador (`ejemplo-pantalla`) es el nombre del archivo de la imagen y no se repite.

**PDF de entrega:** en `/ayuda`, «Descargar PDF» (`/ayuda/pdf`) genera el manual con el logo, el
nombre y el color del negocio y los mismos temas que esa persona ve en la ayuda: un Super Admin
obtiene el manual completo para entregar al cliente. El logo sólo se toma del almacenamiento
del propio proyecto (PNG o JPG); si no sirve, la portada lleva las iniciales del negocio.

**Generar las capturas:** `npm run manual:capturas` (todas) o `npm run manual:capturas -- --solo id1,id2`.
Levanta un Supabase local temporal, carga datos de demostración genéricos
(`supabase/demo/seed_demo.sql`, negocio «Uniformes Demo»), arranca la app y fotografía cada
pantalla con `scripts/manual/capturas.mjs`. Deja las imágenes en `public/manual/capturas/` y su
lista en `docs/manual/capturas.json`; `/ayuda` muestra cada imagen en lugar de su comentario.
Requiere Docker, Supabase CLI, psql 15+ y `npx playwright install chromium`. Al agregar una
captura al manual, añade su escenario en `capturas.mjs`. `inventario-plantilla-excel` y
`reportes-pdf` no salen del navegador y quedan sin imagen.

## Índice

| Módulo | Flujo | Estado |
|---|---|---|
| Primeros pasos | [Activar tu cuenta](primeros-pasos/01-activar-cuenta.md) | Escrito |
| Primeros pasos | [Entrar y salir del sistema](primeros-pasos/02-entrar.md) | Escrito |
| Primeros pasos | [Conocer la pantalla y cambiar de sucursal](primeros-pasos/03-conocer-la-pantalla.md) | Escrito |
| Ventas | [Vender en el punto de venta](ventas/01-vender.md) | Escrito |
| Ventas | [Buscar o registrar al cliente](ventas/02-cliente.md) | Escrito |
| Ventas | [Cobrar con varios métodos (pago mixto)](ventas/03-pago-mixto.md) | Escrito |
| Ventas | [Cobrar con Cashea](ventas/04-cashea.md) | Escrito (opcional) |
| Ventas | [Guardar y retomar borradores](ventas/05-borradores.md) | Escrito |
| Ventas | [Imprimir la factura o el ticket](ventas/06-factura.md) | Escrito |
| Ventas | [Problemas frecuentes en el punto de venta](ventas/07-problemas.md) | Escrito |
| Cierres diarios | [Hacer el cierre de caja del día](cierres/01-cierre-diario.md) | Escrito |
| Pedidos online | [Atender un pedido online](pedidos-online/01-atender-pedido.md) | Escrito (opcional) |
| Pedidos online | [Convertir un pedido online en venta](pedidos-online/02-convertir-en-venta.md) | Escrito (opcional) |
| Clientes | [Consultar clientes y su historial](clientes/01-consultar-clientes.md) | Escrito |
| Clientes | [Registrar y editar clientes](clientes/02-crear-y-editar.md) | Escrito |
| Productos | [Consultar productos y el catálogo](productos/01-consultar-productos.md) | Escrito |
| Productos | [Crear y editar un producto](productos/02-crear-y-editar.md) | Escrito |
| Productos | [Subir y ordenar las fotos de un producto](productos/03-fotos.md) | Escrito |
| Productos | [Dejar un producto listo para la tienda online](productos/04-listo-para-tienda.md) | Escrito (opcional) |
| Productos | [Carga masiva de productos por Excel](productos/05-carga-masiva.md) | Escrito |
| Inventario | [Consultar las existencias](inventario/01-consultar-existencias.md) | Escrito |
| Inventario | [Ajustar existencias a mano](inventario/02-ajustar-existencias.md) | Escrito |
| Inventario | [Cargar existencias por Excel](inventario/03-carga-masiva.md) | Escrito |
| Inventario | [Exportar el inventario a Excel](inventario/04-exportar.md) | Escrito |
| Cashea | [Conciliar los depósitos de Cashea](cashea/01-conciliar.md) | Escrito (opcional) |
| Reportes | [Consultar las ventas de un período](reportes/01-consultar-ventas.md) | Escrito |
| Reportes | [Ver y reimprimir la factura de una venta](reportes/02-facturas.md) | Escrito |
| Reportes | [Exportar el reporte](reportes/03-exportar.md) | Escrito |
| Usuarios | [Dar de alta al personal](usuarios/01-invitar.md) | Escrito |
| Usuarios | [Gestionar al personal](usuarios/02-gestionar.md) | Escrito |
| Usuarios | [Roles y permisos](usuarios/03-roles-y-permisos.md) | Escrito |
| Sucursales | [Crear y editar sucursales](sucursales/01-gestionar.md) | Escrito |
| Configuración | [Datos de la empresa](configuracion/01-empresa.md) | Escrito |
| Configuración | [Marca y página de inicio de sesión](configuracion/02-marca-y-login.md) | Escrito |
| Configuración | [Activar o desactivar métodos de pago](configuracion/03-metodos-de-pago.md) | Escrito |
| Configuración | [Organizar el catálogo](configuracion/04-catalogo.md) | Escrito |
| Configuración | [Configurar la tienda online](configuracion/05-tienda-online.md) | Escrito (opcional) |
| Configuración | [Revisar el registro de auditoría](configuracion/06-auditoria.md) | Escrito |

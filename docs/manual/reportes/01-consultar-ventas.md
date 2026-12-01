---
titulo: Consultar las ventas de un período
modulo: Reportes
permiso: ver
roles: [Inventario, Gerente, Administrador, Super Admin]
orden: 1
opcional: false
resumen: Ver ingresos, ganancia, margen, lo facturado por método de pago y las comisiones de los vendedores en un rango de fechas.
---

# Consultar las ventas de un período

**Reportes** reúne en una sola pantalla lo vendido en un rango de fechas: los indicadores
principales, la tendencia por mes, lo facturado por cada método de pago, lo que se le debe a
Cashea, las comisiones de los vendedores y la lista de ventas.

## Antes de empezar

- Necesitas permiso de **Reportes** (basta con verlo). Si no ves **Reportes** en el menú, tu rol
  no lo tiene.
- **Revisa la sucursal activa.** Todo el reporte sale de la sucursal activa; con **Todas las
  sucursales** suma todas. Ver
  [Conocer la pantalla y cambiar de sucursal](../primeros-pasos/03-conocer-la-pantalla.md).
- El reporte sólo cuenta las ventas **pagadas**.

## Pasos

1. Entra en **Reportes** desde el menú lateral (sección Gestión). Arriba verás la tasa BCV del día.

   <!-- captura: reportes-resumen | Pantalla de Reportes con filtros de fecha, indicadores y tendencia mensual -->

2. Elige el período:
   - Con los atajos **Hoy**, **Ayer** o **Este mes**.
   - Con **Desde** y **Hasta**, para un rango a tu medida. **Solo día** deja un solo día (el de
     **Desde**).
3. Toca **Aplicar**. Hasta que no lo toques, el reporte sigue mostrando el período anterior. Por
   defecto se ve desde el primer día del mes hasta hoy.
4. Comprueba el período y la sucursal en las etiquetas de la derecha («Día: …» o «Rango: …», y
   «Sucursal: …»).
5. Lee los indicadores:

   | Indicador | Qué muestra |
   |---|---|
   | **Ingresos** | El total de las ventas pagadas del período, en dólares y en bolívares. Incluye lo que financió Cashea. |
   | **Ganancia** | Ingresos menos el costo de los productos vendidos. |
   | **Margen** | La ganancia como porcentaje de los ingresos. |
   | **Transacciones** | Cuántas ventas pagadas hubo. |

6. Mira la **Tendencia mensual · Ingresos**: una barra por cada mes del período.
7. Al lado, el reparto de las ventas. Elige arriba la vista: **Por método de pago** lo reparte por
   método; **Resumen** y **Por categoría** lo reparten por categoría de producto.

## Lo facturado por método de pago

La tabla **Facturado por método de pago** muestra cuánto entró por cada método en su propia
moneda:

- **Monto nativo**: en bolívares para los métodos en bolívares (Pago Móvil, Transferencia,
  tarjetas, efectivo en bolívares) y en dólares para los métodos en dólares (efectivo en dólares,
  Zelle, Binance).
- **Equivalente USD**: el mismo monto llevado a dólares, para poder comparar.

Una venta pagada con varios métodos reparte su monto entre ellos.

<!-- captura: reportes-metodos | Tabla Facturado por método de pago con la línea Cashea marcada por cobrar -->

### Cobrado y por cobrar

Los **Ingresos** cuentan la venta completa el día que se hizo, aunque una parte la financie
Cashea. Por eso, en **Facturado por método de pago** la línea **Cashea** lleva la marca **por
cobrar**: es lo que financió Cashea en esas ventas, que no entró a la caja ese día. Los demás
métodos son dinero cobrado.

Si hubo ventas con Cashea en el período aparece además **Cashea · conciliación**:

| Cifra | Qué muestra |
|---|---|
| **Ventas Cashea** | El total de las ventas con Cashea. |
| **Inicial cobrada** | Lo que los clientes pagaron en caja como inicial. |
| **Por cobrar** | Lo financiado que Cashea todavía no ha depositado. |
| **Cobrado a Cashea** | Lo que Cashea ya depositó. |
| **Comisión** | Lo que Cashea retuvo al depositar. |

Debajo, la misma información por **Canal** (**Tienda** y **Online**). Para conciliar los
depósitos, ver [Conciliar los depósitos de Cashea](../cashea/01-conciliar.md).

## Comisiones de los vendedores

La tabla **Comisiones vendedores** muestra, por cada **Vendedor**: cuántas **Ventas** hizo, cuánto
**Vendido** suma y su **Comisión**. Arriba, el **Total comisiones** del período.

- La comisión de cada venta es su total por el porcentaje del vendedor en el momento de la
  venta. La columna **%** es el porcentaje resultante sobre todo lo que vendió.
- El porcentaje se fija en **Usuarios**, en el campo **Comisión (%)** de cada vendedor. Cambiarlo
  afecta las ventas nuevas, no las que ya se hicieron.
- Las ventas sin vendedor asignado no generan comisión.

## La lista de ventas y el detalle mensual

- **Ventas del período** lista cada venta pagada con su **Factura**, **Fecha**, **Cliente**,
  **Vendedor**, **Método**, **Total** y **Comisión**. Cuando se pagó con varios métodos, en
  **Método** dice **Mixto**. Abajo eliges cuántas ver con **Items por página** y pasas de página.
  Toca una venta para ver su factura: ver [Ver y reimprimir la factura de una
  venta](02-facturas.md).
- **Detalle mensual** muestra por mes los **Ingresos**, el **Costo**, la **Ganancia**, el
  **Margen** y las transacciones. Para descargarlo, ver [Exportar el reporte](03-exportar.md).

## Problemas frecuentes

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| **Sin ventas registradas en el período.** | No hay ventas pagadas en esas fechas y esa sucursal. | Amplía el rango, toca **Aplicar** y revisa la sucursal activa. |
| **Sin ventas con vendedor asignado en el período.** | Ninguna venta del período tiene vendedor. | Es normal si en el punto de venta no se elige vendedor. |
| Las cifras no cambiaron al elegir fechas | Falta aplicar el filtro. | Toca **Aplicar**. |

---
titulo: Conciliar los depósitos de Cashea
modulo: Reportes
permiso: editar
roles: [Gerente, Administrador, Super Admin]
orden: 10
opcional: true
funcion: cashea
resumen: Ver lo que Cashea le debe a la tienda y marcar cada orden como cobrada cuando llega el depósito.
---

# Conciliar los depósitos de Cashea

> Este flujo sólo aplica si {{empresa}} trabaja con Cashea.

Cada venta cobrada con Cashea deja una **orden** en el módulo **Cashea**: la inicial ya entró a
la caja y lo financiado queda **por cobrar a Cashea**. Cuando Cashea deposita, se **concilia** la
orden: se anota cuánto llegó y el sistema calcula la comisión que retuvo Cashea.

Para registrar una venta con Cashea en el punto de venta, ver
[Cobrar con Cashea](../ventas/04-cashea.md).

## Antes de empezar

- **Permisos:** para ver el módulo necesitas permiso de **Reportes**. Para conciliar (marcar
  una orden como cobrada) necesitas permiso de edición en Reportes. Con permiso de solo lectura ves las
  órdenes y las cifras, pero no aparece el botón **Marcar cobrada**.
- **Revisa la sucursal activa.** El módulo muestra las órdenes de la sucursal activa; con
  **Todas las sucursales** las ves todas juntas. Ver
  [Conocer la pantalla y cambiar de sucursal](../primeros-pasos/03-conocer-la-pantalla.md).
- **Ten a mano el depósito de Cashea:** el monto que llegó por cada orden, en dólares, y su
  referencia.

## Consultar lo que se le debe a Cashea

1. Entra en **Cashea** desde el menú lateral (sección Gestión). Arriba verás «Cuentas por cobrar
   a Cashea» y la tasa BCV del día.

   <!-- captura: cashea-resumen | Módulo Cashea con filtros, indicadores y tarjetas por canal -->

2. Elige qué órdenes ver:
   - Por estado: **Todas**, **Pendientes**, **Cobradas** o **Anuladas**.
   - Por canal: **Todo canal**, **Tienda** u **Online**.

   Estos botones se aplican al tocarlos.
3. Para cambiar el período, elige **Desde** y **Hasta** y toca **Aplicar**. Por defecto se ven
   los últimos 90 días. Las fechas son las de la venta, no las del depósito.
4. Lee los indicadores (en dólares; en varios, debajo, el equivalente en bolívares a la tasa del
   día):

   | Indicador | Qué muestra |
   |---|---|
   | **Ventas Cashea** | El total de las ventas hechas con Cashea (sin contar las anuladas). |
   | **Inicial cobrada** | Lo que los clientes pagaron en caja como inicial. |
   | **Por cobrar a Cashea** | Lo financiado de las órdenes pendientes, y cuántas son. |
   | **Cobrado a Cashea** | Lo que Cashea ya depositó en las órdenes conciliadas. |
   | **Comisión Cashea** | Lo que Cashea retuvo en las órdenes conciliadas. |
   | **Órdenes** | Cuántas órdenes hay en la lista. |

5. Compara los canales en las tarjetas **Cashea Tienda** y **Cashea Online**: lo vendido, lo
   **Por cobrar**, lo **Cobrado** y la **Comisión** de cada uno. Junto a la comisión aparece su
   porcentaje sobre lo financiado de las órdenes ya cobradas. Sirve para ver que cada canal cobra la
   comisión que corresponde, porque Cashea cobra distinto en tienda y en el marketplace.
6. Revisa la tabla **Órdenes Cashea**: **Factura**, **Fecha**, **Cliente**, **Ref. Cashea** (el
   número de orden de Cashea), **Total**, **Inicial**, **Financiado** y **Estado**. Junto al estado
   verás el canal (**Tienda** u **Online**).

## Conciliar un depósito

1. Filtra por **Pendientes** y busca la orden por su **Ref. Cashea** o su factura.
2. Toca **Marcar cobrada** al final de la fila. Se abre la ventana «Marcar cobrada · …» con el número de
   factura.

   <!-- captura: cashea-conciliar | Ventana Marcar cobrada con el monto financiado, el depósito y la comisión -->

3. Arriba verás lo **Financiado por Cashea** y su **Equivalente** en bolívares.
4. En **Monto depositado por Cashea (USD)** viene escrito el monto financiado. Cámbialo por lo
   que realmente llegó al banco por esa orden. El monto es obligatorio: si lo dejas vacío o no
   es numérico, verás «Ingresa el monto depositado por Cashea.». Si corresponde cero, escribe **0**.
5. Revisa la **Comisión Cashea**: se calcula sola como financiado menos depositado, con su
   porcentaje.
6. Si quieres, anota en **Notas (opcional)** la referencia del depósito o el lote.
7. Toca **Confirmar cobro**. Verás «Orden conciliada».

## Qué pasa después

- La orden pasa a **Cobrada**. En la tabla, la columna **Financiado** muestra en verde lo que
  depositó Cashea.
- Sube **Cobrado a Cashea** y **Comisión Cashea**, y baja **Por cobrar a Cashea**. Lo mismo se ve
  en **Reportes** (sección «Cashea · conciliación»).
- El depósito aparece en el cierre diario de la sucursal de esa orden, en el grupo **Depósito
  Cashea**, el día en que conciliaste. Ver
  [Hacer el cierre de caja del día](../cierres/01-cierre-diario.md).
- La conciliación no se puede deshacer ni editar desde esta pantalla. Revisa el monto antes de
  confirmar.

## Qué significa cada estado

| Estado | Qué significa |
|---|---|
| **Pendiente** | La venta se registró y Cashea todavía no ha depositado lo financiado. Cuenta en **Por cobrar a Cashea**. |
| **Cobrada** | Ya se concilió el depósito. Cuenta en **Cobrado a Cashea** y en **Comisión Cashea**. |
| **Anulada** | La venta de esa orden se anuló o se reembolsó. No cuenta como venta ni como por cobrar. |

Las órdenes con la marca **Pago 100%** son ventas Cashea Online en las que el cliente pagó todo:
no quedó nada por cobrar, por eso nacen ya **Cobrada**, sin comisión y sin botón para conciliar.

Esta pantalla no tiene botón para anular una orden.

## Problemas frecuentes

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| **El depósito no puede superar el monto financiado.** | Escribiste un depósito mayor que lo financiado por Cashea. | Revisa el monto. Si Cashea depositó varias órdenes juntas, separa lo que corresponde a cada una. |
| **Esta orden ya fue conciliada.** | Otra persona la concilió mientras tenías la ventana abierta. | Cierra la ventana y recarga la página: la orden ya está **Cobrada**. |
| **Sin órdenes Cashea en el período.** | No hay órdenes con esos filtros. | Amplía las fechas, toca **Todas** y **Todo canal**, o revisa la sucursal activa. |
| No aparece **Marcar cobrada** | La orden no está pendiente, o tu rol sólo puede ver Reportes. | Si la orden está **Pendiente**, pide a quien tenga permiso de edición en Reportes que la concilie. |

## Consejos

- Concilia los depósitos antes de hacer el cierre del día: lo que concilies después de
  guardar el cierre no entra en él.

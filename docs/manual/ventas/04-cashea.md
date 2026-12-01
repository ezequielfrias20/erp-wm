---
titulo: Cobrar con Cashea
modulo: Ventas
permiso: editar
roles: [Cajero, Vendedor, Gerente, Administrador, Super Admin]
orden: 4
opcional: true
funcion: cashea
resumen: Registrar una venta financiada por Cashea, con o sin inicial.
---

# Cobrar con Cashea

> Este flujo sólo aplica si {{empresa}} trabaja con Cashea. Si no ves el botón **Cashea** en los
> métodos de pago, no está activo en tu negocio.

Con Cashea el cliente paga en caja una **inicial** y Cashea financia el resto. La inicial entra a
la caja; lo financiado queda **por cobrar a Cashea** hasta que el depósito se concilie en el
módulo Cashea.

## Antes de empezar

Ten a mano lo que indica la orden de Cashea: el **número de orden** y el **monto de la inicial en
dólares**.

## Pasos

1. Con el ticket listo (productos, cliente y vendedor), toca **Cashea** en los métodos de pago.

   <!-- captura: pos-cashea | Ventana de Cashea con canal, número de orden, inicial y financiado -->

2. Elige el **Canal**:
   - **Tienda**: la compra se hizo en la sucursal (la ventana se ve azul).
   - **Online (marketplace)**: la compra se hizo por el marketplace de Cashea (la ventana se ve
     morada).
3. Escribe el **N° de orden Cashea**.
4. Escribe el **Inicial indicado por Cashea (USD)**. A la derecha verás cuánto **Financia
   Cashea**.
   - **Sin inicial (0%)**: cuando Cashea aprobó la compra sin inicial. No se cobra nada en caja.
   - **Pago total (100%)** (sólo en canal Online): el cliente pagó todo; no queda nada por cobrar
     a Cashea.
5. En **Inicial cobrada: cómo pagó el cliente**, registra cómo pagó la inicial: método, monto en su
   moneda y referencia si la pide. Con **Agregar método a la inicial** la repartes entre varios
   métodos.
6. Revisa el resumen: **Estado de inicial** debe decir **Completo** (o **Sin inicial**).
7. Toca **Confirmar Cashea** y después **Cobrar $___**.

## Qué pasa después

- La venta se registra por el total. La inicial suma a la caja del día y lo financiado queda como
  cuenta por cobrar a Cashea.
- En el cierre diario, la inicial de una venta **Cashea Online** aparece aparte («Cashea Online ·
  método»), porque va a otra cuenta.

## Reglas que valida el sistema

- El número de orden es obligatorio.
- La inicial no puede ser mayor que el total de la venta.
- Lo cobrado de la inicial debe ser **exactamente** la inicial indicada. Si no, verás «Falta
  registrar $___ del inicial» o «La inicial cobrada excede por $___».
- En canal **Tienda**, si el cliente paga el total, no es una venta Cashea: usa un método de pago
  normal.

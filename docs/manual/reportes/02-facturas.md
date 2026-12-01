---
titulo: Ver y reimprimir la factura de una venta
modulo: Reportes
permiso: ver
roles: [Inventario, Gerente, Administrador, Super Admin]
orden: 2
opcional: false
resumen: Abrir una venta pasada desde Reportes para ver su detalle e imprimir otra vez la factura o el ticket.
---

# Ver y reimprimir la factura de una venta

Desde **Reportes** puedes abrir cualquier venta pagada del período y volver a imprimir su factura
en tamaño carta o en ticket de 80 mm. Sirve cuando no se imprimió al cobrar o el cliente pide una
copia.

## Antes de empezar

- Necesitas permiso de **Reportes** (basta con verlo).
- Ten a mano el número de factura o la fecha de la venta.
- La lista sólo muestra ventas **pagadas** de la sucursal activa.

## Pasos

1. Entra en **Reportes**, elige el período en que se hizo la venta y toca **Aplicar**. Ver
   [Consultar las ventas de un período](01-consultar-ventas.md).
2. Baja hasta **Ventas del período**. Busca la venta por su **Factura**, **Fecha** o **Cliente**.
   Si hay muchas, pasa de página o aumenta **Items por página**.
3. Toca la fila de la venta. Mientras carga, el icono de la derecha gira.

   <!-- captura: reportes-factura | Ventana Venta FAC-… con la factura y los botones Imprimir factura y Ticket 80 mm -->

4. Se abre una ventana titulada «Venta …» con el número de factura y la factura completa: datos de {{empresa}}, cliente,
   productos, subtotal, descuento si lo hubo, total en dólares y en bolívares, y el detalle de los
   pagos.
5. Elige cómo imprimirla:
   - **Imprimir factura**: tamaño carta, con el logo y los datos fiscales.
   - **Ticket 80 mm**: para la impresora térmica de rollo.
6. En la ventana de impresión del navegador, elige la impresora y confirma. Si quieres el archivo
   para enviarlo por correo o WhatsApp, elige en esa ventana la opción de guardar como PDF.
7. Cierra la ventana con la **X** o tocando fuera de ella.

## Qué pasa después

- Reimprimir no cambia la venta: es una copia de la misma factura.
- Los montos en bolívares salen con la tasa del día en que se hizo la venta, no con la de hoy.
- En una venta con Cashea, la parte financiada aparece como «Financiado por Cashea (por
  cobrar)».

## También desde el Dashboard

Las ventas recientes también tienen su factura a mano en el **Dashboard**, en **Últimas ventas** o
**Ventas de hoy** según tu rol. Toca el icono de documento al final de la fila (al pasar el cursor
dice «Ver factura …») y se abre la misma ventana.

Para imprimir justo después de cobrar, ver
[Imprimir la factura o el ticket](../ventas/06-factura.md).

## Problemas frecuentes

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| **No se pudo cargar la venta.** | No se pudo traer el detalle de esa venta. | Revisa la conexión y vuelve a tocarla. Si sigue, recarga la página. |
| La venta no aparece en la lista | No está pagada, es de otra sucursal o de otro período. | Revisa las fechas y la sucursal activa. |
| El ticket sale cortado o con márgenes | El navegador usa otro tamaño de papel. | En la ventana de impresión, elige papel de 80 mm y quita márgenes y encabezados. |

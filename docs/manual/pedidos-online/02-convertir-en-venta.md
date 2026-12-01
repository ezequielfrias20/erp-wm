---
titulo: Convertir un pedido online en venta
modulo: Ventas
permiso: editar
roles: [Cajero, Vendedor, Gerente, Administrador, Super Admin]
orden: 2
opcional: true
funcion: tienda-online
resumen: Cobrar un pedido online aceptado en el punto de venta, una venta por sucursal.
---

# Convertir un pedido online en venta

Cuando el cliente paga un pedido aceptado, se registra la venta desde el pedido. El punto de venta
se abre con el ticket ya armado: los productos del pedido, a los precios del pedido y con el
cliente buscado. Al cobrar, la venta queda ligada al pedido y la mercancía apartada se descuenta.

## Antes de empezar

- El pedido debe estar en estado **Aceptada** (ver [Atender un pedido online](01-atender-pedido.md)).
- Necesitas permiso para registrar ventas. Por defecto lo tienen Cajero, Vendedor, Gerente,
  Administrador y Super Admin.
- **Una venta por sucursal.** Si el pedido sale de varias sucursales, cada una cobra y factura su
  parte por separado. Si tu usuario pertenece a una sucursal, sólo puedes convertir la parte de tu
  sucursal.
- Confirma el pago con el cliente antes de empezar: el pedido se cobra como cualquier venta
  pagada.

## Pasos

1. Abre el pedido en **Pedidos online**. Cada sucursal aparece en un bloque con su estado:
   - **Pendiente**: falta cobrar esa parte.
   - **Vendido**: ya se cobró. Cada producto vendido muestra «Factura ___».
   - **Liberado**: esa parte se soltó sin venderse.

2. En el bloque de la sucursal que vas a cobrar, toca **Convertir en venta**. Si estabas trabajando
   en otra sucursal, el sistema cambia a la del pedido y abre el punto de venta.

   <!-- captura: pedido-convertir | Bloque de una sucursal en estado Pendiente con el botón Convertir en venta -->

3. Arriba del punto de venta verás el aviso «Convirtiendo pedido ___ · ___ · ___» con el número del
   pedido, el nombre y el teléfono del cliente.

   <!-- captura: pos-modo-pedido | Punto de venta con el aviso del pedido y el ticket lleno con los productos del pedido -->

4. **Revisa el ticket.** Ya trae los productos de esa sucursal con las cantidades aceptadas y el
   precio del pedido, que es el que el cliente vio en la tienda aunque el precio haya cambiado
   después. Las unidades apartadas para este pedido cuentan como disponibles.

   Si algo no se pudo cargar, aparece un aviso «Aviso del pedido: …» con el detalle: por ejemplo
   «___: pedido ___, disponible ___» cuando ya no hay todas las unidades.

   En este ticket sólo se cobra lo pedido. Si tocas un producto que no está en el pedido verás
   «Ese producto no está en el pedido. Cóbralo en una venta aparte.», y no puedes pasar de las
   unidades pedidas («El pedido sólo incluye ___ de ___.»). Sí puedes bajar cantidades o quitar
   productos que el cliente ya no quiere.

5. **Revisa el cliente.**
   - Si el cliente ya estaba registrado en esta sucursal (con la misma cédula o el mismo teléfono),
     aparece seleccionado en el ticket.
   - Si no, toca **Crear cliente del pedido** en el aviso de arriba: se registra con el nombre, la
     cédula, el teléfono y el correo del pedido y queda seleccionado. Verás «Cliente del pedido
     registrado y seleccionado».
   - También puedes buscarlo o registrarlo como siempre con **Selecciona un cliente**. Ver
     [Buscar o registrar al cliente](../ventas/02-cliente.md).

6. Elige el **Vendedor**, aplica el descuento si corresponde y elige el método de pago, igual que
   en una venta normal. Ver [Vender en el punto de venta](../ventas/01-vender.md).

7. Toca **Cobrar $___**. Si vas a cobrar menos de lo pedido, el sistema te lo advierte antes con
   la lista de lo que se va a liberar («No vas a cobrar todo el pedido…»). Acepta sólo si es lo que
   acordaste con el cliente.

Si te equivocaste de pedido o el cliente todavía no paga, toca **Cancelar conversión**: el ticket
se vacía y el pedido queda como estaba. Con **Ver pedido** vuelves al pedido.

Mientras conviertes un pedido no se pueden usar los **Borradores** ni **Guardar borrador**.

## Qué pasa después

- Aparece **Venta completada** con el número de factura, como en cualquier venta. Desde ahí puedes
  imprimir la factura. Ver [Imprimir la factura o el ticket](../ventas/06-factura.md).
- Al cerrar esa ventana, el punto de venta muestra el aviso «Pedido ___: venta ___ registrada» con
  el botón **Ver pedido**, para que vuelvas al pedido. El aviso se mantiene si recargas la página;
  ciérralo con la **×**.

  <!-- captura: pos-pedido-convertido | Aviso verde de venta registrada para el pedido con el botón Ver pedido -->

- En el pedido, el bloque de esa sucursal pasa a **Vendido** y cada producto muestra su factura.
- **Lo que quitaste del ticket se libera.** Si cobraste menos productos o menos unidades de las del
  pedido, lo que no se vendió de esa sucursal queda liberado: ya no se puede cobrar desde el pedido
  y vuelve a estar disponible en caja.
- Cuando todas las sucursales del pedido vendieron o liberaron su parte, el pedido pasa a
  **Completada**.
- La venta aparece en Reportes y suma al cierre diario de la sucursal como cualquier otra.

## Problemas frecuentes

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| **Ese pedido no tiene productos pendientes en esta sucursal** | Esa parte ya se vendió o se liberó, o el pedido ya no está aceptado. | Abre el pedido con **Ver pedido** y revisa su estado. |
| **No tienes permiso para convertir pedidos online** | Tu rol sólo puede ver ventas. | Pide a quien tenga permiso que haga la venta. |
| El botón **Convertir en venta** está gris | Tu usuario pertenece a otra sucursal. Al pasar el cursor verás «Sólo puedes vender en tu sucursal». | Esa parte la cobra la sucursal que corresponde. |
| **No se pudo abrir el pedido en el punto de venta.** | Falló el cambio de sucursal. | Revisa tu conexión y vuelve a tocar **Convertir en venta**. |
| **Aviso del pedido: …** | Algún producto ya no está en la sucursal o no hay todas las unidades. | Revisa el ticket. Avísale al cliente por WhatsApp antes de cobrar. Lo que no cobres se libera del pedido. |
| **Solo puedes vender ___ de «___»: ___ unidad(es) están apartadas para pedidos online** | Agregaste más unidades de las libres; el resto está apartado para otros pedidos. | Baja la cantidad en el ticket. |
| **El pedido online ___ no está aceptado** | Otra persona canceló o completó el pedido mientras cobrabas. | Toca **Cancelar conversión** y revisa el pedido. |
| **El pedido ___ no tiene productos pendientes en esta sucursal** | Otra persona ya cobró esa parte del pedido. | Toca **Cancelar conversión** y revisa el pedido antes de volver a cobrar. |
| **Sólo puedes convertir pedidos de tu sucursal** | Intentaste cobrar desde una sucursal que no es la tuya. | Esa parte la cobra la sucursal que corresponde. |

Para los demás avisos al cobrar, ver
[Problemas frecuentes en el punto de venta](../ventas/07-problemas.md).

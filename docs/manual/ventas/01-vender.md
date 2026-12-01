---
titulo: Vender en el punto de venta
modulo: Ventas
permiso: editar
roles: [Cajero, Vendedor, Gerente, Administrador, Super Admin]
orden: 1
opcional: false
resumen: Registrar una venta de principio a fin, desde agregar productos hasta cobrar.
---

# Vender en el punto de venta

El punto de venta es la pantalla donde se arma el ticket, se cobra y se emite la factura. Al
cobrar, la venta queda registrada y las existencias de la sucursal se descuentan solas.

## Antes de empezar

- Necesitas permiso para **registrar ventas**. Por defecto lo tienen los roles Cajero, Vendedor,
  Gerente, Administrador y Super Admin. El rol Inventario sólo puede mirar.
- **Revisa la sucursal.** La venta se registra en la sucursal que aparece arriba, junto al
  título: «Sucursal ___ · ___ productos · tasa ___».
  - Si tu usuario pertenece a una sucursal, esa es siempre la tuya y no se puede cambiar.
  - Si puedes ver varias, elige la sucursal en el selector de la barra superior (el botón con el
    icono de tienda). Con **Todas las sucursales** el punto de venta usa tu sucursal asignada.
- **La tasa del día** (BCV) se muestra en la barra superior y junto al título. Todos los montos en
  bolívares se calculan con ella.

## Pasos

1. En el menú lateral, entra en **Ventas**.

   <!-- captura: pos-catalogo | Pantalla del punto de venta con el catálogo a la izquierda y el ticket vacío a la derecha -->

2. **Busca el producto.** Escribe en **Buscar por nombre, talla, color, modelo o SKU…**. También
   encuentra productos por su código anterior, si lo tenía. Para acotar, usa los filtros
   **Categoría**, **Marca**, **Talla** y **Color**; **Limpiar** los quita todos.

   Sólo aparecen los productos que tienen existencias en esta sucursal. Cada tarjeta muestra el
   precio en dólares y en bolívares, y cuántas unidades hay disponibles («3 disp.»).

3. **Toca la tarjeta** para agregar una unidad al ticket. Tócala otra vez para sumar otra.
   Para cambiar la cantidad en el ticket usa **−** y **+**; al bajar a cero, la línea se quita.

   <!-- captura: pos-ticket-con-productos | Ticket con dos productos, cantidades y subtotal -->

4. **Elige al cliente.** Toca **Selecciona un cliente** en el ticket. Búscalo por cédula o por
   nombre, o regístralo si es nuevo. Ver [Buscar o registrar al cliente](02-cliente.md).
   Sin cliente no se puede cobrar.

5. **Elige al vendedor** en **Vendedor**. Es la persona a la que se le atribuye la venta. La lista
   incluye a todo el personal activo que puede registrar ventas, así que si atiendes y cobras tú
   mismo, elígete. Sólo el rol Vendedor genera comisión.

6. **Descuento (si aplica).** En **Descuento**, elige **%** para un porcentaje o **$** para un
   monto fijo en dólares y escribe el valor. Con monto fijo verás a qué porcentaje equivale.
   No puede pasar del 100 % ni del subtotal.

7. **Revisa el total.** Los precios ya incluyen el IVA: el ticket muestra **Subtotal con IVA**,
   el descuento, **IVA incluido (16%)** y el **Total** en dólares y en bolívares.

8. **Elige el método de pago.** Cada botón indica su moneda (USD o VES).
   - Si el método pide referencia (por ejemplo Pago Móvil, Transferencia o Zelle), escribe el
     número en **N° de referencia**.
   - Si el método es en bolívares, debajo verás **A cobrar: Bs ___**, el monto exacto a la tasa
     del día.
   - Si el cliente paga con dos o más métodos, usa **Mixto**. Ver
     [Cobrar con varios métodos](03-pago-mixto.md).
   - Si el cliente compra con Cashea, usa **Cashea**. Ver [Cobrar con Cashea](04-cashea.md).

   <!-- captura: pos-metodo-pago | Total, botones de métodos de pago y campo de referencia -->

9. Toca **Cobrar $___**. Espera a que termine: el botón muestra un indicador mientras se registra.

## Qué pasa después

- Aparece **Venta completada** con el número de factura (FAC-…) y el total cobrado. Desde ahí
  puedes **Imprimir factura** o **Cerrar**. Ver [Imprimir la factura o el ticket](06-factura.md).

  <!-- captura: pos-venta-completada | Aviso de venta completada con número de factura y total -->

- El ticket queda vacío para la siguiente venta y las existencias se actualizan.
- La venta aparece en Reportes y suma al **Cierre diario** de la sucursal (botón **Cierre
  diario**, arriba a la derecha).

## En tablet o celular

En pantallas pequeñas el ticket no se ve al lado del catálogo. Al agregar productos aparece abajo
una barra con «___ art. en carrito» y el total; tócala para abrir el **Checkout**, donde están el
cliente, el vendedor, el descuento, el pago y el botón de cobrar.

## Problemas frecuentes

Ver [Problemas frecuentes en el punto de venta](07-problemas.md).

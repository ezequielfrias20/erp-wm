---
titulo: Atender un pedido online
modulo: Ventas
permiso: editar
roles: [Cajero, Vendedor, Gerente, Administrador, Super Admin]
orden: 1
opcional: true
funcion: tienda-online
resumen: Revisar las solicitudes que llegan de la tienda online y aceptarlas, rechazarlas, extenderlas o cancelarlas.
---

# Atender un pedido online

Cuando un cliente hace una solicitud en la tienda online de {{empresa}}, llega al ERP como un
pedido online. El cliente todavía no ha pagado: el personal revisa la solicitud, confirma
disponibilidad, la acepta o la rechaza y se comunica con el cliente por WhatsApp. El cobro se hace
después en el punto de venta (ver [Convertir un pedido en venta](02-convertir-en-venta.md)).

## Antes de empezar

- Para ver los pedidos basta con permiso de lectura en Ventas (el rol Inventario, por
  ejemplo). Para aceptar, rechazar, extender, cancelar o convertir en venta necesitas permiso
  para registrar ventas: por defecto lo tienen Cajero, Vendedor, Gerente, Administrador y Super
  Admin. Sin ese permiso los botones no aparecen.
- **Si tu usuario pertenece a una sucursal:** sólo ves los pedidos que tienen productos de tu
  sucursal y sólo puedes asignar productos a ella.
- Si puedes ver varias sucursales, la lista muestra los pedidos de la sucursal elegida en la barra
  superior. Con **Todas las sucursales** ves todos.

## Cómo te enteras de un pedido nuevo

- En el menú lateral, junto a **Pedidos online**, aparece un número con las solicitudes nuevas
  que esperan respuesta.
- Mientras tienes el sistema abierto en pantalla, cada minuto revisa si llegó otra. Cuando llega, aparece un
  aviso «Nueva solicitud online ___» con el botón **Ver**, que te lleva a la lista.

## Estados del pedido

| Estado | Qué significa |
|---|---|
| **Nueva** | El cliente acaba de enviar la solicitud y nadie la ha respondido. |
| **Aceptada** | El personal confirmó la disponibilidad. Falta cobrar. |
| **Completada** | Ya se vendió todo lo que quedaba del pedido. |
| **Rechazada** | Se rechazó la solicitud antes de aceptarla. |
| **Cancelada** | Se canceló un pedido ya aceptado, sin haber vendido nada. |
| **Vencida** | Se acabó el tiempo del apartado sin que se terminara de atender (ver abajo). |

## Los apartados

Mientras un pedido está vivo, sus productos quedan **apartados** en la sucursal: no se pueden
vender en caja a otro cliente. En el punto de venta verás menos unidades disponibles y, si intentas
vender de más, el aviso «Solo hay ___ disponibles de ___ (___ apartados para pedidos online)».

Hay dos apartados, y su duración la define un administrador en **Configuración** →
**Tienda online** (**Apartado corto (minutos)** y **Apartado firme (horas)**):

- **Apartado corto**: empieza cuando llega la solicitud. Es el tiempo que tienes para revisarla y
  aceptarla. Por eso conviene atender cuanto antes los pedidos en estado **Nueva**.
- **Apartado firme**: empieza cuando aceptas el pedido. Es el tiempo que tiene el cliente para
  pagar y que tú conviertas el pedido en venta. Se puede extender.

Cuando el apartado se vence, los productos se liberan solos y vuelven a estar disponibles en caja.
El pedido pasa a **Vencida**, pero no se cierra: sigue en la lista hasta que alguien lo atienda
(ver [Pedidos vencidos](#pedidos-vencidos)).

En la columna **Vence** de la lista y bajo el título del pedido verás cuánto falta: «Vence en ___ h
___ min», o **Vencido** si ya pasó.

## Pasos

1. En el menú lateral, entra en **Pedidos online**.

   <!-- captura: pedidos-lista | Lista de pedidos online con filtros por estado y columnas Número, Cliente, Sucursales, Total, Estado, Vence y Creado -->

2. **Filtra la lista.** Por defecto ves las **Activas** (nuevas, aceptadas y vencidas sin cerrar).
   Usa **Nuevas**, **Aceptadas**, **Completadas**, **Rechazadas**, **Canceladas**, **Vencidas** o
   **Todas** para ver otras. Para buscar un pedido, escribe en **Número, cliente o teléfono** y toca
   **Buscar**.

   Cada fila muestra el **Número** del pedido (W-…), el **Cliente** con su teléfono, las
   **Sucursales** de donde salen los productos, el **Total**, el **Estado**, cuánto falta para que
   **Vence** y cuándo fue **Creado**.

3. **Abre el pedido.** Tócalo en la lista. Verás:
   - El bloque **Cliente**: **Nombre**, **Teléfono**, **Correo** y **Cédula**, y la **Nota del
     cliente** si dejó una.
   - Los productos agrupados por sucursal, con cantidad, precio y subtotal de cada grupo.
   - El **Total del pedido** en dólares y en bolívares.
   - Si los productos salen de más de una sucursal, el aviso «Este pedido sale de ___ tiendas: serán
     ___ facturas y ___ envíos». Cada sucursal factura y despacha lo suyo.

   <!-- captura: pedido-detalle | Detalle de un pedido nuevo con datos del cliente, productos por sucursal y botones Aceptar y Rechazar -->

4. **Revisa que haya mercancía.** Comprueba cada producto en la sucursal indicada.

5. Responde según el caso:
   - Si se puede atender, sigue en [Aceptar un pedido](#aceptar-un-pedido).
   - Si no, sigue en [Rechazar un pedido](#rechazar-un-pedido).

### Aceptar un pedido

1. Toca **Aceptar**. Se abre la ventana **Aceptar pedido** con el número del pedido.
2. Para cada producto revisa **Sucursal** y **Cantidad**:
   - Si falta en la sucursal pedida pero hay en otra que vende online, cámbiala en **Sucursal**.
   - Si sólo hay algunas unidades, baja la **Cantidad**. No se puede subir por encima de lo que pidió
     el cliente.
   - Si no hay ninguna, escribe **0** para quitar ese producto del pedido. Debe quedar al menos uno.
3. Toca **Confirmar aceptación**. Verás «Pedido aceptado».

   <!-- captura: pedido-aceptar | Ventana Aceptar pedido con sucursal y cantidad por producto -->

Al aceptar, el sistema vuelve a comprobar las existencias y empieza el apartado firme. El pedido
pasa a **Aceptada** y aparecen los botones **Extender**, **Cancelar pedido** y, en cada sucursal,
**Convertir en venta**.

### Avisar al cliente por WhatsApp

El sistema no le escribe al cliente por su cuenta. Usa el botón **WhatsApp** del pedido y elige
el mensaje: **Solicitud recibida**, **Pedido aceptado**, **Pedido rechazado**, **Producto no
disponible** o **Pedido por vencer**. Se abre WhatsApp con el mensaje ya escrito para el teléfono
del cliente: revísalo y envíalo.

Los textos de estos mensajes los define un administrador en **Configuración** → **Tienda
online**, sección **Plantillas de WhatsApp**.

- Envía **Pedido aceptado** después de aceptar: incluye los productos, el total, las sucursales
  y hasta cuándo quedan apartados.
- Envía **Pedido rechazado** después de rechazar, para que lleve el motivo que escribiste.

### Rechazar un pedido

Sólo se rechaza un pedido en estado **Nueva** (antes de aceptarlo).

1. Toca **Rechazar**. Se abre **Rechazar pedido**.
2. Si quieres, escribe el motivo en **Motivo (opcional)** (máximo 500 caracteres).
3. Toca **Confirmar rechazo**. Verás «Pedido rechazado».

Los productos se liberan de inmediato. El motivo queda en el pedido como **Motivo de cierre**.

### Extender el apartado

Si el cliente necesita más tiempo para pagar un pedido en estado **Aceptada**:

1. Toca **Extender**. Se abre **Extender reserva**.
2. En **Horas adicionales** escribe cuántas horas más (entre 1 y 168). Viene con la duración del
   apartado firme.
3. Toca **Extender reserva**. Verás «Reserva extendida».

Las horas se suman al vencimiento actual. Si el pedido ya estaba vencido, se cuentan desde ahora y
el sistema vuelve a comprobar que siga habiendo existencias.

### Cancelar un pedido aceptado

Si el cliente desiste después de aceptado:

1. Toca **Cancelar pedido**. Se abre **Cancelar pedido**.
2. Escribe el motivo en **Motivo (opcional)** si quieres.
3. Toca **Confirmar cancelación**. Verás «Pedido cancelado».

Todo lo que no se había vendido se libera. Si alguna sucursal ya había vendido su parte, el pedido
queda como **Completada** (lo vendido no se deshace); si no, como **Cancelada**.

### Pedidos vencidos

Un pedido **Vencida** ya no aparta mercancía, pero sigue abierto y aparece en **Activas** hasta que
alguien lo atienda: así no se queda sin respuesta un cliente. Al abrirlo, un aviso explica qué pasó
y qué puedes hacer. Ciérralo o retómalo:

- Si estaba en **Nueva** cuando venció: puedes **Aceptar** (el sistema comprueba de nuevo las
  existencias) o **Rechazar**.
- Si estaba en **Aceptada** cuando venció: puedes **Extender**, **Convertir en venta** o **Cancelar
  pedido**.

## Qué pasa después

- Un pedido aceptado se cobra en el punto de venta con **Convertir en venta**, una venta por
  sucursal. Ver [Convertir un pedido en venta](02-convertir-en-venta.md).
- Cuando todas las sucursales vendieron o liberaron su parte, el pedido pasa solo a
  **Completada**.

## Problemas frecuentes

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| **«___» en ___: pides ___, hay ___** | No hay suficientes unidades libres de ese producto en esa sucursal (otras pueden estar apartadas para otros pedidos). | Baja la cantidad, pásalo a otra sucursal o escribe 0 para quitarlo. |
| **El pedido debe conservar al menos un producto** | Pusiste 0 en todos los productos. | Si no hay nada que vender, cierra la ventana y toca **Rechazar**. |
| **El pedido ya tiene «___» en esa sucursal; ajusta la cantidad de esa línea** | Moviste un producto a una sucursal donde el pedido ya lo tiene. | Deja el producto en su sucursal y ajusta la cantidad de la otra línea. |
| **La sucursal ___ no está habilitada para pedidos online** | Esa sucursal dejó de vender online. | Elige otra sucursal o pide a un administrador que la active con **Vende online**, en **Configuración** → **Tienda online**. |
| **No hay sucursales online activas disponibles para este pedido.** | Ninguna sucursal a tu alcance vende online. | Pide a un administrador que active **Vende online** en tu sucursal. |
| **Sólo puedes asignar productos a tu sucursal** | Tu usuario pertenece a una sucursal e intentaste pasar un producto a otra. | Deja los productos de otras sucursales como están; los atiende esa sucursal. |
| **Este pedido no tiene productos de tu sucursal** | El pedido no tiene nada de tu sucursal. | Lo atiende la sucursal que corresponde. |
| **Solo se puede aceptar un pedido solicitado** · **Solo se puede rechazar un pedido solicitado** · **Solo se puede extender un pedido aceptado** · **Solo se puede cancelar un pedido aceptado** | Otra persona ya respondió ese pedido mientras lo tenías abierto. | Recarga la página para ver su estado actual. |
| **Las horas deben ser un número entero entre 1 y 168.** | Escribiste horas fuera de rango o con decimales. | Escribe un número entero entre 1 y 168. |
| **No autorizado para gestionar pedidos online.** | Tu rol sólo puede ver pedidos. | Pide a quien tenga permiso que lo atienda. |

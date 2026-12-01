---
titulo: Configurar la tienda online
modulo: Configuración
permiso: editar
roles: [Administrador, Super Admin]
orden: 5
opcional: true
funcion: tienda-online
resumen: Definir cuánto duran los apartados de los pedidos online, el WhatsApp de la tienda, los mensajes para los clientes y qué sucursales venden online.
---

# Configurar la tienda online

> Esta sección sólo aplica si {{empresa}} vende por su tienda online.

Los pedidos que llegan de la tienda online apartan productos en las sucursales mientras se
atienden, y el personal le escribe al cliente por WhatsApp con mensajes ya preparados. Aquí se
define cuánto duran esos apartados, cómo son esos mensajes y qué sucursales venden online. Cómo se
atiende cada pedido está en [Atender un pedido online](../pedidos-online/01-atender-pedido.md).

## Antes de empezar

- Para ver esta sección necesitas permiso de lectura en Configuración (por defecto, Administrador y
  Super Admin).
- Para cambiar los apartados, el WhatsApp y los mensajes necesitas permiso de edición en
  Configuración: por defecto, sólo Super Admin.
- Para activar o desactivar **Vende online** en una sucursal necesitas permiso de edición en
  Sucursales: por defecto, Administrador y Super Admin.

## Apartados, WhatsApp y mensajes

1. Abre **Configuración** y elige **Tienda online**. Verás **Apartados y mensajes**.

   <!-- captura: config-tienda-online | Sección Tienda online con apartados, WhatsApp, plantillas y sucursales -->

2. Define la duración de los apartados:
   - **Apartado corto (minutos)**: el tiempo que se reservan los productos mientras el personal
     revisa una solicitud nueva. Entre 5 y 240 minutos.
   - **Apartado firme (horas)**: el tiempo que se reservan después de aceptar el pedido, para que
     el cliente pague y se convierta en venta. Entre 1 y 168 horas (una semana).
3. En **WhatsApp de la tienda**, escribe el número de la tienda en formato internacional, con el
   +58 y sin espacios ni guiones (por ejemplo, +584141234567), o déjalo vacío. Es el número que la
   tienda online puede mostrar a los clientes.
4. En **Plantillas de WhatsApp**, revisa los cinco mensajes. Cada uno se usa en un momento del
   pedido:

   | Plantilla | Cuándo se usa |
   |---|---|
   | **Solicitud recibida** | Al confirmar que llegó la solicitud. |
   | **Pedido aceptado** | Al aceptar el pedido: lista los productos, el total y hasta cuándo quedan apartados. |
   | **Solicitud rechazada** | Al rechazar la solicitud. |
   | **Producto no disponible** | Cuando falta algún producto, para ofrecer una alternativa. |
   | **Pedido por vencer** | Para recordar al cliente que su apartado está por vencer. |

   Si una plantilla queda vacía, se usa el mensaje predeterminado, que ves escrito en gris dentro
   del recuadro. Para volver al predeterminado, toca **Restaurar predeterminada**. Cada mensaje
   admite hasta 1000 caracteres.

5. Toca **Guardar cambios**. Verás «Configuración de la tienda guardada.».

### Las variables de los mensajes

Dentro de un mensaje puedes escribir estas palabras entre llaves; al preparar el mensaje para un
pedido, el sistema las cambia por los datos de ese pedido:

| Variable | Se cambia por |
|---|---|
| `{nombre}` | El primer nombre del cliente. |
| `{numero}` | El número del pedido. |
| `{lineas}` | La lista de productos del pedido. |
| `{total}` | El total del pedido. |
| `{sucursales}` | De qué sucursales sale el pedido. |
| `{vence}` | La fecha y hora en que vence el apartado. |
| `{motivo}` | El motivo del rechazo, si se escribió uno. |

Escríbelas exactamente así, con las llaves y sin acentos. Una palabra entre llaves que no esté en
la lista queda tal cual en el mensaje.

## Qué sucursales venden online

En la tarjeta **Sucursales** aparece cada sucursal con el interruptor **Vende online**.

1. Activa **Vende online** en las sucursales cuyos productos deben aparecer en la tienda.
2. Se guarda al instante. Verás «Sucursal activada para venta online.» o «Venta online desactivada
   en la sucursal.».

Una sucursal marcada «Inactiva» no se puede activar para la venta online.

## Qué pasa después

- Los nuevos apartados usan las duraciones nuevas. Los pedidos que ya estaban en curso conservan
  su vencimiento.
- Los mensajes que se preparen desde ahora usan las plantillas nuevas.

## Problemas frecuentes

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| **El apartado corto debe estar entre 5 y 240 minutos** | El número está fuera del rango o tiene decimales. | Escribe un número entero entre 5 y 240. |
| **El apartado firme debe estar entre 1 y 168 horas** | El número está fuera del rango o tiene decimales. | Escribe un número entero entre 1 y 168. |
| «El WhatsApp de la tienda debe ir en formato +58…» | El número no empieza con + o tiene espacios, guiones o un 0 inicial. | Escríbelo como +584141234567. |
| **No tienes permiso para editar la configuración de la tienda online.** | Tu rol puede ver la sección, pero no cambiarla. | Pídeselo a un Super Admin. |
| **No tienes permiso para editar sucursales.** | Tu rol no puede activar la venta online en las sucursales. | Pídeselo a un administrador. |
| **No se pudo actualizar la sucursal. Comprueba que esté activa.** | La sucursal está inactiva. | No se puede activar para la venta online. |
| **No se pudo cargar la configuración de la tienda online.** | La sección no cargó. | Toca **Reintentar**. |

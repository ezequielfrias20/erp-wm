---
titulo: Problemas frecuentes en el punto de venta
modulo: Ventas
permiso: editar
roles: [Cajero, Vendedor, Gerente, Administrador, Super Admin]
orden: 7
opcional: false
resumen: Qué significa cada aviso del punto de venta y cómo resolverlo.
---

# Problemas frecuentes en el punto de venta

## Al cobrar

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| **El servidor no respondió a tiempo. Puedes volver a intentar el cobro.** | La conexión tardó demasiado. | Toca **Cobrar** otra vez. Es seguro: si la venta ya se había registrado, el sistema no la duplica. |
| **Se perdió la conexión con el servidor. Revisa tu internet e inténtalo de nuevo.** | No hay internet en el equipo. | Revisa la conexión y vuelve a tocar **Cobrar**. El ticket se conserva. |
| **Selecciona un cliente para cobrar la venta.** | Falta el cliente. | Se abre la ventana **Cliente**: búscalo o regístralo. |
| **Selecciona el vendedor de la venta.** | Falta el vendedor. | Elígelo en **Vendedor**. |
| **Ingresa el número de referencia de ___.** | El método elegido pide referencia. | Escribe el número en **N° de referencia**. |
| **El monto cobrado no coincide** | En un pago mixto, lo cobrado no suma el total. | **Regresar y revisar**, o continuar sólo con autorización. Ver [pago mixto](03-pago-mixto.md). |
| **No puedes registrar ventas en otra sucursal.** | Tu usuario pertenece a otra sucursal. | Vende desde tu sucursal o pide a un administrador que revise tu sucursal asignada. |
| **El vendedor seleccionado no es válido o está inactivo** | Ese vendedor fue desactivado. | Recarga la página y elige otro. |

## Productos y existencias

- **«Solo hay ___ en stock de …»**: no puedes vender más unidades de las que hay en la sucursal.
- **«… (___ apartados para pedidos online)»**: parte de las unidades están apartadas para pedidos
  de la tienda online y no se pueden vender en caja.
- **«No hay productos con stock en esta sucursal.»**: la búsqueda o los filtros no encuentran
  nada con existencias. Toca **Limpiar**, revisa la sucursal activa, o pide a Inventario que cargue
  las existencias.
- **Un producto no aparece**: el punto de venta sólo muestra productos con existencias en la
  sucursal activa. Revisa en **Inventario** si tiene unidades aquí.

## Cliente y vendedor

- **No aparezco en la lista de vendedores** o dice **«Sin vendedores»**: la lista muestra al
  personal activo cuyo rol puede registrar ventas. Pide a un administrador que revise tu rol y tu
  estado en **Usuarios**.
- **«Tu rol no tiene permiso para registrar clientes.»**: tu rol no puede registrar ventas ni
  clientes. Pide a un encargado que lo registre.

## Otros

- **Los montos en bolívares no coinciden con los de ayer**: se calculan con la tasa BCV del día,
  que se ve en la barra superior.
- **No encuentro mis borradores**: sólo se ven en el equipo y el navegador donde se guardaron. Ver
  [borradores](05-borradores.md).

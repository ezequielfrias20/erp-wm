---
titulo: Registrar y editar clientes
modulo: Clientes
permiso: editar
roles: [Vendedor, Gerente, Administrador, Super Admin]
orden: 2
opcional: false
resumen: Dar de alta un cliente, corregir sus datos, cambiar su segmento, agregar notas o eliminarlo.
---

# Registrar y editar clientes

Desde **Clientes** puedes dar de alta a un cliente con todos sus datos, corregirlos, asignarle un
segmento, dejar notas en su historial o eliminarlo.

## Antes de empezar

- Necesitas permiso para **editar clientes**. Por defecto lo tienen los roles Vendedor, Gerente,
  Administrador y Super Admin. Cajero e Inventario sólo pueden mirar: no ven **Nuevo cliente**,
  **Editar** ni el campo para agregar notas.
- **Para cobrar no hace falta este permiso.** Quien puede registrar ventas también puede dar de
  alta al cliente desde el punto de venta. Ver [Buscar o registrar al cliente](../ventas/02-cliente.md).
  Editar o eliminar un cliente sí exige este permiso.
- Si tu usuario pertenece a una sucursal, sólo puedes registrar, editar y eliminar clientes de esa
  sucursal.

## Registrar un cliente nuevo

1. En **Clientes**, toca **Nuevo cliente** (arriba a la derecha).

   <!-- captura: clientes-nuevo | Ventana Nuevo cliente con los campos vacíos -->

2. Completa los datos:
   - **Nombre** (obligatorio).
   - **Correo** y **Teléfono** (opcionales). El correo debe tener formato de correo
     (nombre@dominio).
   - **Documento (V/J)**: la cédula o el RIF, por ejemplo `V-12345678` o `J-12345678-9`. Escríbelo
     siempre con el mismo formato: así lo encuentran en el punto de venta.
   - **Ciudad**.
   - **Segmento**: **VIP**, **Frecuente**, **Nuevo** o **Inactivo**. Viene en **Nuevo**.
   - **Sucursal**: dónde queda registrado el cliente. Si tu usuario pertenece a una sucursal, se
     guarda en la tuya aunque elijas otra cosa. Si la dejas en **Sin asignar**, el cliente sólo se
     ve con **Todas las sucursales** y no aparece al buscarlo por nombre en el punto de venta de una sucursal.
   - **Notas**: un comentario fijo sobre el cliente (por ejemplo, tallas o preferencias).

3. Toca **Guardar**. La ventana se cierra y el cliente aparece en la lista. En su historial queda
   «Cliente registrado».

## Editar un cliente

1. Abre la ficha del cliente (búscalo en la lista y tócalo). Ver
   [Consultar clientes y su historial](01-consultar-clientes.md).
2. Toca **Editar**. Se abre **Editar cliente** con sus datos.

   <!-- captura: clientes-editar | Ventana Editar cliente con los datos cargados y los botones Eliminar, Cancelar y Guardar -->

3. Cambia lo que haga falta. Aquí es donde se cambia el **Segmento**: no cambia solo con las
   compras.
4. Toca **Guardar**. Para salir sin cambiar nada, toca **Cancelar**.

## Agregar una nota al historial

1. En la ficha del cliente, baja hasta **Notas**.
2. Escribe en **Agregar una nota al historial…** y toca **Agregar** (o pulsa Enter).
3. Verás el aviso **Nota agregada**. La nota aparece en **Historial de compras** con la fecha, no
   en el recuadro **Notas**: ese recuadro muestra sólo la nota fija que se escribe con **Editar**.

Las notas del historial no se pueden editar ni borrar.

## Eliminar un cliente

1. Abre la ficha del cliente y toca **Editar**.
2. Toca **Eliminar** (abajo a la izquierda) y confirma en «¿Eliminar al cliente ___?».
3. Verás **Cliente eliminado** y la ventana se cierra.

Eliminar no se puede deshacer: se borran el cliente y todo su historial. Sus ventas siguen
registradas, pero quedan sin cliente. Si sólo dejó de comprar, es mejor pasarlo al segmento
**Inactivo**.

## Problemas frecuentes

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| **El nombre es obligatorio.** | Dejaste el **Nombre** vacío. | Escribe el nombre y vuelve a tocar **Guardar**. |
| **No puedes modificar clientes de otra sucursal.** | El cliente está registrado en una sucursal distinta a la tuya. | Pide el cambio a alguien de esa sucursal o a un administrador. |
| **No puedes eliminar clientes de otra sucursal.** | Igual que el anterior, al eliminar. | Pide a alguien de esa sucursal o a un administrador que lo elimine. |
| **No puedes agregar notas a clientes de otra sucursal.** | Igual que el anterior, al agregar una nota. | Pide a alguien de esa sucursal que la agregue. |
| **Ese cliente ya no existe. Recarga la página.** | Otra persona eliminó al cliente mientras lo editabas. | Recarga la página. |
| No ves **Nuevo cliente** ni **Editar** | Tu rol sólo puede ver clientes. | Registra al cliente desde el punto de venta o pide el cambio a quien tenga permiso. |

## Consejos

- Antes de registrar, busca al cliente por nombre y por cédula en la lista. El sistema no impide
  registrar dos veces la misma cédula.
- **Nueva venta**, en la ficha del cliente, abre el punto de venta vacío: ahí tienes que elegir al
  cliente con **Selecciona un cliente**.

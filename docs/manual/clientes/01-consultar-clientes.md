---
titulo: Consultar clientes y su historial
modulo: Clientes
permiso: ver
roles: [Cajero, Vendedor, Inventario, Gerente, Administrador, Super Admin]
orden: 1
opcional: false
resumen: Buscar a un cliente, filtrarlo por segmento y ver cuánto ha comprado, su historial y sus datos de contacto.
---

# Consultar clientes y su historial

En **Clientes** está la lista de clientes de la sucursal con lo que ha gastado cada uno, su
historial de compras, sus productos favoritos y sus datos de contacto. Sirve para conocer al
cliente antes de atenderlo o para ubicar sus datos.

## Antes de empezar

- Necesitas permiso para **ver clientes**. Por defecto lo tienen todos los roles: Cajero,
  Vendedor, Inventario, Gerente, Administrador y Super Admin.
- **Revisa la sucursal.** La lista muestra sólo los clientes de la sucursal activa.
  - Si tu usuario pertenece a una sucursal, siempre ves los clientes de la tuya.
  - Si puedes ver varias, elige la sucursal en el selector de la barra superior. Con **Todas las
    sucursales** ves a todos los clientes, también los que no tienen sucursal asignada.
- Desde aquí sólo se consulta. Para dar de alta, editar o agregar notas ver
  [Registrar y editar clientes](02-crear-y-editar.md). Para elegir al cliente de una venta ver
  [Buscar o registrar al cliente](../ventas/02-cliente.md).

## Pasos

1. En el menú lateral, entra en **Clientes**. Arriba verás cuántos hay: «___ clientes
   registrados».

   <!-- captura: clientes-pantalla | Pantalla de Clientes con los indicadores arriba, la lista a la izquierda y la ficha del cliente a la derecha -->

2. **Mira los indicadores** de la parte superior. Se calculan con todos los clientes de la lista:
   - **Clientes activos**: los que no están en el segmento Inactivo.
   - **LTV promedio**: lo que ha gastado, en promedio, cada cliente.
   - **Ticket promedio**: el monto promedio de una compra, contando sólo a los clientes que ya
     compraron.
   - **Frecuencia**: cuántas compras ha hecho, en promedio, cada cliente.

3. **Busca al cliente.** Escribe en **Buscar por nombre, cédula o teléfono…**. La cédula y el
   teléfono se encuentran aunque los escribas sin guiones ni puntos (por ejemplo `12345678` o
   `04121234567`). La lista está ordenada de quien más ha gastado a quien menos.

4. **Filtra por segmento** con los botones de debajo del buscador: **Todos**, **VIP**,
   **Frecuente**, **Nuevo** e **Inactivo**. Si no hay coincidencias verás «Ningún cliente coincide
   con la búsqueda.» o, sin búsqueda, «Sin clientes en este segmento.».

5. **Toca al cliente** en la lista para abrir su ficha. Al entrar se abre la del cliente que más
   ha gastado. En el celular la ficha aparece debajo de la lista: baja para verla.

## Qué muestra la ficha

- **Encabezado:** el nombre, su segmento y «Cliente desde ___ · sucursal ___».
- **Total gastado:** la suma de sus compras, en dólares y en bolívares a la tasa del día. No cuenta
  las ventas anuladas ni reembolsadas.
- **Ticket promedio:** lo que gasta por compra y, debajo, cuántas órdenes lleva.
- **Frecuencia:** cuántas compras hace al mes desde que es cliente.
- **Lifetime Value:** una proyección calculada a partir del total gastado («proyectado»). Tómala
  como referencia, no como una cifra real.

  <!-- captura: clientes-ficha | Ficha de un cliente con total gastado, ticket promedio y frecuencia -->

- **Historial de compras:** todo lo que ha pasado con el cliente, del más reciente al más antiguo.
  Cada venta aparece como «Compra FAC-…» con el método de pago, la cantidad de artículos y el
  monto. También salen el alta del cliente («Cliente registrado») y las notas que se agregaron
  («Nota agregada»). Si no hay nada: «Sin movimientos registrados.».
- **Contacto:** correo, teléfono, documento y ciudad. Un guion (—) indica que el dato falta.
- **Productos favoritos:** los tres productos que más unidades ha comprado. Si no ha comprado:
  «Sin compras aún.».
- **Notas:** la nota fija del cliente, si se escribió al registrarlo o editarlo.

## Los segmentos

Cada cliente tiene un segmento: **VIP**, **Frecuente**, **Nuevo** o **Inactivo**. Todo cliente
nuevo entra como **Nuevo**. **El segmento no cambia solo** con las compras: lo asigna a mano
quien tenga permiso para editar clientes. Ver
[Registrar y editar clientes](02-crear-y-editar.md).

## Consejos

- Si no encuentras a un cliente, revisa la sucursal activa: puede estar registrado en otra.
- Una venta anulada o reembolsada deja de sumar en **Total gastado**, pero su «Compra FAC-…» sigue
  en el historial.

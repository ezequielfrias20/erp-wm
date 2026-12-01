---
titulo: Consultar las existencias
modulo: Inventario
permiso: ver
roles: [Vendedor, Inventario, Gerente, Administrador, Super Admin]
orden: 1
opcional: false
resumen: Ver cuántas unidades hay de cada producto en cada sucursal, cuáles están bajo el mínimo o agotadas y cuántas están apartadas para pedidos online.
---

# Consultar las existencias

La pantalla de inventario muestra, para cada variante (producto + talla + color) y cada sucursal,
cuántas unidades hay, el mínimo que se quiere tener y si está en stock, con stock bajo o agotada.
Sirve para revisar qué reponer y para saber qué se puede vender.

## Antes de empezar

- Necesitas permiso para ver el inventario. Por defecto lo tienen los roles Vendedor,
  Inventario, Gerente, Administrador y Super Admin. El rol Cajero no entra en este módulo.
- **Revisa la sucursal activa.** La lista muestra las existencias de la sucursal elegida en la
  barra superior. Con **Todas las sucursales** verás una fila por cada sucursal donde haya
  registro. Si tu usuario pertenece a una sucursal, sólo verás la tuya. Ver
  [Conocer la pantalla y cambiar de sucursal](../primeros-pasos/03-conocer-la-pantalla.md).

## Pasos

1. En el menú lateral, entra en **Inventario**.

   <!-- captura: inventario-lista | Pantalla de inventario con las tarjetas de resumen, las pestañas, los filtros y la tabla -->

2. **Mira el resumen de arriba.** Debajo del título se lee cuántos registros ves de cuántos hay,
   la sucursal y el **valor visible** (lo que cuestan, a precio de costo, las unidades que estás
   viendo). Las tarjetas muestran:
   - **Valor del inventario**: el costo de todas las unidades de la sucursal.
   - **Stock bajo**: cuántos registros están por debajo de su mínimo.
   - **Agotados**: cuántos registros tienen 0 unidades.
   - **SKUs activos**: cuántos registros hay en total.

3. **Elige una pestaña.** Cada una acota la lista:
   - **Todos los productos**: todo el inventario.
   - **Stock bajo**: sólo lo que está por debajo del mínimo.
   - **Agotados**: sólo lo que tiene 0 unidades.
   - **Más vendidos**: actualmente ordena por mayor stock, no por ventas.

4. **Busca.** Escribe en **Buscar por nombre, SKU, talla, color, modelo…**. También encuentra
   productos por su código anterior (si lo tenía), por categoría, marca, sucursal o estado.
   Para acotar más, usa los filtros **Categoría**, **Marca**, **Talla** y **Color**.
   **Limpiar** quita la búsqueda y los filtros (la pestaña elegida se mantiene).

5. **Lee la tabla.** Cada fila es una variante en una sucursal:
   - **Producto**: nombre, foto (o iniciales) y SKU.
   - **Stock**: las unidades que hay, seguidas del mínimo y de lo reservado
     («___ / ___ mín · ___ res»). La barra de color se llena según qué tan cerca está
     del mínimo: verde si está bien, ámbar si está por debajo, roja si está agotado.
   - **Apartado online**: unidades apartadas para pedidos de la tienda online. Ver más abajo.
   - **Costo** y **Precio**: en dólares.
   - **Sucursal** y **Estado**.

   <!-- captura: inventario-fila-stock | Detalle de una fila con la barra de stock, el apartado online y el estado -->

6. Si la lista es larga, usa la paginación al pie de la tabla para cambiar de página o elegir
   cuántas filas ver.

## Cómo se calcula el estado

| Estado | Cuándo aparece |
|---|---|
| **En stock** | Hay unidades y no están por debajo del mínimo. |
| **Stock bajo** | Hay menos unidades que el mínimo. Si el mínimo es 0, nunca aparece. |
| **Agotado** | Hay exactamente 0 unidades. |

El mínimo se define por variante y sucursal al ajustar el inventario. Ver
[Ajustar existencias a mano](02-ajustar-existencias.md).

## Apartados para pedidos online

Si {{empresa}} vende por la tienda online, los pedidos que llegan apartan unidades mientras se
atienden. La columna **Apartado online** muestra cuántas unidades de esa variante están apartadas
en esa sucursal (en ámbar); si no hay ninguna, verás «—».

- Las unidades apartadas siguen contando en **Stock**: no se restan de la existencia.
- El punto de venta sí las descuenta: sólo deja vender lo que queda libre. Por ejemplo, con 5 en
  stock y 2 apartadas, en Ventas aparecen 3 disponibles.
- El apartado se libera solo cuando el pedido vence, se rechaza o se cancela, y se convierte en
  venta cuando el pedido se cobra. Ver [Atender un pedido online](../pedidos-online/01-atender-pedido.md).

## El aviso de stock bajo en el menú

- Junto a **Inventario**, en el menú lateral, aparece un número en ámbar: cuántos registros de la
  sucursal activa están por debajo de su mínimo (sin contar los agotados). Si no hay ninguno, no
  se muestra. Con el menú contraído no se ve.
- En la campana de la barra superior aparece **Stock crítico** con «___ bajo el mínimo · ___
  agotados» cuando hay alguno de los dos.

## Qué pasa después

- Cada venta descuenta sola las unidades de la sucursal donde se cobró.
- Para corregir una cantidad o fijar el mínimo, ver
  [Ajustar existencias a mano](02-ajustar-existencias.md). Para cargar muchas a la vez, ver
  [Cargar existencias por Excel](03-carga-masiva.md).
- Para crear productos, variantes o subir fotos, ver el capítulo [Productos](../productos/).

## Problemas frecuentes

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| **No hay productos en esta vista.** | Ninguna fila cumple la pestaña, la búsqueda o los filtros, o la sucursal no tiene inventario registrado. | Toca **Limpiar**, vuelve a **Todos los productos** o revisa la sucursal activa. |
| Un producto existe pero no aparece en la lista. | Nunca se le registró inventario en esa sucursal. | Pide a quien tenga permiso que lo agregue con **Agregar inventario**. Ver [Ajustar existencias a mano](02-ajustar-existencias.md). |
| En Ventas aparecen menos unidades que en Inventario. | Hay unidades apartadas para pedidos online. | Revisa la columna **Apartado online** y los pedidos pendientes. |
| No ves los botones para agregar, ajustar o importar. | Tu rol sólo puede ver el inventario. | Pide el cambio a quien tenga permiso de edición en Inventario. |

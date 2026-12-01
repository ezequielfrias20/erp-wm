---
titulo: Consultar productos y el catálogo
modulo: Productos
permiso: ver
roles: [Vendedor, Inventario, Gerente, Administrador, Super Admin]
orden: 1
opcional: false
resumen: Buscar productos, filtrarlos, ver su ficha y recorrer el catálogo con fotos.
---

# Consultar productos y el catálogo

En **Productos** está la lista de todo lo que vende {{empresa}}: cada producto con sus variantes
(colores y tallas u opciones), su precio, su stock y su estado. Desde ahí también se abre el
**Catálogo**, una vista con fotos pensada para mostrar los productos.

## Antes de empezar

- Necesitas permiso para **ver productos**. Por defecto lo tienen los roles Vendedor, Inventario,
  Gerente, Administrador y Super Admin. El rol Cajero no ve este módulo.
- Con permiso sólo de lectura puedes buscar y abrir cualquier producto, pero no ves **Nuevo
  producto** ni los botones de carga masiva, y la ficha del producto no se puede modificar.
- **La columna Stock depende de la sucursal.** Muestra las existencias de la sucursal elegida en
  la barra superior; con **Todas las sucursales** muestra el total de todas.

## Buscar un producto

1. En el menú lateral, entra en **Productos**.

   <!-- captura: productos-lista | Lista de productos con buscador, filtros y columnas Producto, Categoría, Marca, Variantes, Precio, Stock y Estado -->

2. Escribe en **Buscar por nombre, talla, color, marca o categoría…**. También encuentra el
   producto por el SKU de cualquiera de sus variantes.
3. Para acotar la lista usa los filtros: **Departamento**, **Categoría**, **Marca**, **Línea**,
   **Talla / opción** y **Color**. Al elegir un departamento, **Categoría** sólo muestra las de
   ese departamento; al elegir una marca, **Línea** sólo muestra las de esa marca.
4. **Limpiar** quita la búsqueda y todos los filtros a la vez.

Arriba, junto al título, verás cuántos productos coinciden: «___ de ___ productos en catálogo».
Si no hay ninguno, la lista dice **No hay productos que coincidan.**

## Qué muestra cada fila

- **Producto**: la foto principal (o las iniciales si no tiene foto), el nombre y cuántas
  variantes tiene. Si al producto le faltan datos para la tienda online aparece una etiqueta
  amarilla «___ pendientes». Ver [Dejar un producto listo para la tienda](04-listo-para-tienda.md).
- **Variantes**: algunas tallas u opciones y colores; «+___» indica cuántos más hay.
- **Precio**: el precio de venta en dólares. Si las variantes tienen precios distintos se muestra
  el rango (el más bajo y el más alto).
- **Estado**: **Activo** o **Inactivo**.

## Ver sólo lo que falta completar

Dos botones de la barra de filtros ayudan a ordenar el catálogo:

- **Incompletos (___)**: productos activos a los que les falta algún dato obligatorio para la
  tienda online (categoría, marca, descripción, una característica, un precio, etc.).
- **Faltan fotos (___)**: productos activos a los que les falta alguna foto recomendada.

El número entre paréntesis es cuántos hay. Toca el botón para activarlo y otra vez para
quitarlo. Los productos inactivos no cuentan en ninguno de los dos.

## Abrir la ficha de un producto

Toca el nombre del producto (o la flecha al final de la fila). Se abre su ficha con fotos,
información, variantes, precios, clasificación y existencias por sucursal. Si tu usuario
pertenece a una sucursal, en la ficha sólo ves el stock de la tuya.

Para modificarla necesitas permiso de edición. Ver [Crear y editar un producto](02-crear-y-editar.md).

## Recorrer el catálogo con fotos

1. En **Productos**, toca **Ver catálogo**.

   <!-- captura: productos-catalogo | Catálogo con el árbol de categorías a la izquierda y tarjetas de productos con foto, precio y colores -->

2. A la izquierda está el árbol de **Categorías**: **Todo**, cada departamento y, dentro, sus
   categorías, con cuántos productos tiene cada una. Los productos de un departamento que no
   tienen una categoría activa dentro de él aparecen en **Sin categoría**; los que no tienen
   ninguna clasificación, en **Sin departamento**.
3. Arriba puedes buscar con **Buscar por nombre o marca…**, filtrar con **Todas las marcas** y
   activar **Sólo listos para tienda**.
4. Toca una tarjeta para ver el detalle: fotos por color (toca un color para ver las suyas),
   **Colores y opciones**, **Descripción**, **Ficha técnica** y **Características**. Si le falta
   algo para la tienda online lo verás en **Qué le falta para la tienda**.
5. **Editar producto** abre la ficha del producto. Para volver a la lista toca **Productos**.

El catálogo sólo muestra productos activos.

## Consejos

- Las categorías, marcas, líneas, colores y tallas que ves en los filtros se administran en
  Configuración → Catálogo, con permiso de Inventario. Ver [Configuración](../configuracion/).

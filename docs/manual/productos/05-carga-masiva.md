---
titulo: Carga masiva de productos por Excel
modulo: Productos
permiso: editar
roles: [Inventario, Gerente, Administrador, Super Admin]
orden: 5
opcional: false
resumen: Descargar la plantilla, cargar muchos productos y variantes desde Excel y exportar el catálogo.
---

# Carga masiva de productos por Excel

Para dar de alta muchos productos a la vez, o actualizar precios en lote, puedes trabajar en una
hoja de Excel y subirla. También puedes exportar el catálogo completo.

## Antes de empezar

- Necesitas permiso para **editar productos**. Por defecto lo tienen los roles Inventario,
  Gerente, Administrador y Super Admin. Los botones **Plantilla**, **Importar** y **Exportar**
  sólo aparecen con ese permiso.
- **Las categorías, marcas, colores y tallas deben existir antes.** La plantilla trae listas
  desplegables con lo que hay en el sistema. Se administran en Configuración → Catálogo. Ver
  [Configuración](../configuracion/).
- **La carga masiva no reemplaza al editor.** Por Excel se cargan los datos básicos (nombre,
  categoría, marca, IVA, descripción, precios y SKU). Las fotos, la línea, las características y
  la ficha técnica se completan en la ficha de cada producto.
- Las existencias **no** se cargan aquí, sino en el módulo Inventario, que tiene su propia
  plantilla. Ver [Inventario](../inventario/).

## Descargar la plantilla

1. En **Productos**, toca **Plantilla**. Se descarga `plantilla-productos.xlsx`.
2. El archivo tiene dos hojas:

   **Hoja Productos** (una fila por producto):

   | Columna | Qué poner |
   |---|---|
   | Nombre | Obligatorio. Es lo que une el producto con sus variantes. |
   | Categoría | Elígela de la lista. La lista trae también los departamentos: elige la categoría, no el departamento. |
   | Marca | Elígela de la lista. |
   | % IVA | Si la dejas vacía, queda en 16. |
   | Visible en catálogo | **Sí** o **No**. Si la dejas vacía, queda en Sí. |
   | Descripción | Texto libre. |

   **Hoja Variantes** (una fila por variante):

   | Columna | Qué poner |
   |---|---|
   | Producto | El **Nombre** del producto, escrito igual que en la hoja Productos. |
   | Talla | Elígela de la lista. |
   | Color | Elígelo de la lista. |
   | Precio (USD) | Precio de venta. Vacío = 0. |
   | Costo (USD) | Costo. Vacío = 0. |
   | SKU (opcional) | Déjalo vacío para que el sistema lo genere. |
   | Código de barras | Opcional. |

No cambies el nombre de las hojas ni de las columnas: el sistema las busca por nombre.

## Importar

1. Llena la plantilla y guárdala como `.xlsx`.
2. En **Productos**, toca **Importar**. Se abre **Importar productos**.

   <!-- captura: productos-importar | Ventana Importar productos con el archivo elegido y el resumen del resultado -->

3. Elige el archivo y toca **Importar**. Espera a que termine.
4. Revisa el resultado:
   - Un aviso con cuántos productos y variantes se crearon, por ejemplo «___ producto(s) y ___
     variante(s) creadas».
   - Un recuadro verde con los productos y variantes nuevos y actualizados, y cuántas filas se
     omitieron.
   - Si hubo problemas, un recuadro amarillo con «___ aviso(s):» y la lista de filas con error.
     Las filas sin error sí se cargan.
5. Toca **Cerrar**.

## Cómo decide si crea o actualiza

- **Productos:** si ya existe un producto con el mismo nombre (sin importar mayúsculas), lo
  actualiza; si no, lo crea.
- **Variantes:** si el producto ya tiene una variante con la misma talla y el mismo color, la
  actualiza (precio, costo y código de barras); si no, la crea.

**Cuidado al actualizar:** cada fila de la hoja Productos reemplaza todos los datos de ese
producto. Si dejas vacía la categoría, la marca o la descripción, se borran; si dejas vacío el
IVA, vuelve a 16, y si dejas vacía **Visible en catálogo**, vuelve a Sí. Para actualizar, parte
siempre de un archivo exportado.

## Después de importar

Las variantes que entran por Excel guardan la talla y el color como texto, sin enlazarlos con los
colores y tallas del catálogo. En la ficha del producto aparecen en el grupo **Sin color** y sin
talla. Para enlazarlas y poder subir fotos por color:

1. Abre el producto y, en **Variantes**, toca el lápiz de cada variante.
2. Elige el **Color** y la talla u opción en las listas y toca **Guardar**.

Revisa también el indicador de la tienda online: un producto importado suele quedar
**Incompleto** hasta que completas lo que falta. Ver
[Dejar un producto listo para la tienda](04-listo-para-tienda.md).

## Exportar el catálogo

Toca **Exportar**. Se descarga `productos-AAAA-MM-DD.xlsx` (con la fecha del día) con la misma estructura de la plantilla y todos los
productos y variantes actuales. Sirve como respaldo y como punto de partida para actualizar
precios en lote.

## Problemas frecuentes

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| **El archivo no tiene filas en 'Productos' ni 'Variantes'.** | Las hojas están vacías o se les cambió el nombre. | Usa la plantilla sin renombrar las hojas y llena al menos una fila. |
| **No se pudo leer el archivo. ¿Es la plantilla .xlsx?** | El archivo no es un `.xlsx` válido (por ejemplo, un `.xls` viejo o un `.csv`). | En Excel, guárdalo con formato .xlsx y vuelve a importarlo. |
| «Categoría no encontrada: ___» | La categoría escrita no existe en el sistema. El producto se carga sin categoría. | Corrige la celda eligiendo de la lista, o crea la categoría en Configuración → Catálogo, y vuelve a importar. |
| «Marca no encontrada: ___» | La marca escrita no existe. El producto se carga sin marca. | Igual que la categoría. |
| «Variante omitida: producto no encontrado ___» | El **Producto** de la hoja Variantes no coincide con ningún nombre. | Escríbelo exactamente igual que en la hoja Productos. |
| **No se pudo generar la plantilla.** / **No se pudo exportar.** | Falló la descarga. | Recarga la página e inténtalo de nuevo. |
| **No tienes permiso para editar productos.** | Tu rol sólo puede ver productos. | Pide la carga a quien tenga permiso. |

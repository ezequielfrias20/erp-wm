---
titulo: Ajustar existencias a mano
modulo: Inventario
permiso: editar
roles: [Inventario, Gerente, Administrador, Super Admin]
orden: 2
opcional: false
resumen: Registrar el inventario de una variante en una sucursal, corregir la cantidad después de un conteo y fijar el mínimo.
---

# Ajustar existencias a mano

Hay dos formas de tocar el inventario una por una:

- **Agregar inventario**: para una variante que todavía no tiene registro en esa sucursal (por
  ejemplo, un producto nuevo o una talla que llega por primera vez).
- **Ajustar inventario**: para corregir una fila que ya está en la lista (después de un conteo,
  una mercancía que llegó o una pieza dañada) y para cambiar su mínimo.

En los dos casos escribes la cantidad final que debe quedar, no cuánto sumar o restar.

## Antes de empezar

- Necesitas permiso para editar el inventario. Por defecto lo tienen los roles Inventario,
  Gerente, Administrador y Super Admin. Con permiso de solo lectura no ves estos botones.
- La variante (producto + talla + color) debe existir. Si no existe, créala primero en
  [Productos](../productos/).
- **Revisa la sucursal activa.** Si tu usuario pertenece a una sucursal, sólo puedes registrar y
  ajustar el inventario de la tuya.
- **Ten el conteo a mano.** El sistema guarda lo que escribas; no compara con lo anterior.

## Registrar una variante en una sucursal

1. En **Inventario**, toca **Agregar inventario** (arriba a la derecha).

   <!-- captura: inventario-agregar | Diálogo Agregar inventario con la búsqueda de producto, la sucursal y las cantidades -->

2. **Busca la variante.** En **Producto o SKU** escribe parte del nombre, el SKU (también el
   anterior), la talla o el color. Mientras se carga verás «Cargando catálogo…». La lista muestra
   las primeras 12 coincidencias; si no ves la que buscas, escribe algo más preciso.
3. **Toca la variante en la lista.** Debajo de las cantidades aparece un recuadro con su nombre,
   SKU, talla y color: confírmalo.
4. Elige la **Sucursal**.
5. Escribe el **Stock inicial** (las unidades que hay), el **Reservado** y el **Mínimo**.
   - **Mínimo**: por debajo de esta cantidad la fila pasa a **Stock bajo**. Con 0 nunca avisa.
   - **Reservado**: es sólo una anotación. No descuenta unidades del punto de venta ni de la
     tienda online.
6. Toca **Guardar inventario**. Verás «Inventario registrado» y la fila aparece en la lista.

Si esa variante ya tiene registro en esa sucursal, verás "Ese producto ya tiene inventario en esta sucursal. Usa «Ajustar inventario» para cambiarlo.". Sus cantidades se conservan.

## Corregir una fila de la lista

1. En **Inventario**, busca la fila (producto y sucursal). Usa la búsqueda o los filtros si hace
   falta. Ver [Consultar las existencias](01-consultar-existencias.md).
2. Toca el lápiz al final de la fila. Se abre **Ajustar inventario** con el producto, el SKU y
   la sucursal arriba.

   <!-- captura: inventario-ajustar | Diálogo Ajustar inventario con los campos Stock, Reservado y Mínimo -->

3. Cambia lo que necesites:
   - **Stock**: escribe la cantidad que hay ahora en la sucursal, no la diferencia. Por ejemplo,
     si había 10 y llegaron 6, escribe 16.
   - **Reservado**: anotación, como en el alta.
   - **Mínimo**: el nivel por debajo del cual quieres que avise.
4. Toca **Guardar**. Verás «Inventario actualizado», el diálogo se cierra y la fila muestra los valores nuevos.

## Qué pasa después

- El estado de la fila (**En stock**, **Stock bajo**, **Agotado**), las tarjetas de resumen y el
  número del menú se recalculan.
- El punto de venta usa la cantidad nueva desde que se vuelve a cargar.
- Cada alta y cada ajuste queda registrado, con el SKU y las unidades, en la sección **Auditoría** de Configuración (para quien tenga acceso a ella).

## Problemas frecuentes

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| **No hay variantes activas. Crea una variante/SKU desde Productos.** | No hay ninguna variante activa en el catálogo. | Crea el producto y sus variantes en [Productos](../productos/). |
| **No hay variantes que coincidan.** | Lo que escribiste no coincide con ninguna variante activa. | Revisa la escritura o busca por SKU. Si la variante está desactivada, no aparece. |
| **No se pudo cargar el catálogo de variantes.** | Falló la carga de la lista (por ejemplo, por la conexión). | Cierra el diálogo y ábrelo de nuevo. |
| **Guardar inventario** no se puede tocar. | Falta elegir la variante o la sucursal. | Toca una variante de la lista (no basta con escribirla) y elige la sucursal. |
| **Selecciona un producto.** | Se envió el formulario sin una variante elegida. | Toca la variante en la lista antes de guardar. |
| **No puedes crear inventario en otra sucursal.** | Tu usuario pertenece a una sucursal y elegiste otra. | Registra sólo en tu sucursal o pide ayuda a un administrador. |
| **No puedes modificar inventario de otra sucursal.** | Intentaste ajustar una fila de otra sucursal. | Pide el ajuste a alguien de esa sucursal. |
| **No tienes permiso para editar inventario.** | Tu rol sólo puede ver el inventario. | Pide el ajuste a quien tenga permiso. |
| **Debes iniciar sesión.** | La sesión venció. | Vuelve a entrar y repite el cambio. |

Stock, reservado y mínimo deben ser enteros de 0 en adelante. Si envías negativos, decimales
o valores no numéricos, verás «Las cantidades deben ser números enteros mayores o iguales a 0.».

---
titulo: Crear y editar un producto
modulo: Productos
permiso: editar
roles: [Inventario, Gerente, Administrador, Super Admin]
orden: 2
opcional: false
resumen: Dar de alta un producto, clasificarlo, crear sus variantes con color, talla, SKU, precio y costo, desactivarlo o eliminarlo.
---

# Crear y editar un producto

Un **producto** es el artículo tal como lo conoce el cliente (por ejemplo, una bata de laboratorio).
Sus **variantes** son cada combinación que se vende y se cuenta por separado: un color con una
talla u opción. Cada variante tiene su propio SKU, precio, costo y stock.

## Antes de empezar

- Necesitas permiso para **editar productos**. Por defecto lo tienen los roles Inventario,
  Gerente, Administrador y Super Admin. El rol Vendedor sólo puede mirar.
- **Las categorías, marcas, líneas, colores, tallas y características ya deben existir.** Se
  crean en Configuración → Catálogo, con permiso de Inventario. Ver
  [Configuración](../configuracion/). Si no encuentras un color o una talla en las listas,
  pídele a quien administra el catálogo que lo agregue.
- La categoría decide qué pide cada variante: si el color es obligatorio y qué opción lleva
  (por ejemplo, talla). Por eso se elige primero.

## Crear un producto nuevo

1. En **Productos**, toca **Nuevo producto** (arriba a la derecha).

   <!-- captura: productos-nuevo | Ventana Nuevo producto con Nombre del producto, Categoría y Marca -->

2. Completa los tres datos, todos obligatorios:
   - **Nombre del producto**.
   - **Categoría**: la lista está agrupada por departamento; elige la categoría de dentro.
   - **Marca**.
3. Toca **Crear y editar**. Se abre la ficha del producto para que termines de completarlo.

El producto nuevo todavía no tiene descripción ni variantes, así que aparece como
**Incompleto** hasta que los agregues.

## Completar la ficha del producto

<!-- captura: productos-ficha | Ficha del producto con Colores y fotos, Información y Variantes a la izquierda y Estado, Precios, Clasificación e Inventario a la derecha -->

**Importante:** **Guardar cambios** (arriba a la derecha) guarda la información, el estado y la
clasificación. Las variantes y las fotos se guardan solas, cada una al confirmar su propia
ventana. Verás el aviso **Producto guardado**.

### Información

- **Nombre del producto** y **Descripción**. La descripción es obligatoria para la tienda online.
- **Ficha técnica**: datos adicionales en pares de etiqueta y valor (por ejemplo, la etiqueta Tela con
  el valor Antifluido). Toca **Agregar** para sumar una fila; con las flechas cambias el orden y con la
  papelera la quitas. Si escribes un valor sin etiqueta verás **Falta la etiqueta**: si guardas
  así, esa fila se descarta.

### Clasificación

1. **Categoría**: puedes cambiarla. Si lo haces verás «Al guardar, se quitarán las
   características que no correspondan a esta categoría.»
2. **Marca**. Si la marca tiene líneas o modelos, aparece **Línea**; si cambias la marca, la
   línea se borra y hay que elegirla de nuevo.
3. **Características**: aparecen según la categoría (por ejemplo, tipo de tela o género). Las
   que tienen un asterisco rojo son obligatorias para la tienda online. Algunas permiten marcar
   varios valores.
4. **Etiquetas (separadas por coma)**: palabras libres para describir el producto.
5. Toca **Guardar cambios**.

Si un producto tiene una categoría, marca o línea que luego se desactivó, la lista muestra
«Actual (no asignable)» o «Actual (inactiva)». Puedes dejarla así: guardar otros cambios no la
borra.

### Estado

- **Activo**: apágalo cuando el producto se descontinúe. Un producto inactivo no se publica en
  la tienda online ni en el punto de venta, no sale en el catálogo con fotos y no cuenta en **Incompletos** ni en
  **Faltan fotos**.
- **Visible en catálogo**: apágalo para que el producto no se publique en la tienda online
  aunque esté activo y completo.

Después de cambiar un interruptor, toca **Guardar cambios**.

### Precios e inventario

- **Precios** es un resumen calculado de las variantes: **Precio de venta** (o el rango),
  **Costo promedio**, **Margen** e **Impuesto (IVA)**. No se edita aquí: los precios y costos se
  cambian en cada variante. El IVA del producto sólo se cambia por carga masiva. Ver
  [Carga masiva de productos por Excel](05-carga-masiva.md).
- **Inventario** muestra las unidades por sucursal. Las existencias se ajustan en el módulo
  Inventario. Ver [Inventario](../inventario/).

## Agregar una variante

1. En **Variantes**, toca **Agregar**. Se abre **Nueva variante**.

   Si en lugar de los botones ves «Elige y guarda la categoría para crear variantes», primero
   elige la categoría en **Clasificación** y toca **Guardar cambios**.

   <!-- captura: productos-variante-nueva | Ventana Nueva variante con color, talla, SKU, precio, costo y stock inicial -->

2. **Color**: escribe en **Buscar color** para filtrar la lista y elige uno. Si el color lleva
   asterisco, es obligatorio en esta categoría.
3. La **opción** de la categoría (por ejemplo, talla): elige un valor. Si la categoría no tiene
   opción, este campo no aparece.
4. **SKU (opcional)**: déjalo vacío para que el sistema lo genere. Ver
   [Cómo se arma el SKU](#cómo-se-arma-el-sku).
5. **Precio (USD)** y **Costo (USD)**.
6. **Stock inicial por sucursal**: las unidades con las que arranca la variante en cada sucursal.
   Sólo aparece si también tienes permiso para editar Inventario; si tu usuario pertenece a una
   sucursal, sólo puedes cargar stock en la tuya.
7. Deja **Activa** encendido y toca **Guardar**.

No puede haber dos variantes con el mismo color y la misma opción en un producto.

## Crear muchas variantes de una vez

Para un producto con varios colores y tallas, usa el generador en vez de agregarlas una por una.

1. En **Variantes**, toca **Generar combinaciones**.

   <!-- captura: productos-generar-combinaciones | Ventana Generar combinaciones con colores y tallas marcados y la lista de combinaciones por crear -->

2. En **Colores**, marca los colores (puedes buscarlos con **Buscar color**). Si la categoría no
   exige color, también puedes marcar **Sin color**.
3. En la columna de la opción (por ejemplo, talla), marca los valores. Si la categoría no tiene
   opción verás **Sin opción (única)**.
4. Revisa el recuadro «___ combinaciones por crear». Cada combinación dice **nueva** o
   **ya existe**; las que ya existen no se vuelven a crear.
5. Escribe el **Precio (USD)** y el **Costo (USD)**: se aplican a todas las variantes nuevas.
6. Toca **Generar variantes**. Verás «Se crearon ___ variantes».

Las variantes generadas tienen SKU automático y **stock inicial cero**. Puedes generar hasta 300
combinaciones por vez. Después, ajusta el precio de las que cuesten distinto con **Editar
variante** y carga sus existencias en Inventario.

## Editar una variante

1. En la tabla de **Variantes**, las variantes están agrupadas por color. Busca la fila y toca el
   lápiz (**Editar variante**).
2. En **Editar variante** cambia lo que haga falta: color, opción, SKU, precio, costo o
   **Activa**. El stock no se cambia aquí: se ajusta en Inventario.
3. Toca **Guardar**.

Para retirar una variante sin borrarla, apaga **Activa** y guarda: la fila queda como
**Inactiva** y la variante deja de publicarse en la tienda online.

Si editas una variante importada y conservas su color y opción, puedes guardar aunque otras
variantes también tengan ambos campos sin asignar. Al crear o cambiar color u opción se sigue
comprobando que no exista otra variante con esa combinación.

## Cómo se arma el SKU

Si no escribes un SKU, el sistema lo genera con tres partes separadas por guiones:

- Las tres primeras letras de la categoría.
- Las primeras letras de las dos primeras palabras del nombre del producto.
- Un número correlativo de cuatro cifras.

Por ejemplo, una variante del producto Bata Clínica en la categoría Batas queda como `BAT-BATCLI-0001`,
la siguiente `BAT-BATCLI-0002`, y así.

Si escribes tu propio SKU, se guarda en mayúsculas. Un SKU anterior de la variante queda
debajo del actual como «antes: ___»: el punto de venta y el inventario lo siguen encontrando con
ese código, y no se puede reusar para otra variante.

## Eliminar una variante o un producto

Sólo se puede borrar lo que nunca se usó. Si una variante tiene ventas, compras, stock o SKU
anteriores, no se borra: se desactiva.

- **Variante:** toca la papelera de su fila y confirma «¿Eliminar la variante ___?». Verás
  **Variante eliminada**. Si la papelera está gris, pasa el cursor por encima para ver el motivo,
  que dice «No se puede eliminar: tiene ___. Desactívala desde Editar.»
- **Producto:** toca **Eliminar** (arriba, junto a **Guardar cambios**) y confirma «¿Eliminar
  "___" y todas sus variantes?». Si se puede, verás **Producto eliminado** y vuelves a la lista;
  sus fotos también se borran. Si alguna variante tiene ventas, compras, stock o SKU anteriores,
  verás «No se puede borrar: tiene ___. Desactívalo en su lugar.»: apaga **Activo** y toca
  **Guardar cambios**.

Eliminar no se puede deshacer.

## Problemas frecuentes

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| **El nombre es obligatorio.** | Dejaste vacío el **Nombre del producto**. | Escribe el nombre y vuelve a guardar. |
| **La categoría es obligatoria.** / **La marca es obligatoria.** | Al crear el producto no elegiste categoría o marca. | Elígelas y toca **Crear y editar**. |
| **Selecciona una categoría de segundo nivel válida.** | La categoría no está disponible (por ejemplo, se desactivó) o el producto no tiene una categoría válida para crear variantes. | Elige otra categoría en **Clasificación** y toca **Guardar cambios**. |
| **Selecciona una marca válida.** | La marca elegida ya no está disponible. | Elige otra marca. |
| **La línea debe pertenecer a la marca seleccionada.** | La línea no es de esa marca. | Elige de nuevo la línea después de elegir la marca. |
| **Selecciona un color para esta categoría.** / **El color es obligatorio para esta categoría.** | La categoría exige color en cada variante. | Elige un color. |
| «Selecciona ___.» / **Selecciona una opción válida para esta categoría.** | Falta la talla u opción, o la elegida no corresponde a la categoría. | Elige un valor de la lista. |
| **Selecciona un color activo válido.** | El color se desactivó mientras trabajabas. | Elige otro color o pide que lo reactiven en Configuración → Catálogo. |
| **Esta categoría no admite opciones.** | La categoría del producto no usa tallas ni opciones. | Guarda la variante sin opción. |
| «Ya existe una variante con ese color y opción: ___.» | Ese producto ya tiene esa combinación; el SKU que aparece es el de la existente. | Edita la variante existente en vez de crear otra. |
| **El SKU está reservado como SKU anterior.** | Ese código lo usó antes otra variante. | Usa otro SKU o deja el campo vacío para que se genere. |
| **El precio y el costo deben ser números no negativos.** | Hay un precio o costo vacío o negativo. | Escribe montos de 0 en adelante. |
| **El stock inicial debe ser un entero no negativo.** | Escribiste decimales o un número negativo en el stock inicial. | Escribe unidades enteras. |
| **No puedes crear inventario en otra sucursal.** | Tu usuario pertenece a una sucursal y cargaste stock en otra. | Carga sólo el stock de tu sucursal. |
| **Selecciona hasta 300 combinaciones por vez.** | Marcaste demasiados colores y opciones en el generador. | Genera en varias tandas, por ejemplo unos colores a la vez. |
| «No se puede borrar: tiene ___. Desactívalo en su lugar.» | El producto o la variante ya se usó. | Desactívalo con **Activo** (producto) o **Activa** (variante). |
| **No tienes permiso para editar productos.** | Tu rol sólo puede ver productos. | Pide el cambio a quien tenga permiso. |
| No ves **Nuevo producto** ni **Guardar cambios** | Tu rol sólo puede ver productos. | Pide el cambio a quien tenga permiso. |

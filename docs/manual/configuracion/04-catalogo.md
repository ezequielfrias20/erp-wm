---
titulo: Organizar el catálogo (categorías, marcas, colores, tallas y características)
modulo: Configuración
permiso: editar
roles: [Inventario, Gerente, Administrador, Super Admin]
orden: 4
opcional: false
resumen: Mantener las listas con las que se clasifican los productos: departamentos y categorías, marcas y líneas, colores, tallas y opciones, y características.
---

# Organizar el catálogo

Al crear un producto no se escribe a mano su categoría, su marca o sus colores: se eligen de unas
listas. Esas listas (los maestros del catálogo) se mantienen en **Configuración** →
**Catálogo**. Tenerlas ordenadas hace que el catálogo, los filtros y la tienda online salgan
limpios.

| Pestaña | Qué guarda | Ejemplo |
|---|---|---|
| **Categorías** | Departamentos y, dentro de cada uno, sus categorías. | Departamento Dama → categoría Pantalones. |
| **Marcas y líneas** | Las marcas y, dentro de cada una, sus líneas o modelos. | Una marca y su línea Clásica. |
| **Colores** | Cada color con su tono, agrupado por familia. | Azul marino, en la familia Azules. |
| **Tallas y opciones** | Los tipos de opción de una variante y sus valores. | Talla: S, M, L… |
| **Características** | Datos que describen al producto, con sus valores. | Tela: algodón, poliéster… |

## Antes de empezar

- Para cambiar el catálogo necesitas permiso de edición en Inventario. Por defecto lo tienen
  Inventario, Gerente, Administrador y Super Admin. Sin ese permiso ves las listas, pero sin
  botones.
- Si **Configuración** no aparece en tu menú lateral, ábrela tocando tu nombre, arriba a la
  derecha, y eligiendo **Configuración**. Luego toca **Catálogo**.
- Los nombres no se pueden repetir dentro de cada lista, aunque cambien mayúsculas o acentos
  («Azul» y «azul» son el mismo).

<!-- captura: config-catalogo | Sección Catálogo con las pestañas y la lista de departamentos y categorías -->

## Cómo funciona cada lista

Todas las listas se manejan igual:

- **Agregar:** con el botón de la pestaña (**Nuevo departamento**, **Nueva marca**, **Nuevo
  color**, **Nuevo tipo de opción**, **Nueva característica**) o, dentro de un grupo, con
  **Nueva categoría**, **Agregar línea** o **Agregar valor**.
- **Editar:** con el icono del lápiz junto al nombre. Se abre una ventana; cambia lo necesario y
  toca **Guardar**.
- **Ordenar:** con las flechas **Subir** y **Bajar**. Ese orden es el que se ve al elegir en el
  editor de productos y en la tienda. Se guarda solo («Orden actualizado»).
- **Borrar:** con el icono de la papelera y luego **Borrar** en «¿Borrar «___»?». Sólo se puede
  borrar lo que no se usa (ver abajo).
- Junto a cada nombre ves cuántos productos o variantes lo usan.

## Categorías

Las categorías tienen dos niveles: departamentos (el grupo grande) y categorías dentro de
ellos. Los productos se clasifican en una categoría.

1. Toca **Nuevo departamento**, escribe el **Nombre** y toca **Guardar**.
2. Dentro del departamento, toca **Nueva categoría** y completa:
   - **Nombre**.
   - **Departamento**: en cuál va. Puedes moverla a otro departamento.
   - **Tipo de opción**: el segundo dato de las variantes de sus productos, además del color (por
     ejemplo, Talla). Elige **Sin opción** si sus productos sólo varían por color.
   - **Exige color**: si está activo, toda variante de un producto de esta categoría debe tener
     color.
   - **Características**: marca las que aplican a sus productos. Con **Obligatoria**, el producto
     no queda listo para la tienda hasta tenerla.
3. Toca **Guardar**. Verás «Categoría guardada».

Si cambias el **Tipo de opción** de una categoría con productos, verás «Las variantes existentes
no cambian; el editor marcará las que no correspondan.»: revisa esos productos en el editor (ver
[Crear y editar un producto](../productos/02-crear-y-editar.md)).

## Marcas y líneas

1. Toca **Nueva marca**, escribe el **Nombre** y, si quieres, una **Descripción corta**. Toca
   **Guardar**.
2. Si la marca tiene modelos o colecciones, toca **Agregar línea** dentro de la marca, escribe el
   **Nombre** y toca **Guardar**.

## Colores

1. Toca **Nuevo color**.
2. Escribe el **Nombre**.
3. Elige el tono en **Color** o escribe su código en **Hexadecimal** (por ejemplo, #1E3A8A).
4. Elige la **Familia** (Azules, Verdes, Rojos…). Es obligatoria: sin ella no se puede guardar. La
   familia agrupa colores parecidos para filtrar en la tienda. Las familias vienen ya definidas:
   desde esta pantalla no se crean.
5. Toca **Guardar**. Verás «Color guardado».

Usa **Buscar por nombre** para encontrar un color. Mientras buscas no se puede cambiar el orden.

## Tallas y opciones

Un tipo de opción es el segundo dato de una variante (por ejemplo, Talla o Amarre), y sus valores
son las opciones posibles (S, M, L…).

1. Para un tipo nuevo, toca **Nuevo tipo de opción**, escribe el **Nombre** y toca **Guardar**.
2. Para agregar un valor, toca **Agregar valor** dentro del tipo, escribe el **Nombre** y toca
   **Guardar**.
3. Ordena los valores con **Subir** y **Bajar** (por ejemplo, de la talla más pequeña a la más
   grande).

## Características

Una característica es un dato del producto que sirve para describirlo y filtrarlo (por ejemplo,
tela, tipo de cuello o tipo de bolsillos).

1. Toca **Nueva característica** y escribe el **Nombre**.
2. Activa **Permite varios valores** si un producto puede tener más de uno a la vez (por ejemplo,
   varias telas). Déjalo apagado si sólo puede tener uno. Junto al nombre verás «Múltiple» o «Una
   sola».
3. Toca **Guardar** y agrega sus valores con **Agregar valor**.
4. Para que una característica se pida al editar productos, márcala en las categorías que la usan
   (ver **Categorías**, arriba).

## Desactivar en lugar de borrar

Lo que ya se usa no se puede borrar: el botón de la papelera queda apagado y, al pasar encima,
explica por qué (por ejemplo, «En uso por ___ productos. Desactívalo en su lugar.»; también puede
hablar de variantes, fotos o categorías). Así no se rompen los productos ni su historial.

En su lugar, desactívalo:

1. Toca el lápiz.
2. Apaga **Activo** y toca **Guardar**.

Lo desactivado queda marcado como **Inactivo** y deja de ofrecerse al crear o editar productos.
Los productos que ya lo usan no cambian.

- Un departamento sólo se puede desactivar si todas sus categorías están inactivas.
- Una categoría no se puede activar si su departamento está inactivo.
- Los tipos de opción y las características no se desactivan: sólo se borran cuando nadie
  los usa. Sus valores sí se pueden desactivar.

## Opciones avanzadas: el slug

Las ventanas de edición tienen **Opciones avanzadas** con el **Slug**: la parte de la dirección web
con la que ese elemento aparece en la tienda online. Se genera solo a partir del nombre («se genera
del nombre») y no cambia si renombras el elemento.

Déjalo como está. Cámbialo sólo si sabes que hace falta: al cambiarlo, los enlaces viejos de la
tienda a ese elemento dejan de funcionar.

## Problemas frecuentes

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| «Ya existe ___ con ese nombre.» | Ese nombre ya está en la lista (aunque sea con otras mayúsculas o acentos). | Busca el que ya existe; si está inactivo, reactívalo. |
| **Ya existe un registro con ese slug.** | Otro elemento usa ese slug. | Deja el slug vacío para que se genere solo o escribe otro. |
| «En uso por ___ productos. Desactívalo en su lugar.» (o variantes, fotos) | Lo que quieres borrar lo usan productos, variantes o fotos. | Desactívalo. |
| «El departamento tiene ___ categorías activas. Desactívalas primero.» | Intentaste desactivar un departamento con categorías activas. | Desactiva antes sus categorías. |
| **El departamento está inactivo: actívalo antes o deja la categoría inactiva.** | Intentaste activar una categoría dentro de un departamento inactivo. | Activa primero el departamento. |
| **Un departamento con categorías no puede pasar a ser categoría.** | Intentaste mover un departamento dentro de otro. | Mueve o borra antes sus categorías. |
| **El color hexadecimal es obligatorio y debe tener 3 o 6 dígitos.** | El código del color no es válido. | Elige el tono con el selector o escribe un código como #1E3A8A. |
| **No tienes permiso para editar el catálogo.** | Tu rol no puede editar el inventario. | Pide el cambio a quien tenga ese permiso. |
| **No se pudo cargar el catálogo.** | La sección no cargó. | Toca **Reintentar**. |

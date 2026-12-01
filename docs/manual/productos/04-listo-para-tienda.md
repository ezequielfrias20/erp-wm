---
titulo: Dejar un producto listo para la tienda online
modulo: Productos
permiso: editar
roles: [Inventario, Gerente, Administrador, Super Admin]
orden: 4
opcional: true
funcion: tienda-online
resumen: Entender el indicador «Listo para tienda», completar lo que falta y saber cuándo un producto se publica en la tienda online.
---

# Dejar un producto listo para la tienda online

Si {{empresa}} vende por tienda online, cada producto muestra un indicador que dice si ya tiene
todo lo necesario para publicarse. Así sabes qué completar sin revisar campo por campo.

## Antes de empezar

- Cualquiera que pueda ver productos ve el indicador. Para completar lo que falta necesitas
  permiso para **editar productos**: por defecto, los roles Inventario, Gerente, Administrador y
  Super Admin.

## Qué dice el indicador

En la ficha del producto, junto al nombre, aparece uno de estos estados:

| Indicador | Qué significa |
|---|---|
| **Incompleto (___)** | Le faltan datos obligatorios; el número dice cuántos. No se publica. |
| **Listo · faltan fotos** | Tiene todo lo obligatorio, pero falta alguna foto recomendada. Se puede publicar. |
| **Listo para tienda** | Tiene todo, fotos incluidas. |

<!-- captura: productos-listo-tienda | Indicador Incompleto abierto con la lista de lo que falta y la sección Recomendado -->

En la lista de **Productos**, los que tienen pendientes muestran «___ pendientes», y los botones
**Incompletos (___)** y **Faltan fotos (___)** filtran la lista para trabajarlos en tanda. En el
**Catálogo** puedes activar **Sólo listos para tienda**.

## Completar lo que falta

1. Abre la ficha del producto y toca el indicador. Se abre **Pendiente para la tienda** con la
   lista de lo que falta y, aparte, lo **Recomendado**.
2. Toca cada punto: te lleva a la parte de la ficha donde se corrige.

| Pendiente | Dónde se corrige |
|---|---|
| **Falta la categoría** | **Clasificación** → **Categoría**. Debe ser una categoría de dentro de un departamento. |
| **Falta la marca** | **Clasificación** → **Marca**. |
| **Falta la descripción** | **Información** → **Descripción**. |
| «Falta ___» (el nombre de una característica) | **Clasificación** → **Características**: la marcada con asterisco. |
| «Variante ___ con precio 0» | **Variantes**: edita esa variante y ponle precio. |
| «Variante ___ sin color» | **Variantes**: edita esa variante y elige el color. |
| «Variante ___ sin ___» (talla u otra opción) | **Variantes**: edita esa variante y elige la opción. |
| **Añadir al menos una foto** / «Añadir foto de ___» (recomendado) | **Colores y fotos**. Ver [Subir y ordenar las fotos](03-fotos.md). |

3. Después de corregir la información o la clasificación, toca **Guardar cambios**. Las
   variantes y las fotos se guardan solas. El indicador se actualiza al guardar.

Sólo cuentan las variantes activas: una variante inactiva con precio 0 no deja al producto
incompleto.

## Cuándo se publica de verdad

Que el producto diga «Listo» no basta. Para aparecer en la tienda online además debe:

- Estar **Activo** y con **Visible en catálogo** encendido (en **Estado**, dentro de la ficha).
- Tener al menos una variante activa con precio mayor que cero.
- Tener una categoría, un departamento y una marca activos.

Y para que el cliente pueda pedirlo, tiene que haber existencias en una sucursal que venda
online. Qué sucursales venden online se configura en Configuración → Tienda online. Ver
[Configuración](../configuracion/).

## Consejos

- Un producto inactivo siempre aparece como «Listo para tienda» porque no se revisa: no se
  publica mientras esté inactivo.
- Si cambias la categoría, revisa otra vez las características: las que no correspondan a la
  nueva categoría se quitan al guardar.

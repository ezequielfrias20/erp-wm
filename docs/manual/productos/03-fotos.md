---
titulo: Subir y ordenar las fotos de un producto
modulo: Productos
permiso: editar
roles: [Inventario, Gerente, Administrador, Super Admin]
orden: 3
opcional: false
resumen: Subir fotos generales y por color, elegir la foto principal, ordenarlas y borrarlas.
---

# Subir y ordenar las fotos de un producto

Cada producto puede tener fotos **generales** y fotos de **cada color**. Las del color se
muestran cuando el cliente o el vendedor eligen ese color; las generales, cuando el producto no
tiene color o como foto de portada.

## Antes de empezar

- Necesitas permiso para **editar productos**. Por defecto lo tienen los roles Inventario,
  Gerente, Administrador y Super Admin. Con permiso sólo de lectura ves las fotos pero no los
  botones.
- **Para subir fotos de un color, el producto necesita al menos una variante de ese color.**
  Si no, verás «Agrega una variante de este color para subir fotos.» Ver
  [Crear y editar un producto](02-crear-y-editar.md).
- Formatos admitidos: **JPG, PNG o WebP**, de hasta **6 MB** cada foto.

## Subir fotos

1. Abre la ficha del producto. Las fotos están arriba, en **Colores y fotos**.

   <!-- captura: productos-fotos | Tarjeta Colores y fotos con los botones de colores, la galería y el área para subir -->

2. **Elige dónde van.** Toca **General** o el botón de un color. Cada botón muestra cuántas fotos
   tiene; un triángulo amarillo indica que a ese color le falta foto.
3. Toca **Subir fotos** y elige una o varias fotos. También puedes arrastrarlas al recuadro que
   dice «Arrastra varias fotos aquí.».
4. Las fotos suben una por una. En **Subidas a ___** ves cada archivo con su estado: «en cola»,
   «subiendo», «listo» o «error». Si una falla, debajo aparece el motivo; las demás siguen
   subiendo.

Mientras sube una tanda, espera a que termine antes de subir otra.

## Elegir la foto principal y ordenar

La primera foto de cada grupo lleva la marca **Principal**.

- Para que otra foto pase a ser la principal, toca **Principal** debajo de ella.
- Para cambiar el orden, usa las flechas **Mover a la izquierda** y **Mover a la derecha**.

El orden se guarda al momento; no hace falta tocar **Guardar cambios**.

## Qué foto se ve en cada lugar

- **Lista de productos y catálogo:** la principal de **General**. Si el producto no tiene fotos
  generales, la principal del primer color que tenga fotos.
- **Punto de venta:** cada variante muestra la principal de su color.
- **Indicador de la tienda online:** si a un color activo le faltan fotos, el indicador lo anota
  en **Recomendado**; si no le falta nada más, el producto queda como «Listo · faltan fotos».
  Las fotos son recomendadas, no obligatorias. Si el producto tiene un
  solo color, con fotos en **General** basta. Ver
  [Dejar un producto listo para la tienda](04-listo-para-tienda.md).

## Borrar una foto

1. Elige el grupo (**General** o el color) y toca la papelera debajo de la foto (**Borrar foto**).
2. Confirma en «¿Seguro que quieres borrar esta foto de ___? Esta acción no se puede deshacer.»
   tocando **Borrar foto**.
3. Verás **Foto borrada.**

Si borras la principal, la siguiente pasa a ser la principal.

## Problemas frecuentes

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| **El archivo debe ser JPG, PNG o WebP.** | La foto está en otro formato (por ejemplo, HEIC del celular o PDF). | Conviértela o expórtala como JPG y súbela de nuevo. |
| **El archivo no puede superar 6 MB.** | La foto es demasiado pesada. | Redúcela de tamaño y súbela de nuevo. |
| **Espera a que termine la subida actual** | Intentaste subir mientras otra tanda seguía subiendo. | Espera a que todas digan «listo» o «error». |
| **La subida tardó demasiado. Revisa tu conexión e inténtalo de nuevo.** | Esa foto tardó más de un minuto en subir. | Revisa la conexión y vuelve a subir sólo esa foto. |
| **Error de red. Inténtalo de nuevo.** | Se cortó la conexión durante la subida. | Vuelve a subir la foto. |
| **No se pudo subir la foto. Inténtalo de nuevo.** | Falló el envío del archivo. | Inténtalo otra vez; si se repite, avisa al administrador. |
| **El color no pertenece a ninguna variante del producto.** | Ese color ya no tiene variantes (por ejemplo, se borró mientras subías). | Agrega una variante de ese color o sube la foto en **General**. |
| **No se pudo guardar la foto ni retirar el archivo subido. Contacta a soporte.** | La foto no quedó registrada y quedó un archivo suelto. | Avisa al administrador. |
| **La foto se quitó del producto, pero no se pudo borrar el archivo.** | La foto ya no aparece en el producto, pero su archivo quedó guardado. | No tienes que hacer nada más; avisa al administrador si se repite. |
| **No se pudo ordenar las fotos. Inténtalo de nuevo.** | No se guardó el nuevo orden. | Recarga la página y vuelve a ordenar. |
| No aparece **Subir fotos** | Tu rol sólo puede ver productos. | Pide el cambio a quien tenga permiso. |

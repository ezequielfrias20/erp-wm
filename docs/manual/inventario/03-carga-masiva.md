---
titulo: Cargar existencias por Excel
modulo: Inventario
permiso: editar
roles: [Inventario, Gerente, Administrador, Super Admin]
orden: 3
opcional: false
resumen: Descargar la plantilla de inventario, llenarla en Excel y subirla para registrar o corregir muchas existencias a la vez.
---

# Cargar existencias por Excel

Cuando hay que cargar o corregir muchas existencias (un inventario inicial, un conteo general,
la llegada de un pedido grande), es más rápido llenar una hoja de Excel que ajustar fila por
fila. El sistema lee el archivo y deja, para cada producto y sucursal, las cantidades que dice la
hoja.

## Antes de empezar

- Necesitas permiso para editar el inventario. Por defecto lo tienen los roles Inventario,
  Gerente, Administrador y Super Admin.
- **Los productos deben existir.** La hoja sólo carga cantidades de variantes (SKU) que ya están
  creadas. Si faltan, créalas primero en [Productos](../productos/).
- **Revisa la sucursal activa.** La plantilla trae en su lista las sucursales que puedes ver: si
  eliges una en la barra superior, sólo esa. Si tu usuario pertenece a una sucursal, sólo puedes
  cargar existencias de la tuya.
- **La hoja reemplaza, no suma.** El **Stock** que escribas es la cantidad final que quedará en
  esa sucursal, no cuántas unidades llegaron.

## Pasos

1. En **Inventario**, toca **Plantilla**. Se descarga `plantilla-inventario.xlsx` con una hoja llamada
   «Inventario» y estas columnas:

   | Columna | Qué escribir |
   |---|---|
   | **Producto (SKU)** | Elígelo de la lista desplegable: el SKU seguido del nombre, la talla y el color. Sólo aparecen variantes activas. |
   | **Sucursal** | Elígela de la lista desplegable. |
   | **Stock** | Las unidades que hay. Número entero. |
   | **Reservado** | Opcional. Anotación; no descuenta del punto de venta. |
   | **Mínimo** | Opcional. Por debajo de esta cantidad la fila pasa a **Stock bajo**. |

   <!-- captura: inventario-plantilla-excel | Plantilla de inventario abierta en Excel con la lista desplegable de SKU -->

2. **Llena una fila por variante y sucursal.** Si escribes a mano un valor que no está en la lista,
   Excel lo rechaza con «Valor no válido». No cambies el nombre de la hoja ni el de las columnas.
   - Si dejas vacíos **Reservado** o **Mínimo**, se conserva el valor que ya tenía (o 0 si es
     nuevo).
   - Si dejas vacío **Stock** o escribes un valor no numérico, la fila se omite y no cambia la existencia.
     Para dejarla en cero escribe **0**.
   - No repitas la misma variante en la misma sucursal, ni con su SKU actual y su SKU anterior: el
     archivo entero se rechaza.
3. Guarda el archivo.
4. En **Inventario**, toca **Importar**. Se abre **Importar inventario**.

   <!-- captura: inventario-importar | Diálogo Importar inventario con el botón para cargar el archivo -->

5. Toca **Cargar archivo (.xlsx o .csv)** y elige tu archivo. Verás «___: ___ fila(s) listas para
   importar.». Revisa que el número de filas sea el que esperabas.
6. Toca **Importar**. Espera a que termine: el botón muestra un indicador mientras trabaja.

## Qué pasa después

- Verás «___ fila(s) importada(s)» y, si las hubo, cuántas «omitida(s)». La lista se actualiza.
- **Importadas:** quedaron con el stock de la hoja. Si la variante no tenía registro en esa
  sucursal, se crea.
- **Omitidas:** filas cuyo SKU no existe, cuya sucursal no se reconoce o que son de una sucursal
  que no es la tuya. Esas filas no cambian nada. El aviso no dice cuáles fueron: si hay omitidas,
  revisa el archivo con calma (SKU bien escrito, sucursal de la lista) y vuelve a subir sólo esas.
- Stock, reservado y mínimo deben ser enteros de 0 en adelante. Los negativos, decimales y valores
  no numéricos en reservado o mínimo rechazan la importación con «Las cantidades deben ser números
  enteros mayores o iguales a 0.». Las filas con Stock vacío o no numérico se cuentan como omitidas.
- La importación queda registrada en la sección **Auditoría** de Configuración.

## SKU anteriores

Si un producto cambió de SKU durante la limpieza del catálogo, la hoja acepta también el SKU
anterior y lo aplica a la variante actual. Lo que **no** se acepta es que la misma variante
aparezca dos veces en la misma sucursal (una con el SKU nuevo y otra con el viejo, o dos veces con
el mismo): en ese caso **no se importa nada** y el aviso dice qué filas chocan.

## Otras formas de cargar

- **Reusar una exportación.** El archivo de **Exportar** se puede corregir y volver a importar:
  tiene la misma hoja y las mismas cinco primeras columnas (las demás se ignoran). Ver
  [Exportar el inventario a Excel](04-exportar.md).
- **CSV o texto pegado.** En **Importar inventario** también puedes subir un `.csv` o pegar el
  texto en el recuadro, con las columnas `sku, sucursal, stock, reservado, minimo` separadas por
  comas. La sucursal puede ser su nombre o su código.

## Problemas frecuentes

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| **Filas en conflicto (SKU repetido en la misma sucursal): ___. Corrige el archivo; no se importó nada.** | La misma variante aparece más de una vez en la misma sucursal. | Deja una sola fila por variante y sucursal (los números son las filas del Excel si no dejaste filas vacías en medio) y vuelve a importar. |
| **Filas en conflicto (SKU anterior y actual de la misma variante en la misma sucursal): ___. Corrige el archivo; no se importó nada.** | Pusiste la misma variante con su SKU viejo y con el nuevo en la misma sucursal. | Deja una sola de las dos filas y vuelve a importar. |
| **Ninguna fila coincidió con un SKU y una sucursal válidos.** | Ninguna fila tiene un SKU existente y una sucursal reconocida (o permitida para ti). | Usa la plantilla recién descargada y elige SKU y sucursal de las listas. |
| «___ fila(s) importada(s)» con «omitida(s)» | Algunas filas sí se cargaron y otras no. | Revisa las omitidas (SKU y sucursal) y súbelas de nuevo. |
| **No se pudo leer el .xlsx. ¿Es la plantilla de inventario?** | El archivo está dañado o no es un Excel válido. | Descarga la plantilla otra vez y copia tus datos en ella. |
| **No se detectaron filas válidas. Revisa el formato.** | El archivo no tiene filas con datos, o la hoja no se llama «Inventario». | Usa la plantilla sin cambiar el nombre de la hoja ni de las columnas. |
| **No se pudo generar la plantilla.** | Falló la descarga de la plantilla. | Inténtalo de nuevo en unos segundos. |
| **No tienes permiso para importar inventario.** | Tu rol sólo puede ver el inventario. | Pide la carga a quien tenga permiso de edición en Inventario. |

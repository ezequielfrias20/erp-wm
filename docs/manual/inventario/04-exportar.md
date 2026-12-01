---
titulo: Exportar el inventario a Excel
modulo: Inventario
permiso: ver
roles: [Vendedor, Inventario, Gerente, Administrador, Super Admin]
orden: 4
opcional: false
resumen: Descargar en Excel las existencias que estás viendo, para revisarlas, compartirlas o corregirlas y volver a importarlas.
---

# Exportar el inventario a Excel

**Exportar** descarga un archivo `inventario-AAAA-MM-DD.xlsx` (con la fecha del día) con las filas que estás viendo en la pantalla de
inventario. Sirve para hacer un conteo en papel, compartir las existencias o corregirlas en Excel
y volver a subirlas.

## Antes de empezar

- Basta con permiso para ver el inventario. Por defecto lo tienen los roles Vendedor,
  Inventario, Gerente, Administrador y Super Admin.
- **Lo que ves es lo que se exporta.** El archivo respeta la sucursal activa, la pestaña, la
  búsqueda y los filtros. Para exportarlo todo, elige **Todos los productos** y toca **Limpiar**
  antes.

## Pasos

1. En **Inventario**, deja en pantalla las filas que quieres (sucursal, pestaña, búsqueda y
   filtros). Ver [Consultar las existencias](01-consultar-existencias.md).
2. Toca **Exportar** (arriba a la derecha). El archivo se descarga solo.

## Qué trae el archivo

Una hoja «Inventario» con una fila por variante y sucursal y estas columnas: **Producto (SKU)**,
**Sucursal**, **Stock**, **Reservado**, **Mínimo**, **Categoría**, **Marca**, **Costo**,
**Precio** y **Estado**. Se exportan todas las filas que cumplen los filtros, no sólo la página
que se ve en pantalla.

## Volver a importarlo

Si tienes permiso de edición, puedes corregir **Stock**, **Reservado** o **Mínimo** en el archivo
exportado y subirlo con **Importar**: el sistema usa las cinco primeras columnas e ignora las
demás. No cambies **Producto (SKU)** ni **Sucursal**. Ver
[Cargar existencias por Excel](03-carga-masiva.md).

## Problemas frecuentes

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| **No se pudo exportar.** | Falló la generación del archivo. | Inténtalo de nuevo en unos segundos. Si la lista es muy grande, acótala con los filtros. |
| El archivo sale vacío o con menos filas de las esperadas. | Había una búsqueda, un filtro o una pestaña activa. | Toca **Limpiar**, vuelve a **Todos los productos** y exporta otra vez. |

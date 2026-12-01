---
titulo: Exportar el reporte
modulo: Reportes
permiso: ver
roles: [Inventario, Gerente, Administrador, Super Admin]
orden: 3
opcional: false
resumen: Descargar el reporte del período en PDF con el membrete de la empresa, o el detalle mensual para abrirlo en Excel.
---

# Exportar el reporte

Desde **Reportes** puedes descargar el reporte del período en dos formatos:

- **PDF**: un documento con el membrete de {{empresa}}, listo para imprimir o enviar.
- **Excel** o **CSV**: el detalle mensual en una hoja de cálculo.

## Antes de empezar

- Necesitas permiso de **Reportes** (basta con verlo).
- **Aplica primero el período.** La descarga sale con el período y la sucursal que muestra la
  pantalla. Si cambiaste las fechas, toca **Aplicar** antes de descargar. Ver
  [Consultar las ventas de un período](01-consultar-ventas.md).
- Para que el membrete salga completo, el nombre, el RIF, la dirección fiscal, el teléfono y el
  logo de {{empresa}} deben estar cargados en **Configuración** (secciones **Empresa** y
  **Marca**).

## Descargar el PDF

1. En **Reportes**, con el período aplicado, toca **PDF** (arriba a la derecha).
2. Espera unos segundos: el icono gira mientras se prepara. El archivo se descarga solo.

   <!-- captura: reportes-pdf | Primera página del reporte de ventas en PDF con el membrete -->

El PDF trae:

- El membrete: logo, nombre, RIF, dirección y teléfono de {{empresa}}.
- El título «REPORTE DE VENTAS», el rango de fechas, la sucursal y la tasa BCV usada.
- Los indicadores: ingresos (también en bolívares), ganancia, margen y transacciones.
- **Por método de pago**: monto nativo y equivalente en dólares. Lo financiado por Cashea lleva al
  lado «(por cobrar)».
- **Cashea · conciliación**, si hubo ventas con Cashea: ventas, inicial cobrada, por cobrar,
  cobrado y comisión, y el desglose por canal.
- **Comisiones vendedores**: el total y una fila por vendedor.
- **Desglose mensual**: ingresos, costo, ganancia y transacciones por mes.
- **Ventas del período**: sólo las ventas de la página de la tabla que tienes abierta en pantalla,
  no todas las del rango.

## Descargar el detalle mensual (Excel o CSV)

1. Toca **Excel** o **CSV** (arriba a la derecha), o **Exportar tabla** en la sección **Detalle
   mensual**. Los tres descargan el mismo archivo.
2. Ábrelo con Excel o con cualquier hoja de cálculo.

El archivo se llama `reporte-ventas-DESDE_HASTA.csv` y es un `.csv` con una fila por mes y las columnas Mes, Ingresos, Costo, Ganancia, Margen
y Transacciones. No incluye la lista de ventas, los métodos de pago ni las comisiones: para eso
usa el PDF.

## Problemas frecuentes

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| **No se pudo generar el PDF.** | Falló la preparación del documento. | Vuelve a intentarlo. Si sigue, recarga la página y prueba otra vez. |
| El PDF no trae el período que esperabas | Cambiaste las fechas pero no las aplicaste. | Toca **Aplicar** y descarga de nuevo. |
| Faltan datos en el membrete | No están cargados en **Configuración**. | Pide a un administrador que complete **Empresa** y **Marca**. |

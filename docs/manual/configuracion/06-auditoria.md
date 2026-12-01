---
titulo: Revisar el registro de auditoría
modulo: Configuración
permiso: ver
roles: [Administrador, Super Admin]
orden: 6
opcional: false
resumen: Ver quién hizo los últimos cambios importantes en el sistema y cuándo.
---

# Revisar el registro de auditoría

El sistema anota quién hace los cambios importantes: altas y cambios de usuarios y permisos,
cambios de sucursales, de la empresa, de la marca y de la tienda online, entre otros. Sirve para
saber quién cambió algo y cuándo.

## Pasos

1. Abre **Configuración** y elige **Auditoría**. Verás el **Registro de auditoría**.

   <!-- captura: config-auditoria | Registro de auditoría con usuario, acción, módulo y fecha -->

2. Cada fila es un cambio, del más reciente al más antiguo:
   - **Usuario**: quién lo hizo («Sistema» si lo hizo el propio sistema).
   - **Acción**: qué hizo, por ejemplo «Editó la sucursal ___» o «Actualizó datos de la empresa».
   - **Módulo**: en qué parte del sistema.
   - **Fecha**: el día y la hora.

## Ten en cuenta

- La lista muestra sólo los 12 cambios más recientes y no tiene filtros ni búsqueda.
- Los registros no se pueden editar ni borrar.

---
titulo: Datos de la empresa
modulo: Configuración
permiso: editar
roles: [Super Admin]
orden: 1
opcional: false
resumen: Poner el nombre, el RIF, la dirección fiscal y el teléfono que salen en el sistema, las facturas y los correos.
---

# Datos de la empresa

Los datos de la empresa salen en muchos sitios: el nombre aparece en la pestaña del navegador, en
los correos de invitación y, si no hay logotipo, en la página de inicio de sesión y en el menú; el
RIF, la dirección fiscal y el teléfono salen en el encabezado de las facturas, de los tickets de
cierre y de los reportes en PDF.

## Antes de empezar

- Para cambiar estos datos necesitas permiso de edición en Configuración. Por defecto sólo lo tiene
  el rol Super Admin. Con Configuración de lectura ves los campos, pero no puedes cambiarlos.
  Sin ese permiso sólo ves **Mi perfil** y **Apariencia**; también **Catálogo** si puedes editar Inventario.
- Ten a mano el RIF y la dirección fiscal tal como deben salir en las facturas.

## Pasos

1. Abre **Configuración** desde el menú lateral (o tocando tu nombre, arriba a la derecha) y elige
   **Empresa**.

   <!-- captura: config-empresa | Sección Empresa con razón social, RIF, dirección fiscal y teléfono -->

2. En **Información de la empresa**, completa:
   - **Razón social**: el nombre del negocio. Es el que se ve en la pestaña del navegador, en los
     correos y, si no hay logotipo, en el inicio de sesión y el menú.
   - **RIF**.
   - **Dirección fiscal**.
   - **Teléfono**.
3. Toca **Guardar cambios**. Verás «Guardado».

## Qué pasa después

- El nombre nuevo aparece en la pestaña (y en el menú, si no hay logotipo) al recargar la página.
- Las facturas, los tickets de cierre y los reportes que se generen desde ahora salen con los
  datos nuevos.

## El aviso de la base de datos

Debajo de los datos de la empresa puede aparecer una línea sobre el estado de la base de datos:

| Línea | Qué hacer |
|---|---|
| «Base de datos activa · último latido ___» | Nada: todo está bien. |
| «Aún no hay latido · se registra una vez al día» | Nada, si el sistema es nuevo. Si sigue así después de un par de días, avisa al soporte técnico. |
| «Sin latido desde ___» (en ámbar) | Avisa al soporte técnico: la base de datos podría pausarse por inactividad. |

## Editar tu propio perfil y apariencia

Desde el menú de usuario, **Mi perfil** abre `/configuracion` aunque no tengas permiso de
Configuración. En **Mi perfil** puedes cambiar **Nombre completo**, **Teléfono** y tu foto con
**Cambiar foto**. Toca **Guardar cambios** para guardar nombre y teléfono; la foto se guarda al
subirla. **Cargo** y **Correo** siguen bloqueados. En **Apariencia** puedes elegir **Claro** u
**Oscuro** sin cambiar la configuración de la empresa.

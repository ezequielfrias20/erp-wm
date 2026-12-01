---
titulo: Roles y permisos
modulo: Usuarios
permiso: editar
roles: [Administrador, Super Admin]
orden: 3
opcional: false
resumen: Qué puede hacer cada rol en cada módulo y cómo cambiarlo en la matriz de permisos.
---

# Roles y permisos

Lo que cada persona puede ver y hacer depende de su rol (el **Cargo** de su perfil). Cada rol
tiene, en cada módulo, uno de tres niveles. Todo se define en la **Matriz de permisos**, al final
de la pantalla **Usuarios**.

## Los tres niveles

| En la matriz | Nivel | Qué permite |
|---|---|---|
| ✓ (casilla de color) | **Control total** | Ver el módulo y hacer cambios: crear, editar, cobrar, guardar. |
| **Ver** | **Solo lectura** | Ver el módulo, sin botones para cambiar nada. |
| — | **Sin acceso** | El módulo no aparece en el menú. |

## Qué cubre cada módulo

| Módulo | Con Solo lectura | Con Control total, además |
|---|---|---|
| **Dashboard** | Ver el panel de inicio. | — |
| **Ventas** | Consultar las ventas, los **Pedidos online** y los **Cierres diarios**. | Cobrar en el punto de venta, registrar al cliente desde la caja, atender y convertir pedidos online y guardar el cierre del día. Quien tiene este nivel aparece en la lista **Vendedor** del punto de venta. |
| **Inventario** | Consultar existencias. | Ajustar existencias, hacer cargas masivas y editar el catálogo en **Configuración** → **Catálogo**. |
| **Productos** | Consultar productos. | Crear y editar productos, variantes y fotos. |
| **Clientes** | Consultar clientes. | Registrar, editar y eliminar clientes en el módulo Clientes. |
| **Proyectos** | Consultar proyectos. | Crear y editar proyectos. |
| **Sucursales** | Consultar sucursales. | Crear y editar sucursales y activar «Vende online». |
| **Usuarios** | Ver la lista de usuarios y la matriz. | Dar de alta, editar, invitar y cambiar la matriz. |
| **Reportes** | Consultar reportes y el módulo **Cashea**. | Conciliar los depósitos de Cashea. |
| **Configuración** | Ver todas las secciones de **Configuración**. | Cambiar los datos de la empresa, la marca, los métodos de pago y la tienda online. |

## Los roles por defecto

El sistema arranca con seis roles. Los roles son fijos: no se crean ni se renombran, pero sus
permisos se pueden cambiar. En {{empresa}} pueden haberse ajustado: lo que vale es lo que muestra la
matriz.

| Rol | Control total | Solo lectura | Sin acceso |
|---|---|---|---|
| **Super Admin** | Todo | — | — |
| **Administrador** | Todo, salvo Configuración | Configuración | — |
| **Gerente** | Dashboard, Ventas, Inventario, Productos, Clientes, Proyectos, Reportes | Sucursales, Usuarios | Configuración |
| **Vendedor** | Ventas, Clientes | Dashboard, Inventario, Productos, Proyectos | Sucursales, Usuarios, Reportes, Configuración |
| **Inventario** | Inventario, Productos | Dashboard, Ventas, Clientes, Reportes | Proyectos, Sucursales, Usuarios, Configuración |
| **Cajero** | Ventas | Dashboard, Clientes, Proyectos | Inventario, Productos, Sucursales, Usuarios, Reportes, Configuración |

Además de la matriz, hay reglas fijas que sólo cumple el **Super Admin**: crear, editar o eliminar
usuarios Super Admin, eliminar usuarios y cambiar los permisos de su propia columna.

## Cambiar un permiso

1. Entra en **Usuarios** y baja hasta **Matriz de permisos**. Cada fila es un módulo y cada
   columna, un rol.

   <!-- captura: usuarios-matriz | Matriz de permisos con módulos en filas y roles en columnas -->

2. Toca la casilla del módulo y el rol que quieres cambiar. Cada toque pasa al nivel siguiente:
   **—** → **Ver** → ✓ → **—**.
3. Toca hasta dejar el nivel que quieres. Cada toque se guarda solo; no hay botón de guardar.

## Qué pasa después

- El cambio vale para todas las personas con ese rol. Si necesitas que una sola persona tenga
  más o menos permisos, cámbiale el rol en su perfil (ver [Gestionar al personal](02-gestionar.md)).
- Quien esté conectado verá el cambio al recargar la página o al cambiar de pantalla.
- Puedes revisar lo que tiene un rol abriendo el detalle de cualquier persona con ese rol, en
  **Permisos por módulo**.

## Consejos

- Si no eres Super Admin, no puedes cambiar los permisos de tu propio rol ni dar a otro rol más
  acceso del que tienes en ese módulo. Pide esos cambios a un Super Admin.
- Un Super Admin sí puede cambiar su propia columna: evita quitarte el acceso a Usuarios.
- **Cuidado con Ventas.** Dar o quitar el **Control total** de Ventas a un rol cambia quién aparece
  en la lista **Vendedor** del punto de venta.
- Cambia los permisos fuera de las horas de más trabajo: afectan a todos los de ese rol al mismo
  tiempo.

## Problemas frecuentes

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| **Solo un Super Admin puede cambiar permisos de Super Admin.** | Tocaste la columna Super Admin sin serlo. | La casilla vuelve al valor anterior; pide el cambio a un Super Admin. |
| **No se pudo actualizar el permiso.** | El cambio no se guardó. | La casilla vuelve al valor anterior; vuelve a intentarlo. |
| Las casillas no responden. | Tu rol sólo puede ver la matriz. | Pide el cambio a un administrador. |

Sin permiso de lectura en Configuración puedes entrar desde **Mi perfil** del menú de usuario:
sólo verás **Mi perfil** y **Apariencia**. Si puedes editar Inventario, también verás **Catálogo**.

Al intentar cambiar tu propia columna verás «No puedes cambiar los permisos de tu propio rol.».
Si intentas dar más acceso del que tienes, el aviso indica el módulo que supera tu acceso.
La casilla vuelve al valor anterior.

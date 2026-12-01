---
titulo: Crear y editar sucursales
modulo: Sucursales
permiso: editar
roles: [Administrador, Super Admin]
orden: 1
opcional: false
resumen: Consultar el desempeño de cada sucursal y crear o corregir sus datos, su responsable y su meta mensual.
---

# Crear y editar sucursales

Cada tienda de {{empresa}} es una sucursal. Casi todo el sistema trabaja por sucursal: el punto de
venta, el inventario, los cierres y los reportes. En **Sucursales** ves cómo va cada una en el mes
y mantienes sus datos.

## Antes de empezar

- Para ver el módulo necesitas permiso de lectura en Sucursales (por defecto, Gerente,
  Administrador y Super Admin). Para crear o editar sucursales necesitas permiso de edición: por
  defecto, Administrador y Super Admin.
- Ten a mano el código corto de la sucursal (por ejemplo, las siglas de la ciudad), su dirección,
  su teléfono y la meta de ventas del mes en dólares.

## Qué muestra la pantalla

<!-- captura: sucursales-pantalla | Pantalla Sucursales con el mapa, el detalle de la sucursal elegida y el ranking -->

- Arriba, cuántas tiendas activas hay, las ventas del mes y las unidades en inventario de todas.
- **El mapa.** Cada punto es una sucursal. Toca un punto (o una tarjeta de abajo) para ver su
  detalle.
- **El detalle de la sucursal elegida:** dirección, teléfono, **Responsable**, **Ventas del mes**,
  **Inventario total** y **Cumplimiento de meta** (las ventas del mes contra la **Meta mensual**).
- **Ranking de desempeño:** las sucursales ordenadas por ventas del mes.
- **Las tarjetas:** una por sucursal, con su responsable, su dirección, sus ventas del mes, su
  inventario y el porcentaje de la meta. Las inactivas aparecen atenuadas con la etiqueta **Inactiva**.

## Crear una sucursal

1. Entra en **Sucursales** desde el menú lateral y toca **Nueva sucursal**.

   <!-- captura: sucursales-formulario | Ventana Nueva sucursal con código, ciudad, nombre, responsable y color -->

2. Completa los datos:
   - **Código**: unas siglas cortas que identifiquen la sucursal. No puede repetirse.
   - **Ciudad**: es el nombre con el que la sucursal aparece en todo el sistema (en el selector de
     sucursal, en Usuarios, en los reportes).
   - **Nombre**: el nombre completo de la tienda.
   - **Dirección** y **Teléfono** (opcionales).
   - **Meta mensual (USD)**: lo que se espera vender en el mes. Con 0 no se mide el cumplimiento.
3. En **Responsable**, elige a la persona encargada o **Sin asignar**. La lista muestra el personal activo.
   El interruptor **Activa** viene encendido; apágalo para dejar la sucursal inactiva.
4. Elige un **Color**. Identifica a la sucursal en el mapa y en su tarjeta.
5. Ubica el punto en el mapa con **Posición mapa X (%)** (de izquierda a derecha, 0 a 100) y
   **Posición mapa Y (%)** (de arriba abajo, 0 a 100).
6. Toca **Guardar**. Verás «Sucursal guardada.», la ventana se cierra y la sucursal aparece en la pantalla.

## Editar una sucursal

1. Toca la sucursal en el mapa o en su tarjeta.
2. En su detalle, toca el icono del lápiz. Se abre **Editar sucursal** con sus datos.
3. Cambia lo que haga falta y toca **Guardar**. Para desactivarla, apaga **Activa** antes de guardar.

## Qué pasa después

- La sucursal nueva ya se puede elegir en la barra superior, asignar al personal en **Usuarios**
  (ver [Dar de alta al personal](../usuarios/01-invitar.md)) y usar en el inventario y el punto de
  venta.
- Para que venda en la tienda online, actívala en **Configuración** → **Tienda online** (ver
  [Configurar la tienda online](../configuracion/05-tienda-online.md)).

## Eliminar una sucursal

En el detalle, el icono de la papelera elimina la sucursal, después de confirmar «¿Eliminar la
sucursal ___? Esta acción no se puede deshacer.».

Sólo puedes eliminar una sucursal sin ventas, filas de inventario, usuarios, clientes ni cierres.
Si tiene alguno de esos datos, no se borra y verás «No se puede borrar: la sucursal tiene ventas,
inventario, usuarios o clientes. Desactívala en su lugar.». Apaga **Activa** y guarda para conservar
su historial.

## Problemas frecuentes

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| **Código, ciudad y nombre son obligatorios.** | Falta alguno de esos tres datos. | Complétalos y guarda. |
| Aparece un mensaje en inglés al guardar o al eliminar. | El código ya lo usa otra sucursal, falta elegir el responsable, o la sucursal tiene ventas (al eliminar). | Revisa el código y el **Responsable**. Una sucursal con ventas no se elimina. Si el mensaje sigue, avisa al soporte técnico. |
| No ves **Nueva sucursal** ni los iconos de editar. | Tu rol sólo puede ver las sucursales. | Pide el cambio a un administrador. |

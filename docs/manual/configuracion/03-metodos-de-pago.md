---
titulo: Activar o desactivar métodos de pago
modulo: Configuración
permiso: editar
roles: [Super Admin]
orden: 3
opcional: false
resumen: Elegir qué métodos de pago se ofrecen al cobrar en el punto de venta.
---

# Activar o desactivar métodos de pago

En el punto de venta sólo aparecen los métodos de pago activos. Si {{empresa}} deja de aceptar uno
(por ejemplo, Binance), desactívalo aquí y nadie podrá elegirlo al cobrar.

## Antes de empezar

- Necesitas permiso de edición en Configuración. Por defecto sólo lo tiene el rol Super Admin.
- **No cambies los métodos mientras alguien hace el cierre del día.** El cierre le pedirá recargar
  y volver a confirmar los montos (ver [Hacer el cierre de caja del día](../cierres/01-cierre-diario.md)).
- Desde aquí sólo se activan o desactivan los métodos que ya existen. No se pueden crear métodos
  nuevos ni cambiar su moneda.

## Pasos

1. Abre **Configuración** y elige **Ventas**.
2. Baja hasta **Métodos de pago**. Cada método es un botón:
   - **Activo**: en color, con una marca ✓.
   - **Inactivo**: en gris, sin marca.

   <!-- captura: config-metodos-pago | Tarjeta Métodos de pago con métodos activos e inactivos -->

3. Toca un método para cambiarlo de activo a inactivo, o al revés. Se guarda al instante.

## Qué pasa después

- Quien esté en el punto de venta verá el cambio al recargar la página.
- Las ventas ya registradas no cambian: conservan el método con que se cobraron.

Dos de los botones no son un medio de pago, sino una forma de cobrar:

- **Mixto**: permite repartir el cobro entre varios métodos. Si lo desactivas, en caja sólo se
  podrá cobrar con un método por venta (ver
  [Cobrar con varios métodos](../ventas/03-pago-mixto.md)).
- **Cashea**: el financiamiento con Cashea. Si {{empresa}} no trabaja con Cashea, desactívalo (ver
  [Cobrar con Cashea](../ventas/04-cashea.md)).

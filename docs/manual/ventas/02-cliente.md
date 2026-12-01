---
titulo: Buscar o registrar al cliente
modulo: Ventas
permiso: editar
roles: [Cajero, Vendedor, Gerente, Administrador, Super Admin]
orden: 2
opcional: false
resumen: Asociar la venta a un cliente existente o darlo de alta sin salir del punto de venta.
---

# Buscar o registrar al cliente

Toda venta necesita un cliente: su nombre y documento salen en la factura y la compra queda en su
historial.

## Antes de empezar

- Si puedes registrar ventas, puedes registrar clientes nuevos desde aquí. Para **editar** los
  datos de un cliente ya registrado se usa el módulo **Clientes**, que requiere su propio permiso.

## Pasos

1. En el ticket, toca **Selecciona un cliente** (o **Cambiar** si ya hay uno).

   <!-- captura: pos-cliente-dialogo | Ventana Cliente con búsqueda por cédula y por nombre -->

2. **Busca por documento.** Escribe la cédula o el RIF en **Documento / Cédula** tal como está
   registrado (por ejemplo `V-12345678` o `J-12345678-9`) y toca **Buscar** o pulsa Enter.
   - Si existe, verás su nombre y tipo de cliente. Toca **Usar este cliente**.
   - Si no existe, aparece «No existe un cliente con ese documento. Regístralo para continuar.».
     Sigue en el paso 4.

3. **O busca por nombre.** Escribe en **Buscar por nombre** y toca al cliente en la lista. La
   lista muestra hasta seis coincidencias de esta sucursal.

4. **Registrar uno nuevo.** Con el documento ya escrito, completa **Nombre completo** (obligatorio),
   **Teléfono** y **Correo** (opcionales) y toca **Registrar y usar**. El cliente queda guardado en
   la sucursal y seleccionado en el ticket.

   <!-- captura: pos-cliente-nuevo | Formulario para registrar un cliente nuevo desde el punto de venta -->

## Consejos

- Escribe el documento siempre con el mismo formato (letra, guion y número). La búsqueda compara
  el documento completo: `V-12345678` y `12345678` no son el mismo.
- Antes de registrar, busca también por nombre: así evitas crear al mismo cliente dos veces.

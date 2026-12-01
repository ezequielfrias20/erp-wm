---
titulo: Gestionar al personal
modulo: Usuarios
permiso: editar
roles: [Administrador, Super Admin]
orden: 2
opcional: false
resumen: Editar perfiles, desactivarlos, reenviar la invitación o restablecer el acceso, regenerar el código de un vendedor y eliminar usuarios.
---

# Gestionar al personal

## Antes de empezar

- Para cambiar perfiles necesitas permiso para gestionar usuarios (por defecto, Administrador y
  Super Admin). Con permiso de sólo lectura (Gerente) ves la lista y el detalle, sin botones.
- Sólo un Super Admin puede editar a otro Super Admin y sólo un Super Admin puede eliminar
  usuarios.

## Buscar a una persona

1. Entra en **Usuarios** desde el menú lateral.
2. Escribe el nombre o el correo en **Buscar usuario…**, o filtra por cargo o por sucursal con las
   dos listas de al lado.
3. Toca a la persona. Se abre el **Detalle de usuario**, con su correo, teléfono, sucursal, si
   puede entrar al sistema («Puede iniciar sesión» o «Solo comisiones») y, en **Permisos por
   módulo**, lo que su rol le permite en cada módulo. Si es vendedor, verás también su **Código de
   comisión** y su **Comisión**.

   <!-- captura: usuarios-detalle | Panel Detalle de usuario con los botones Reenviar invitación, Editar usuario y Regenerar código -->

Todo lo que sigue se hace desde ese detalle.

## Editar un perfil

1. En el detalle, toca **Editar usuario**. Se abre **Editar perfil**, con los mismos datos del alta
   (ver [Dar de alta al personal](01-invitar.md)).
2. Cambia lo que haga falta y toca **Guardar**. Verás «Usuario actualizado.».

Ten en cuenta:

- **Rol o sucursal.** Al cambiarlos, cambia lo que la persona puede ver y hacer.
- **Pasar a Vendedor.** El sistema le asigna un código y lo muestra en el aviso
  («Usuario actualizado. Código vendedor: ___»). Si deja de ser Vendedor, pierde el código.
- **Comisión.** Si cambias el porcentaje, las ventas ya registradas conservan el porcentaje que
  tenían.
- **Correo.** Si lo cambias, cualquier enlace de invitación o de acceso que le hayas enviado antes
  deja de servir. Envíale uno nuevo (ver abajo) para que le llegue al correo nuevo.
- **Dar acceso a un perfil que no lo tenía.** Al activar **Acceso al sistema** y guardar, la
  invitación no se envía sola: envíala tú con **Reenviar invitación**.

## Desactivar o quitar el acceso

Si alguien deja de trabajar en {{empresa}} o no debe entrar por un tiempo, desactívalo en
lugar de eliminarlo: conserva su historial y se puede reactivar.

1. Toca **Editar usuario**.
2. Cambia **Estado** a **Inactivo** y toca **Guardar**.

Un perfil **Inactivo** no puede entrar al sistema y no aparece como vendedor en el punto de venta.

Si la persona debe seguir apareciendo como vendedor pero ya no debe entrar al sistema, deja el
estado en **Activo** y desactiva **Acceso al sistema**: su perfil queda sólo para comisiones.

## Reenviar la invitación o restablecer el acceso

En el detalle hay un botón para mandarle a la persona un enlace por correo. Su nombre depende de
si ya activó su cuenta:

| Botón | Cuándo aparece | Qué recibe la persona | El enlace caduca en |
|---|---|---|---|
| **Reenviar invitación** | Nunca ha entrado al sistema. | «Invitación al ERP · {{empresa}}» con **Activar cuenta**. | 7 días |
| **Restablecer acceso** | Ya tiene cuenta (por ejemplo, olvidó su contraseña). | «Restablece tu acceso · {{empresa}}» con **Definir contraseña**. | 24 horas |

1. Toca **Reenviar invitación** o **Restablecer acceso**.
2. Con **Restablecer acceso** te pide confirmar: «¿Enviar a ___ un enlace para definir una
   contraseña nueva? Su contraseña actual seguirá sirviendo hasta que use el enlace.». Acepta.
3. Verás «Invitación enviada.» o «Enlace para restablecer el acceso enviado.».

Cada enlace sirve una sola vez y cada envío anula el anterior: dile a la persona que use
siempre el correo más reciente. Al restablecer, su contraseña anterior sigue funcionando hasta que
use el enlace. Lo que verá la persona está en
[Activar tu cuenta](../primeros-pasos/01-activar-cuenta.md) y
[Entrar y salir del sistema](../primeros-pasos/02-entrar.md).

El botón no se puede tocar si el perfil está **Inactivo**, no tiene **Acceso al sistema** o no
tiene correo.

## Regenerar el código de un vendedor

Si el código secreto de un vendedor lo conoce alguien más, cámbialo:

1. En su detalle, toca **Regenerar código**.
2. Confirma «¿Regenerar el código secreto de ___? El código anterior dejará de servir.».
3. Verás «Nuevo código secreto: ___». El nuevo código queda en **Código de comisión**.

## Eliminar un usuario

Sólo un Super Admin puede hacerlo. No se puede eliminar a un Super Admin ni a uno mismo.

**Eliminar no se puede deshacer.** Se borran el perfil y su cuenta de acceso. Si tiene ventas
registradas como cajero o vendedor, no se elimina nada y verás «No se puede eliminar: tiene ventas
registradas. Desactívalo en su lugar.». Si sólo quieres que deje de entrar, desactívalo (ver arriba).

1. En el detalle, toca **Eliminar usuario** (o **Eliminar** dentro de **Editar perfil**).
2. Confirma «¿Eliminar a ___? Se eliminará su acceso al sistema.».
3. Verás «Usuario eliminado.».

## Problemas frecuentes

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| **Activa el usuario antes de reenviar la invitación.** | El perfil está **Inactivo**. | Cambia el estado a **Activo** y vuelve a enviar. |
| **Este perfil no tiene acceso por correo al sistema.** | El perfil no tiene **Acceso al sistema** o no tiene correo. | Edita el perfil, activa el acceso y escribe el correo. |
| «No se pudo enviar el correo: ___» | El correo no salió. | Revisa el correo de la persona e inténtalo de nuevo. Si se repite, avisa al soporte técnico. |
| «Usuario actualizado, pero no se pudo invalidar su enlace de acceso: ___» | Cambiaste el correo, pero el enlace anterior podría seguir sirviendo. | Envía un enlace nuevo: eso anula el anterior. |
| **Solo un Super Admin puede editar otro Super Admin.** | Intentaste cambiar a un Super Admin sin serlo. | Pídeselo a un Super Admin. |
| **Solo un Super Admin puede enviar el acceso de otro Super Admin.** | Intentaste reenviar la invitación o restablecer el acceso de un Super Admin sin serlo. | Pídeselo a un Super Admin. |
| **Solo un Super Admin puede eliminar usuarios.** | Tu rol no puede eliminar. | Desactiva el perfil o pídeselo a un Super Admin. |
| **No puedes eliminar tu propio usuario.** | Nadie puede eliminarse a sí mismo. | Pídeselo a otro Super Admin. |
| **No se puede eliminar un usuario Super Admin.** | Los Super Admin no se eliminan. | Cámbiale primero el rol, si de verdad debe irse. |

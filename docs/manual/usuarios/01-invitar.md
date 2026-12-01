---
titulo: Dar de alta al personal
modulo: Usuarios
permiso: editar
roles: [Administrador, Super Admin]
orden: 1
opcional: false
resumen: Crear el perfil de una persona, con acceso al sistema (por invitación) o sólo para comisiones, con su rol y su sucursal.
---

# Dar de alta al personal

En el sistema de {{empresa}} nadie se registra por su cuenta: cada persona tiene un perfil que
crea un administrador. Al crearlo decides qué rol tiene, en qué sucursal trabaja y si va a entrar
al sistema o no.

Hay dos tipos de perfil:

- **Con acceso al sistema:** la persona entra con su correo y su contraseña. Al guardar, le llega
  una invitación por correo para activar su cuenta.
- **Sin acceso al sistema:** un perfil interno, sin correo ni contraseña. Sirve para los
  vendedores que no usan el sistema pero a los que se les atribuyen ventas en caja y se les
  calcula la comisión.

## Antes de empezar

- Necesitas permiso para gestionar usuarios. Por defecto lo tienen los roles Administrador y Super
  Admin. El rol Gerente puede ver la lista, pero no crear ni cambiar perfiles.
- **Sólo un Super Admin puede crear otro Super Admin.** A los demás no les aparece ese rol en la
  lista.
- Si la persona va a entrar al sistema, ten a mano su correo personal: ahí le llegará la
  invitación y con ese correo entrará siempre.
- Revisa en [Roles y permisos](03-roles-y-permisos.md) qué puede hacer cada rol antes de elegirlo.

## Pasos

1. Entra en **Usuarios** desde el menú lateral y toca **Nuevo perfil**. Se abre **Crear perfil**.

   <!-- captura: usuarios-crear-perfil | Ventana Crear perfil con nombre, correo, acceso al sistema, cargo, sucursal y estado -->

2. Escribe el **Nombre completo** y, si quieres, el **Teléfono**.
3. Decide si entrará al sistema con **Acceso al sistema** («Actívalo solo si este perfil iniciará
   sesión con correo.»):
   - **Activado:** el **Correo** es obligatorio.
   - **Desactivado:** el correo es opcional y la persona no podrá entrar al sistema.
4. En **Cargo**, elige el rol. El rol decide qué módulos ve y qué puede hacer.
5. En **Sucursal**, elige la sucursal donde trabaja, o **Todas**:
   - Con una sucursal, la persona trabaja siempre en ella y no puede cambiarla.
   - Con **Todas**, puede elegir cualquier sucursal desde la barra superior (ver
     [Conocer la pantalla y cambiar de sucursal](../primeros-pasos/03-conocer-la-pantalla.md)).
6. Deja **Estado** en **Activo**.
7. **Si el cargo es Vendedor:**
   - En **Comisión (%)** escribe el porcentaje de comisión de sus ventas (viene en 2; entre 0 y
     100).
   - Verás el aviso «El sistema generará un código secreto de 4 dígitos al guardar.».
8. Antes de guardar, el recuadro azul te confirma lo que va a pasar: «Se creará el perfil y se
   enviará un correo con el enlace de activación.» o «Se creará un perfil interno para comisiones,
   sin correo ni acceso al ERP.».
9. Toca **Guardar**.

## Qué pasa después

- Verás uno de estos avisos:

  | Aviso | Qué significa |
  |---|---|
  | **Usuario creado e invitación enviada.** | El perfil tiene acceso y la invitación salió. |
  | «Usuario creado e invitación enviada. Código secreto: ___» | Igual, y además es vendedor: ese es su código. |
  | «Vendedor creado. Código secreto: ___» | Vendedor sin acceso al sistema, con su código. |
  | **Perfil creado.** | Perfil sin acceso al sistema y sin código (no es vendedor). |

- **Si tiene acceso al sistema:** le llega un correo con el asunto «Invitación al ERP ·
  {{empresa}}» y el botón **Activar cuenta**. El enlace caduca en 7 días y sirve una sola vez.
  Con él define su contraseña: ver [Activar tu cuenta](../primeros-pasos/01-activar-cuenta.md).
  Si no le llega o caduca, envíale otra desde su detalle (ver
  [Gestionar al personal](02-gestionar.md)).
- La persona aparece en la lista de **Usuarios**. En la columna **Acceso** verás «Sistema» si
  entra al sistema o «Comisión» si es un perfil interno. **Último acceso** se llena cuando entra
  por primera vez.
- **Vendedores:** el código de 4 dígitos queda en su detalle, en **Código de comisión**. En caja
  aparece en la lista **Vendedor** del punto de venta, tenga o no acceso al sistema. Cada venta
  guarda el porcentaje de comisión que tenía en ese momento.

  <!-- captura: usuarios-lista | Lista de usuarios con las columnas Cargo, Sucursal, Estado y Acceso -->

## Problemas frecuentes

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| **El correo es obligatorio cuando el perfil tendrá acceso al sistema.** | Activaste **Acceso al sistema** sin escribir el correo. | Escribe el correo o desactiva el acceso. |
| **La comisión del vendedor debe estar entre 0% y 100%.** | El porcentaje no es válido. | Escribe un número de 0 a 100 (usa punto para los decimales). |
| **Solo un Super Admin puede crear o asignar otro Super Admin.** | Intentaste dar el rol Super Admin sin serlo. | Pide a un Super Admin que lo haga. |
| «No se pudo enviar el correo: ___» | El perfil sí se creó, pero la invitación no salió. | Revisa que el correo esté bien escrito y vuelve a enviarla con **Reenviar invitación**. Si el aviso se repite, avisa al soporte técnico. |
| **No tienes permiso para gestionar usuarios.** | Tu rol sólo puede ver la lista. | Pide el alta a un administrador. |

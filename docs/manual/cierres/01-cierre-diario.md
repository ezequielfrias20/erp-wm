---
titulo: Hacer el cierre de caja del día
modulo: Ventas
permiso: editar
roles: [Cajero, Vendedor, Gerente, Administrador, Super Admin]
orden: 1
opcional: false
resumen: Comparar lo que registró el sistema con lo que hay en caja y guardar el cierre de la sucursal.
---

# Hacer el cierre de caja del día

Al final del día se cuenta el dinero recibido por cada método de pago y se compara con lo que
registró el sistema. El cierre guarda esa comparación y deja un ticket impreso con lo registrado,
lo confirmado y las diferencias.

## Antes de empezar

- **Cierra después de la última venta.** El cierre es una foto: las ventas que se registren
  después para esa fecha **no** se suman. Además, cada sucursal tiene **un solo cierre por día**:
  una vez guardado no se puede rehacer ni editar.
- **Ten a mano lo recibido por cada método**: el efectivo contado (dólares y bolívares) y lo que
  muestran el banco, los puntos de venta, Zelle, Binance, etc.
- Para **guardar** necesitas permiso para registrar ventas. Con permiso de solo lectura puedes
  consultar los cierres, pero no guardarlos.
- Cada persona cierra **su sucursal**. Sólo el rol Super Admin puede elegir otra.

## Pasos

1. Entra en **Cierres diarios** desde el menú lateral, o desde el punto de venta con el botón
   **Cierre diario**.

   <!-- captura: cierre-vista-previa | Pantalla de cierre diario con la tabla por modalidad de pago -->

2. Revisa **Sucursal** y **Fecha** (por defecto, hoy). Si cambias alguno, toca **Consultar**.
3. Arriba de la tabla verás cuántas ventas pagadas tiene el día y hasta qué hora está registrado.
4. La tabla agrupa el dinero por cuenta. Cada renglón es un método en su moneda:
   - **Registrado**: lo que el sistema dice que entró por ese método.
   - **Confirmado**: escribe aquí **lo que realmente recibiste**.
   - **Diferencia**: se calcula sola. En verde si cuadra; en ámbar si sobra o falta.

   Los métodos que no tuvieron movimiento ya vienen en **0.00**. Todos los renglones deben tener
   un monto confirmado, aunque sea 0.

5. Revisa los totales de cada grupo (en USD y en VES).
6. Si algo no cuadra, explícalo en **Observaciones (opcional)**: por ejemplo, «Faltan Bs 50 de
   cambio dado de más» o «Pago Móvil de la venta FAC-… llegó mañana».
7. Toca **Guardar cierre**. Verás «Cierre diario guardado.».

## Qué pasa después

- La pantalla muestra **Cierre guardado** y el **Ticket de cierre**. Toca **Imprimir ticket 80
  mm** para imprimirlo y archivarlo con el dinero del día.

  <!-- captura: cierre-ticket | Ticket de cierre listo para imprimir -->

- El ticket incluye la sucursal, la fecha, quién cerró, la hora, el número de ventas, cada método
  con lo registrado, lo confirmado y la diferencia, los totales y las observaciones.
- El cierre aparece en **Cierres guardados**, a la derecha (los últimos 60 de la sucursal). Toca
  uno para verlo o reimprimirlo.

## Cómo leer los grupos

| Grupo | Qué incluye | ¿Suma a la caja? |
|---|---|---|
| **Caja de la sucursal** | Todo lo cobrado en la sucursal, por método. Incluye la inicial de las ventas Cashea en tienda, bajo el método con que se pagó. | Sí |
| **Cashea Online** (si aplica) | Las iniciales de las ventas Cashea Online («Cashea Online · Pago Móvil», etc.). | No: va a otra cuenta |
| **Depósito Cashea** (si aplica) | Lo que Cashea depositó y se concilió ese día. | No: es otra cuenta |

Lo que Cashea financia (por cobrar) **no** entra al cierre: no es dinero recibido ese día.

Si ves un renglón «Histórico · …» con el aviso «Venta antigua sin detalle de pagos; verifica el
monto recibido.», es una venta registrada antes de que el sistema guardara el detalle de cada
pago. Confirma el monto real.

## Problemas frecuentes

| Aviso | Qué significa | Qué hacer |
|---|---|---|
| **Confirma el monto de ___ en ___.** | Hay un renglón sin monto confirmado o con un formato inválido. | Escribe el monto (usa punto para los decimales, máximo dos). |
| **Esta sucursal ya tiene un cierre guardado para la fecha** | Alguien ya cerró ese día. | Búscalo en **Cierres guardados**. No se puede guardar otro. |
| **Los métodos de pago cambiaron. Actualiza la vista previa** | Se activó o desactivó un método mientras cerrabas. | Recarga la página y vuelve a confirmar los montos. |
| **No hay una sucursal disponible para cerrar.** | Tu usuario no tiene una sucursal asignada. | Pide a un administrador que te asigne una en **Usuarios**. |
| **Tu acceso permite consultar, pero no guardar cierres.** | Tu rol sólo puede ver ventas. | Pide a quien tenga permiso que haga el cierre. |

## Consejos

- No registres ventas mientras haces el cierre. Si se cuela una, recarga la página antes de
  guardar para que el «Registrado» la incluya.
- Las diferencias no bloquean el cierre: se guardan tal cual. Lo importante es explicarlas en
  **Observaciones**.

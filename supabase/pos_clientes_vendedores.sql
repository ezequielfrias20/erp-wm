-- POS: quien puede vender puede registrar al cliente de la venta.
--
-- Antes, crear un cliente exigía Clientes nivel 2; el rol Cajero (Clientes 1) no podía
-- dar de alta al cliente desde el punto de venta y la venta quedaba bloqueada. Ahora el
-- alta se permite también con Ventas nivel 2. Editar y borrar clientes sigue exigiendo
-- Clientes nivel 2.
--
-- Se aplica junto con online_orders_sale.sql (create_sale acepta como vendedor a
-- cualquier perfil activo cuyo rol tenga Ventas nivel 2; sólo el rol Vendedor cobra
-- comisión). Idempotente.

drop policy if exists customers_ins on wm.customers;
create policy customers_ins on wm.customers
  for insert to authenticated
  with check ((select wm.has_module('Clientes', 2)) or (select wm.has_module('Ventas', 2)));

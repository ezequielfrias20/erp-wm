-- POS: el cajero registra clientes y puede figurar como vendedor (sin comisión).
-- Todo se deshace. Correr desde la raíz contra una base con el bootstrap aplicado:
--   psql "$DB" -X -f supabase/tests/pos_clientes_vendedores_rollback.sql
\set ON_ERROR_STOP 1
begin;

\i supabase/online_orders_sale.sql
\i supabase/pos_clientes_vendedores.sql
\i supabase/pos_clientes_vendedores.sql

alter table wm.sales alter column invoice_number
  set default ('TEST-' || gen_random_uuid()::text);

create temporary table t_ids (name text primary key, id uuid not null);
grant select on pg_temp.t_ids to authenticated;

do $$
declare
  v_branch uuid;
  v_product uuid;
  v_variant uuid;
  v_cajero_user uuid := gen_random_uuid();
  v_inv_user uuid := gen_random_uuid();
  v_cajero uuid;
  v_inventario uuid;
  v_vendedor uuid;
begin
  select id into v_branch from wm.branches order by id limit 1;
  if v_branch is null then raise exception 'prueba sin datos: falta una sucursal'; end if;

  insert into wm.products (name)
    values ('Producto de prueba POS') returning id into v_product;
  insert into wm.product_variants (product_id, sku, price, cost)
    values (v_product, 'TEST-POS-' || substr(gen_random_uuid()::text, 1, 8), 20, 5)
    returning id into v_variant;
  insert into wm.inventory (variant_id, branch_id, quantity) values (v_variant, v_branch, 5);

  insert into auth.users (id, email, aud, role)
    values (v_cajero_user, 'cajero.prueba@example.test', 'authenticated', 'authenticated'),
           (v_inv_user, 'inventario.prueba@example.test', 'authenticated', 'authenticated');
  insert into wm.profiles (full_name, email, role, status, system_access, user_id, branch_id, commission_pct)
    values ('Cajero de prueba', 'cajero.prueba@example.test', 'Cajero', 'Activo', true, v_cajero_user, v_branch, 2)
    returning id into v_cajero;
  insert into wm.profiles (full_name, email, role, status, system_access, user_id, branch_id)
    values ('Inventario de prueba', 'inventario.prueba@example.test', 'Inventario', 'Activo', true, v_inv_user, v_branch)
    returning id into v_inventario;
  insert into wm.profiles (full_name, role, status, system_access, commission_pct)
    values ('Vendedor de prueba', 'Vendedor', 'Activo', false, 3)
    returning id into v_vendedor;

  insert into pg_temp.t_ids values
    ('branch', v_branch), ('variant', v_variant), ('cajero_user', v_cajero_user),
    ('inv_user', v_inv_user), ('cajero', v_cajero), ('inventario', v_inventario),
    ('vendedor', v_vendedor);
end $$;

-- 1. El cajero (Clientes 1, Ventas 2) registra un cliente y vende siendo su propio vendedor.
select set_config('request.jwt.claims',
  json_build_object('sub', (select id from pg_temp.t_ids where name = 'cajero_user'),
                    'role', 'authenticated')::text, true);
set local role authenticated;
do $$
declare
  v_branch uuid := (select id from pg_temp.t_ids where name = 'branch');
  v_variant uuid := (select id from pg_temp.t_ids where name = 'variant');
  v_cajero uuid := (select id from pg_temp.t_ids where name = 'cajero');
  v_vendedor uuid := (select id from pg_temp.t_ids where name = 'vendedor');
  v_customer uuid;
  v_sale wm.sales;
begin
  insert into wm.customers (name, document, branch_id)
    values ('Cliente de prueba POS', 'V-00000001', v_branch) returning id into v_customer;

  v_sale := wm.create_sale(v_branch, v_customer,
    pg_catalog.jsonb_build_array(pg_catalog.jsonb_build_object(
      'method', 'Efectivo USD', 'currency', 'USD', 'amount', 20, 'amount_usd', 20)),
    0, 36,
    pg_catalog.jsonb_build_array(pg_catalog.jsonb_build_object(
      'variant_id', v_variant, 'description', 'P', 'quantity', 1, 'unit_price', 20, 'cost', 5)),
    p_seller_id => v_cajero);
  if v_sale.seller_id <> v_cajero or v_sale.seller_commission_pct <> 0 then
    raise exception 'el cajero debe poder ser vendedor y sin comisión (comisión: %)',
      v_sale.seller_commission_pct;
  end if;

  -- El rol Vendedor conserva su comisión.
  v_sale := wm.create_sale(v_branch, v_customer,
    pg_catalog.jsonb_build_array(pg_catalog.jsonb_build_object(
      'method', 'Efectivo USD', 'currency', 'USD', 'amount', 20, 'amount_usd', 20)),
    0, 36,
    pg_catalog.jsonb_build_array(pg_catalog.jsonb_build_object(
      'variant_id', v_variant, 'description', 'P', 'quantity', 1, 'unit_price', 20, 'cost', 5)),
    p_seller_id => v_vendedor);
  if v_sale.seller_commission_pct <> 3 then
    raise exception 'el vendedor debe conservar su comisión (comisión: %)', v_sale.seller_commission_pct;
  end if;

  -- El cajero sigue sin poder editar clientes (Clientes 1).
  update wm.customers set name = 'Editado' where id = v_customer;
  if (select name from wm.customers where id = v_customer) <> 'Cliente de prueba POS' then
    raise exception 'el cajero no debe poder editar clientes';
  end if;
end $$;
reset role;

-- 2. Un rol sin Ventas 2 (Inventario) no puede ser vendedor.
select set_config('request.jwt.claims',
  json_build_object('sub', (select id from pg_temp.t_ids where name = 'cajero_user'),
                    'role', 'authenticated')::text, true);
set local role authenticated;
do $$
declare
  v_branch uuid := (select id from pg_temp.t_ids where name = 'branch');
  v_variant uuid := (select id from pg_temp.t_ids where name = 'variant');
  v_inventario uuid := (select id from pg_temp.t_ids where name = 'inventario');
begin
  perform wm.create_sale(v_branch, null,
    pg_catalog.jsonb_build_array(pg_catalog.jsonb_build_object(
      'method', 'Efectivo USD', 'currency', 'USD', 'amount', 20, 'amount_usd', 20)),
    0, 36,
    pg_catalog.jsonb_build_array(pg_catalog.jsonb_build_object(
      'variant_id', v_variant, 'description', 'P', 'quantity', 1, 'unit_price', 20, 'cost', 5)),
    p_seller_id => v_inventario);
  raise exception 'un perfil de Inventario no debe poder ser vendedor';
exception when others then
  if sqlerrm <> 'El vendedor seleccionado no es válido o está inactivo' then raise; end if;
end $$;
reset role;

-- 3. Inventario (Clientes 1, Ventas 1) sigue sin poder registrar clientes.
select set_config('request.jwt.claims',
  json_build_object('sub', (select id from pg_temp.t_ids where name = 'inv_user'),
                    'role', 'authenticated')::text, true);
set local role authenticated;
do $$
begin
  insert into wm.customers (name) values ('No debería existir');
  raise exception 'Inventario no debe poder registrar clientes';
exception when insufficient_privilege then
  null;
end $$;
reset role;

select 'OK: pos_clientes_vendedores' as resultado;
rollback;

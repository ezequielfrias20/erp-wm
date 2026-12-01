-- Candado de la matriz de permisos y venta de productos desactivados. Todo se deshace.
--   psql "$DB" -X -f supabase/tests/role_permissions_guard_rollback.sql
\set ON_ERROR_STOP 1
begin;

\i supabase/v_inventory_online_held.sql
\i supabase/online_orders_sale.sql
\i supabase/role_permissions_guard.sql
\i supabase/role_permissions_guard.sql

alter table wm.sales alter column invoice_number
  set default ('TEST-' || gen_random_uuid()::text);

create temporary table t_ids (name text primary key, id uuid not null);
grant select on pg_temp.t_ids to authenticated;

do $$
declare
  v_admin_user uuid := gen_random_uuid();
  v_sa_user uuid := gen_random_uuid();
  v_branch uuid;
  v_product uuid;
  v_variant uuid;
  v_seller uuid;
begin
  select id into v_branch from wm.branches order by id limit 1;
  insert into auth.users (id, email, aud, role) values
    (v_admin_user, 'admin.prueba@example.test', 'authenticated', 'authenticated'),
    (v_sa_user, 'sa.prueba@example.test', 'authenticated', 'authenticated');
  insert into wm.profiles (full_name, email, role, status, system_access, user_id) values
    ('Admin de prueba', 'admin.prueba@example.test', 'Administrador', 'Activo', true, v_admin_user),
    ('SA de prueba', 'sa.prueba@example.test', 'Super Admin', 'Activo', true, v_sa_user);
  insert into wm.profiles (full_name, role, status, system_access)
    values ('Vendedor de prueba', 'Vendedor', 'Activo', false) returning id into v_seller;
  insert into wm.products (name, is_active) values ('Producto inactivo de prueba', false)
    returning id into v_product;
  insert into wm.product_variants (product_id, sku, price, cost)
    values (v_product, 'TEST-INACT-' || substr(gen_random_uuid()::text, 1, 8), 10, 5)
    returning id into v_variant;
  insert into wm.inventory (variant_id, branch_id, quantity) values (v_variant, v_branch, 5);
  insert into pg_temp.t_ids values ('admin_user', v_admin_user), ('sa_user', v_sa_user),
    ('branch', v_branch), ('variant', v_variant), ('seller', v_seller);

  -- Punto de partida conocido (la matriz sembrada puede variar por negocio).
  update wm.role_permissions set level = 1 where role = 'Administrador' and module = 'Configuración';
  update wm.role_permissions set level = 2 where role = 'Administrador' and module = 'Usuarios';
  update wm.role_permissions set level = 0 where role = 'Cajero' and module = 'Configuración';
end $$;

-- 1. Administrador: no puede subirse ni subir a otros por encima de su nivel.
select set_config('request.jwt.claims',
  json_build_object('sub', (select id from pg_temp.t_ids where name = 'admin_user'),
                    'role', 'authenticated')::text, true);
set local role authenticated;
do $$
begin
  begin
    update wm.role_permissions set level = 2 where role = 'Administrador' and module = 'Configuración';
    raise exception 'FALLO: el Administrador se subió sus propios permisos';
  exception when insufficient_privilege then null;
  end;
  begin
    update wm.role_permissions set level = 2 where role = 'Cajero' and module = 'Configuración';
    raise exception 'FALLO: el Administrador dio más acceso del que tiene';
  exception when insufficient_privilege then null;
  end;
  begin
    update wm.role_permissions set level = 0 where role = 'Super Admin' and module = 'Ventas';
    raise exception 'FALLO: el Administrador cambió permisos de Super Admin';
  exception when insufficient_privilege then null;
  end;
  -- Dentro de su propio nivel sí puede.
  update wm.role_permissions set level = 1 where role = 'Cajero' and module = 'Configuración';
  if (select level from wm.role_permissions where role = 'Cajero' and module = 'Configuración') <> 1 then
    raise exception 'FALLO: el Administrador no pudo dar acceso dentro de su nivel';
  end if;
end $$;
reset role;

-- 2. Super Admin: sin restricción.
select set_config('request.jwt.claims',
  json_build_object('sub', (select id from pg_temp.t_ids where name = 'sa_user'),
                    'role', 'authenticated')::text, true);
set local role authenticated;
do $$
begin
  update wm.role_permissions set level = 2 where role = 'Administrador' and module = 'Configuración';
  if (select level from wm.role_permissions where role = 'Administrador' and module = 'Configuración') <> 2 then
    raise exception 'FALLO: el Super Admin no pudo cambiar la matriz';
  end if;
end $$;

-- 3. Un producto desactivado no se vende en caja.
do $$
declare
  v_branch uuid := (select id from pg_temp.t_ids where name = 'branch');
  v_variant uuid := (select id from pg_temp.t_ids where name = 'variant');
  v_seller uuid := (select id from pg_temp.t_ids where name = 'seller');
begin
  if (select is_active from wm.v_inventory where variant_id = v_variant and branch_id = v_branch) then
    raise exception 'FALLO: v_inventory marca activo un producto desactivado';
  end if;
  begin
    perform wm.create_sale(v_branch, null,
      pg_catalog.jsonb_build_array(pg_catalog.jsonb_build_object(
        'method', 'Efectivo USD', 'currency', 'USD', 'amount', 10, 'amount_usd', 10)),
      0, 36,
      pg_catalog.jsonb_build_array(pg_catalog.jsonb_build_object(
        'variant_id', v_variant, 'description', 'X', 'quantity', 1, 'unit_price', 10, 'cost', 5)),
      p_seller_id => v_seller);
    raise exception 'FALLO: se vendió un producto desactivado';
  exception when others then
    if sqlerrm not like 'No se puede vender un producto desactivado:%' then raise; end if;
  end;
end $$;
reset role;

select 'OK: role_permissions_guard + productos desactivados' as resultado;
rollback;

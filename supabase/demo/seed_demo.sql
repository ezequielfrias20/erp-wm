-- =============================================================================
--  Datos de demostración (ficticios y genéricos) para las capturas del manual.
--
--  SÓLO para una base local recién creada con bootstrap/01_schema.sql, 02_seed.sql y
--  03_owner.sql. Nunca contra un negocio real: inserta personal, clientes y ventas.
--
--    psql "$DB" -X -v ON_ERROR_STOP=1 -v acceso_demo=… -v owner_email=… \
--      -f supabase/demo/seed_demo.sql
--
--  La contraseña llega por variable (la genera scripts/manual/generar-capturas.sh); no se
--  escribe en el repo. Los correos usan el dominio reservado .test.
-- =============================================================================

\if :{?acceso_demo}
\else
  \echo '>>> ERROR: falta -v acceso_demo=...'
  \quit 1
\endif
\if :{?owner_email}
\else
  \echo '>>> ERROR: falta -v owner_email=...'
  \quit 1
\endif

\set ON_ERROR_STOP 1
begin;

-- Candado: sólo sobre una base sin ventas (recién creada).
do $$
begin
  if exists (select 1 from wm.sales) then
    raise exception 'seed_demo.sql es sólo para una base nueva: ya hay ventas';
  end if;
end $$;

-- ---------- Empresa y sucursales ----------------------------------------------
update wm.settings
   set rif = 'J-00000000-0',
       fiscal_address = 'Av. Principal, Edificio Demo, Local 1',
       phone = '+58 212 000 0000',
       primary_color = '#0EA5E9'
 where id = 1;

update wm.branches
   set code = 'S01', city = 'Centro', name = 'Tienda Centro',
       address = 'Av. Principal, Local 1', phone = '+58 212 000 0001',
       monthly_goal = 15000, color = '#0EA5E9', map_x = 42, map_y = 38,
       online_enabled = true
 where code = 'S01';

insert into wm.branches (code, city, name, address, phone, monthly_goal, color, map_x, map_y, is_active, online_enabled)
values ('S02', 'Norte', 'Tienda Norte', 'Calle 2, Centro Comercial Norte', '+58 212 000 0002',
        10000, '#10B981', 58, 22, true, false);

-- ---------- Catálogo ----------------------------------------------------------
insert into wm.categories (name, slug, sort_order, is_active) values
  ('Uniformes', 'uniformes', 1, true),
  ('Accesorios', 'accesorios', 2, true);

insert into wm.categories (name, slug, sort_order, is_active, parent_id, option_type_id, requires_color)
select v.name, v.slug, v.sort_order, true,
       (select id from wm.categories where slug = v.dept),
       (select id from wm.option_types where code = v.opt),
       v.requires_color
from (values
  ('Batas', 'batas', 1, 'uniformes', 'talla', true),
  ('Conjuntos quirúrgicos', 'conjuntos-quirurgicos', 2, 'uniformes', 'talla', true),
  ('Gorros', 'gorros', 1, 'accesorios', 'amarre', true),
  ('Estetoscopios', 'estetoscopios', 2, 'accesorios', null, true)
) as v(name, slug, sort_order, dept, opt, requires_color);

insert into wm.brands (name, slug, description, is_active) values
  ('Clínica Pro', 'clinica-pro', 'Uniformes clínicos de uso diario.', true),
  ('MedWear', 'medwear', 'Línea premium con tela antifluidos.', true),
  ('Andes Salud', 'andes-salud', 'Accesorios para profesionales de la salud.', true);

insert into wm.colors (name, slug, hex, sort_order, family_id, is_active)
select v.name, v.slug, v.hex, v.sort_order, (select id from wm.color_families where slug = v.fam), true
from (values
  ('Azul marino', 'azul-marino', '#1E3A5F', 1, 'azules'),
  ('Celeste', 'celeste', '#7DD3FC', 2, 'azules'),
  ('Verde quirúrgico', 'verde-quirurgico', '#2F855A', 3, 'verdes'),
  ('Vino', 'vino', '#7F1D1D', 4, 'rojos'),
  ('Rosado', 'rosado', '#F9A8D4', 5, 'rosados'),
  ('Negro', 'negro', '#111827', 6, 'neutros'),
  ('Blanco', 'blanco', '#F9FAFB', 7, 'neutros')
) as v(name, slug, hex, sort_order, fam);

-- Productos: (nombre, categoría, marca, precio, costo, descripción)
insert into wm.products (name, description, category_id, brand_id, is_active, visible_in_catalog)
select v.name, v.descr,
       (select id from wm.categories where slug = v.cat),
       (select id from wm.brands where slug = v.brand), true, true
from (values
  ('Bata clásica manga larga', 'batas', 'clinica-pro', 'Bata de laboratorio con tres bolsillos y botones de presión.'),
  ('Bata ejecutiva', 'batas', 'medwear', 'Corte entallado, tela antifluidos y cuello sport.'),
  ('Conjunto quirúrgico básico', 'conjuntos-quirurgicos', 'clinica-pro', 'Blusa cuello V y pantalón con cordón.'),
  ('Conjunto quirúrgico stretch', 'conjuntos-quirurgicos', 'medwear', 'Tela elástica en cuatro direcciones y bolsillos cargo.'),
  ('Conjunto jogger', 'conjuntos-quirurgicos', 'medwear', 'Pantalón jogger con puño y blusa de cuello redondo.'),
  ('Gorro quirúrgico estampado', 'gorros', 'andes-salud', 'Gorro de algodón ajustable.'),
  ('Gorro quirúrgico liso', 'gorros', 'andes-salud', 'Gorro de algodón liso, ajustable.'),
  ('Estetoscopio doble campana', 'estetoscopios', 'andes-salud', 'Diafragma y campana de acero inoxidable.'),
  -- Sin descripción a propósito: queda «Incompleto» para la captura del indicador de tienda.
  ('Estetoscopio pediátrico', 'estetoscopios', 'andes-salud', null),
  ('Bata para paciente', 'batas', 'clinica-pro', 'Bata con amarre trasero.')
) as v(name, cat, brand, descr);

-- Variantes: producto × color × opción, con SKU y precio.
insert into wm.product_variants (product_id, sku, price, cost, is_active, color_id, option_value_id, color, color_hex, size)
select p.id, v.sku, v.price, v.cost, true, c.id, ov.id, c.name, c.hex, ov.label
from (values
  ('Bata clásica manga larga', 'BAT-CLA-BL-S', 'blanco', 's', 45, 22),
  ('Bata clásica manga larga', 'BAT-CLA-BL-M', 'blanco', 'm', 45, 22),
  ('Bata clásica manga larga', 'BAT-CLA-BL-L', 'blanco', 'l', 45, 22),
  ('Bata ejecutiva', 'BAT-EJE-BL-M', 'blanco', 'm', 65, 31),
  ('Bata ejecutiva', 'BAT-EJE-AM-M', 'azul-marino', 'm', 68, 33),
  ('Conjunto quirúrgico básico', 'CON-BAS-AM-S', 'azul-marino', 's', 35, 16),
  ('Conjunto quirúrgico básico', 'CON-BAS-AM-M', 'azul-marino', 'm', 35, 16),
  ('Conjunto quirúrgico básico', 'CON-BAS-VQ-M', 'verde-quirurgico', 'm', 35, 16),
  ('Conjunto quirúrgico básico', 'CON-BAS-VI-L', 'vino', 'l', 35, 16),
  ('Conjunto quirúrgico stretch', 'CON-STR-CE-S', 'celeste', 's', 58, 27),
  ('Conjunto quirúrgico stretch', 'CON-STR-CE-M', 'celeste', 'm', 58, 27),
  ('Conjunto quirúrgico stretch', 'CON-STR-NE-M', 'negro', 'm', 58, 27),
  ('Conjunto jogger', 'CON-JOG-RO-S', 'rosado', 's', 62, 29),
  ('Conjunto jogger', 'CON-JOG-AM-L', 'azul-marino', 'l', 62, 29),
  ('Gorro quirúrgico estampado', 'GOR-EST-RO-TI', 'rosado', 'tiras', 12, 4),
  ('Gorro quirúrgico liso', 'GOR-LIS-AM-EL', 'azul-marino', 'elastica', 10, 3.5),
  ('Gorro quirúrgico liso', 'GOR-LIS-VQ-EL', 'verde-quirurgico', 'elastica', 10, 3.5),
  ('Estetoscopio doble campana', 'EST-DOB-NE', 'negro', null, 85, 42),
  ('Estetoscopio pediátrico', 'EST-PED-CE', 'celeste', null, 70, 34),
  ('Bata para paciente', 'BAT-PAC-CE-UN', 'celeste', 'unica', 18, 7)
) as v(product, sku, color, opt, price, cost)
join wm.products p on p.name = v.product
join wm.colors c on c.slug = v.color
left join wm.categories cat on cat.id = p.category_id
left join wm.option_values ov on ov.slug = v.opt and ov.option_type_id = cat.option_type_id;

-- Existencias por sucursal (algunas bajo el mínimo y una agotada).
insert into wm.inventory (variant_id, branch_id, quantity, reserved, min_stock)
select pv.id, b.id,
       case when b.code = 'S01' then 6 + (abs(hashtext(pv.sku)) % 20) else 2 + (abs(hashtext(pv.sku || 'n')) % 12) end,
       0,
       5
from wm.product_variants pv cross join wm.branches b;
update wm.inventory i set quantity = 3
  from wm.product_variants pv, wm.branches b
 where pv.id = i.variant_id and b.id = i.branch_id and b.code = 'S01' and pv.sku in ('BAT-EJE-AM-M', 'GOR-EST-RO-TI');
update wm.inventory i set quantity = 0
  from wm.product_variants pv, wm.branches b
 where pv.id = i.variant_id and b.id = i.branch_id and b.code = 'S02' and pv.sku = 'EST-PED-CE';

-- ---------- Clientes ----------------------------------------------------------
insert into wm.customers (name, document, phone, email, segment, city, branch_id, notes)
select v.name, v.doc, v.phone, v.email, v.segment, v.city,
       (select id from wm.branches where code = v.branch), v.notes
from (values
  ('María Fernanda Rojas', 'V-12345601', '+584121000001', 'maria.rojas@example.test', 'VIP', 'Centro', 'S01', 'Prefiere tallas S en conjuntos.'),
  ('José Gregorio Pérez', 'V-12345602', '+584121000002', null, 'Frecuente', 'Centro', 'S01', null),
  ('Ana Lucía Méndez', 'V-12345603', '+584121000003', 'ana.mendez@example.test', 'Frecuente', 'Centro', 'S01', null),
  ('Carlos Eduardo Silva', 'V-12345604', '+584121000004', null, 'Nuevo', 'Centro', 'S01', null),
  ('Luisa Valentina Ortega', 'V-12345605', '+584121000005', null, 'Nuevo', 'Centro', 'S01', null),
  ('Clínica Ejemplo C.A.', 'J-12345606-0', '+582120000006', 'compras@clinica.example.test', 'VIP', 'Centro', 'S01', 'Compras corporativas.'),
  ('Pedro Antonio Lugo', 'V-12345607', '+584121000007', null, 'Inactivo', 'Centro', 'S01', null),
  ('Gabriela Torres', 'V-12345608', '+584121000008', null, 'Nuevo', 'Norte', 'S02', null),
  ('Ricardo Salazar', 'V-12345609', '+584121000009', null, 'Frecuente', 'Norte', 'S02', null),
  ('Daniela Castillo', 'V-12345610', '+584121000010', null, 'Nuevo', 'Norte', 'S02', null),
  ('Andrés Rivas', 'V-12345611', '+584121000011', null, 'Nuevo', 'Centro', 'S01', null),
  ('Sofía Hernández', 'V-12345612', '+584121000012', null, 'Nuevo', 'Centro', 'S01', null)
) as v(name, doc, phone, email, segment, city, branch, notes);

-- ---------- Personal ----------------------------------------------------------
create extension if not exists pgcrypto with schema extensions;
select set_config('demo.acceso', :'acceso_demo', true);

do $$
declare
  v_person record;
  v_user uuid;
begin
  for v_person in
    select * from (values
      ('Carla Cajera', 'cajero@demo.test', 'Cajero', 'S01'),
      ('Gustavo Gerente', 'gerente@demo.test', 'Gerente', null),
      ('Irene Inventario', 'inventario@demo.test', 'Inventario', 'S01'),
      ('Víctor Vendedor', 'vendedor@demo.test', 'Vendedor', 'S01')
    ) as t(full_name, email, role, branch)
  loop
    v_user := gen_random_uuid();
    insert into auth.users (
      instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
      confirmation_token, recovery_token, email_change_token_new, email_change_token_current,
      email_change, email_change_confirm_status, reauthentication_token, phone_change,
      phone_change_token, is_sso_user, is_anonymous, raw_app_meta_data, raw_user_meta_data,
      created_at, updated_at
    ) values (
      '00000000-0000-0000-0000-000000000000', v_user, 'authenticated', 'authenticated',
      v_person.email, extensions.crypt(current_setting('demo.acceso'), extensions.gen_salt('bf')),
      now(), '', '', '', '', '', 0, '', '', '', false, false,
      '{"provider":"email","providers":["email"]}'::jsonb,
      jsonb_build_object('full_name', v_person.full_name), now(), now()
    );
    insert into auth.identities (id, provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
    values (gen_random_uuid(), v_user::text, v_user,
            jsonb_build_object('sub', v_user::text, 'email', v_person.email, 'email_verified', true, 'phone_verified', false),
            'email', now(), now(), now());
    insert into wm.profiles (full_name, email, role, status, system_access, user_id, branch_id, commission_pct, employee_code)
    values (v_person.full_name, v_person.email, v_person.role, 'Activo', true, v_user,
            (select id from wm.branches where code = v_person.branch),
            case when v_person.role = 'Vendedor' then 3 else 0 end,
            case when v_person.role = 'Vendedor' then '4821' end);
  end loop;
end $$;

-- Vendedora sin acceso al sistema (sólo comisiones).
insert into wm.profiles (full_name, role, status, system_access, branch_id, commission_pct, employee_code)
values ('Valeria Vendedora', 'Vendedor', 'Activo', false, (select id from wm.branches where code = 'S02'), 2.5, '7314');

-- ---------- Ventas (como el Super Admin, por wm.create_sale) ------------------
create temporary table demo_sales (sale_id uuid primary key, days_ago int not null);
grant insert, select on pg_temp.demo_sales to authenticated;

-- p_pay: usd | pm | zelle | mixto | cashea-tienda | cashea-online-0
create function pg_temp.demo_sale(
  p_days int, p_branch text, p_doc text, p_seller text, p_items jsonb,
  p_pay text, p_discount numeric default 0
) returns void language plpgsql as $f$
declare
  v_rate numeric := 900;
  v_items jsonb := '[]'::jsonb;
  v_item jsonb;
  v_variant record;
  v_subtotal numeric := 0;
  v_total numeric;
  v_initial numeric;
  v_payments jsonb;
  v_cashea jsonb;
  v_sale wm.sales;
  v_ref text := lpad((abs(hashtext(p_doc || p_days || p_pay)) % 1000000)::text, 6, '0');
begin
  for v_item in select value from jsonb_array_elements(p_items) loop
    select pv.id, pv.price, pv.cost, p.name, pv.color, pv.size into v_variant
      from wm.product_variants pv join wm.products p on p.id = pv.product_id
     where pv.sku = v_item->>'sku';
    v_items := v_items || jsonb_build_array(jsonb_build_object(
      'variant_id', v_variant.id,
      'description', concat_ws(' · ', v_variant.name, v_variant.color, v_variant.size),
      'quantity', (v_item->>'qty')::int, 'unit_price', v_variant.price, 'cost', v_variant.cost));
    v_subtotal := v_subtotal + (v_item->>'qty')::int * v_variant.price;
  end loop;
  v_total := round(v_subtotal - round(v_subtotal * p_discount / 100.0, 2), 2);

  v_payments := case p_pay
    when 'usd' then jsonb_build_array(jsonb_build_object('method', 'Efectivo USD', 'currency', 'USD', 'amount', v_total, 'amount_usd', v_total))
    when 'zelle' then jsonb_build_array(jsonb_build_object('method', 'Zelle', 'currency', 'USD', 'amount', v_total, 'amount_usd', v_total, 'reference', 'Z' || v_ref))
    when 'pm' then jsonb_build_array(jsonb_build_object('method', 'Pago Móvil', 'currency', 'VES', 'amount', round(v_total * v_rate, 2), 'amount_usd', v_total, 'reference', v_ref))
    when 'mixto' then jsonb_build_array(
      jsonb_build_object('method', 'Efectivo USD', 'currency', 'USD', 'amount', round(v_total / 2, 2), 'amount_usd', round(v_total / 2, 2)),
      jsonb_build_object('method', 'Pago Móvil', 'currency', 'VES', 'amount', round((v_total - round(v_total / 2, 2)) * v_rate, 2),
                         'amount_usd', v_total - round(v_total / 2, 2), 'reference', v_ref))
    else null end;

  if p_pay = 'cashea-tienda' then
    v_initial := round(v_total * 0.4, 2);
    v_payments := jsonb_build_array(
      jsonb_build_object('method', 'Pago Móvil', 'currency', 'VES', 'amount', round(v_initial * v_rate, 2), 'amount_usd', v_initial, 'reference', v_ref),
      jsonb_build_object('method', 'Cashea', 'currency', 'USD', 'amount', v_total - v_initial, 'amount_usd', v_total - v_initial, 'reference', 'CSH-' || v_ref));
    v_cashea := jsonb_build_object('reference', 'CSH-' || v_ref, 'initial_amount', v_initial,
      'financed_amount', v_total - v_initial, 'commission_pct', 0, 'channel', 'tienda');
  elsif p_pay = 'cashea-online-0' then
    v_payments := jsonb_build_array(
      jsonb_build_object('method', 'Cashea', 'currency', 'USD', 'amount', v_total, 'amount_usd', v_total, 'reference', 'CSH-' || v_ref));
    v_cashea := jsonb_build_object('reference', 'CSH-' || v_ref, 'initial_amount', 0,
      'financed_amount', v_total, 'commission_pct', 0, 'channel', 'online');
  end if;

  v_sale := wm.create_sale(
    (select id from wm.branches where code = p_branch),
    (select id from wm.customers where document = p_doc),
    v_payments, p_discount, v_rate, v_items, 'Pagada', v_cashea,
    (select id from wm.profiles where full_name = p_seller));
  insert into pg_temp.demo_sales values (v_sale.id, p_days);
end
$f$;

select set_config('request.jwt.claims',
  json_build_object('sub', (select user_id from wm.profiles where email = lower(:'owner_email')),
                    'role', 'authenticated')::text, true);
set local role authenticated;

select pg_temp.demo_sale(d, b, doc, seller, items::jsonb, pay, disc) from (values
  (58, 'S01', 'J-12345606-0', 'Víctor Vendedor', '[{"sku":"BAT-CLA-BL-M","qty":6},{"sku":"BAT-CLA-BL-L","qty":4}]', 'zelle', 10),
  (51, 'S01', 'V-12345601', 'Víctor Vendedor', '[{"sku":"CON-STR-CE-S","qty":2}]', 'usd', 0),
  (44, 'S02', 'V-12345609', 'Valeria Vendedora', '[{"sku":"CON-BAS-AM-M","qty":1},{"sku":"GOR-LIS-AM-EL","qty":2}]', 'pm', 0),
  (37, 'S01', 'V-12345602', 'Víctor Vendedor', '[{"sku":"EST-DOB-NE","qty":1}]', 'cashea-tienda', 0),
  (30, 'S01', 'V-12345603', 'Víctor Vendedor', '[{"sku":"CON-JOG-RO-S","qty":1},{"sku":"GOR-EST-RO-TI","qty":1}]', 'mixto', 0),
  (24, 'S02', 'V-12345608', 'Valeria Vendedora', '[{"sku":"BAT-PAC-CE-UN","qty":3}]', 'usd', 0),
  (18, 'S01', 'V-12345601', 'Víctor Vendedor', '[{"sku":"BAT-EJE-BL-M","qty":1}]', 'cashea-online-0', 0),
  (12, 'S01', 'V-12345604', 'Víctor Vendedor', '[{"sku":"CON-BAS-VQ-M","qty":2}]', 'pm', 0),
  (7, 'S01', 'J-12345606-0', 'Víctor Vendedor', '[{"sku":"CON-BAS-AM-S","qty":5},{"sku":"CON-BAS-AM-M","qty":5}]', 'zelle', 5),
  (3, 'S02', 'V-12345610', 'Valeria Vendedora', '[{"sku":"EST-PED-CE","qty":1}]', 'cashea-tienda', 0),
  (1, 'S01', 'V-12345611', 'Víctor Vendedor', '[{"sku":"CON-STR-NE-M","qty":1}]', 'usd', 0),
  (1, 'S01', 'V-12345612', 'Víctor Vendedor', '[{"sku":"GOR-LIS-VQ-EL","qty":2},{"sku":"BAT-CLA-BL-S","qty":1}]', 'pm', 0),
  (1, 'S01', 'V-12345603', 'Víctor Vendedor', '[{"sku":"CON-JOG-AM-L","qty":1}]', 'mixto', 0),
  (0, 'S01', 'V-12345605', 'Víctor Vendedor', '[{"sku":"CON-BAS-VI-L","qty":1}]', 'usd', 0),
  (0, 'S01', 'V-12345602', 'Víctor Vendedor', '[{"sku":"CON-STR-CE-M","qty":1},{"sku":"GOR-EST-RO-TI","qty":1}]', 'pm', 0),
  (0, 'S01', 'V-12345601', 'Víctor Vendedor', '[{"sku":"BAT-EJE-AM-M","qty":1}]', 'zelle', 0)
) as v(d, b, doc, seller, items, pay, disc);

reset role;

-- Repartir las ventas en el tiempo (create_sale las fecha ahora).
update wm.sales s set created_at = now() - make_interval(days => d.days_ago, hours => 2)
  from pg_temp.demo_sales d where d.sale_id = s.id and d.days_ago > 0;
update wm.cashea_orders c set created_at = s.created_at
  from wm.sales s where s.id = c.sale_id;
update wm.customer_events e set occurred_at = s.created_at
  from wm.sales s where e.title = 'Compra ' || s.invoice_number;

-- ---------- Cierre guardado de ayer en Tienda Centro ---------------------------
set local role authenticated;
do $$
declare
  v_branch uuid := (select id from wm.branches where code = 'S01');
  v_date date := ((now() at time zone 'America/Caracas') - interval '1 day')::date;
  v_preview jsonb;
  v_counted jsonb;
begin
  v_preview := wm.daily_closure_preview(v_branch, v_date);
  select jsonb_agg(jsonb_build_object('source', r->>'source', 'method', r->>'method',
           'currency', r->>'currency', 'amount', (r->>'expected')::numeric))
    into v_counted from jsonb_array_elements(v_preview->'rows') r;
  perform wm.close_daily(v_branch, v_date, v_counted, 'Cierre sin novedades.');
end $$;
reset role;

-- ---------- Pedidos online: uno nuevo y uno aceptado ---------------------------
select shop.crear_solicitud(jsonb_build_object(
  'request_id', gen_random_uuid()::text,
  'customer', jsonb_build_object('name', 'Laura Fuentes', 'phone', '+584121000020',
                                 'email', 'laura.fuentes@example.test', 'document', 'V-12345620'),
  'notes', 'Retiro en tienda el sábado.',
  'items', jsonb_build_array(
    jsonb_build_object('variant_id', (select id from wm.product_variants where sku = 'CON-STR-CE-M')::text,
                       'branch_id', (select id from wm.branches where code = 'S01')::text, 'quantity', 1),
    jsonb_build_object('variant_id', (select id from wm.product_variants where sku = 'GOR-LIS-AM-EL')::text,
                       'branch_id', (select id from wm.branches where code = 'S01')::text, 'quantity', 2))));

select shop.crear_solicitud(jsonb_build_object(
  'request_id', gen_random_uuid()::text,
  'customer', jsonb_build_object('name', 'Martín Aguilar', 'phone', '+584121000021',
                                 'email', null, 'document', 'V-12345621'),
  'items', jsonb_build_array(
    jsonb_build_object('variant_id', (select id from wm.product_variants where sku = 'BAT-CLA-BL-M')::text,
                       'branch_id', (select id from wm.branches where code = 'S01')::text, 'quantity', 1))));

set local role authenticated;
select wm.online_order_accept(
  (select id from wm.online_orders where customer_name = 'Martín Aguilar'), '[]'::jsonb);
reset role;

commit;

\echo '>>> Datos de demostración cargados.'

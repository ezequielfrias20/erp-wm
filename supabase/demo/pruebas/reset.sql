-- =============================================================================
-- Restablece exclusivamente el negocio ficticio «Tienda de Pruebas».
-- Ejecutar como postgres (scripts/pruebas/sembrar.sh --solo-reset / --reset).
-- Storage se limpia ANTES con fotos.mjs --limpiar: borrar filas no borra objetos.
-- Conserva el owner, cualquier otro perfil ajeno al seed y los maestros bootstrap.
-- =============================================================================
\set ON_ERROR_STOP 1
begin;

-- Este candado también protege la ejecución directa del SQL, fuera del orquestador.
do $$
begin
  if (select company_name from wm.settings where id = 1)
       is distinct from 'Tienda de Pruebas' then
    raise exception 'reset.sql sólo admite company_name = Tienda de Pruebas';
  end if;
  if not exists (select 1 from wm.branches where code = 'S01') then
    raise exception 'Falta la sucursal bootstrap S01; no se puede restablecer';
  end if;
end $$;

-- Guardar los usuarios ANTES de borrar perfiles. Un Super Admin nunca es candidato,
-- incluso si alguien le asignó por accidente un correo del dominio reservado.
create temporary table pruebas_reset_profiles on commit drop as
select p.id, p.user_id
from wm.profiles p
where p.role <> 'Super Admin'
  and (
    lower(p.email) like '%@pruebas.test'
    or (
      p.id in ('70000000-0000-4000-8000-000000000001'::uuid,
               '70000000-0000-4000-8000-000000000002'::uuid)
      and p.email is null and p.user_id is null and not p.system_access
      and p.role = 'Vendedor'
      and p.employee_code = case p.id
        when '70000000-0000-4000-8000-000000000001'::uuid then '9901'
        when '70000000-0000-4000-8000-000000000002'::uuid then '9902'
      end
    )
  );

create temporary table pruebas_reset_auth_users on commit drop as
select distinct u.id
from auth.users u
-- Incluye cuentas ficticias huérfanas si se borró su perfil durante las pruebas.
-- Cualquier perfil ajeno al seed (incluido el owner) conserva su cuenta Auth.
where lower(u.email) like '%@pruebas.test'
  and not exists (
    select 1 from wm.profiles other
    where other.user_id = u.id
      and not exists (select 1 from pg_temp.pruebas_reset_profiles own where own.id = other.id)
  );

-- ---------- Movimientos: primero las dependencias, sin desactivar triggers -------
-- online_order_items.sale_id y sales.online_order_id enlazan en ambas direcciones.
-- Quitar primero las líneas online resuelve ese ciclo sin modificar constraints.
delete from wm.online_order_items;
delete from wm.sale_items;
delete from wm.sale_payments;
delete from wm.cashea_orders;
delete from wm.sales;
delete from wm.daily_closures;
delete from wm.online_orders;
delete from wm.purchase_order_items;
delete from wm.purchase_orders;
delete from wm.suppliers;
delete from wm.customer_events;
delete from wm.customers;

-- ---------- Catálogo: respeta RESTRICT de catalog_master_guards.sql --------------
delete from wm.inventory;
delete from wm.variant_sku_aliases;
delete from wm.product_media;
delete from wm.product_attribute_values;
delete from wm.product_variants;
delete from wm.products;
delete from wm.category_attributes;
delete from wm.attribute_values;
delete from wm.attributes;
delete from wm.product_lines;
delete from wm.brands;
delete from wm.colors;
-- Las categorías del seed tienen sólo dos niveles: hojas antes que departamentos.
delete from wm.categories where parent_id is not null;
delete from wm.categories;

-- El seed sólo incorpora «numero». Talla, amarre y todos sus valores se conservan
-- con los IDs originales, al igual que las ocho color_families del bootstrap.
delete from wm.option_values
where option_type_id in (select id from wm.option_types where code = 'numero');
delete from wm.option_types where code = 'numero';
delete from wm.exchange_rates;

-- ---------- Personal: nunca borrar por sucursal, nombre ni prefijo genérico ------
-- profile_access_tokens se elimina por su FK ON DELETE CASCADE.
delete from wm.profiles p
using pg_temp.pruebas_reset_profiles d
where p.id = d.id and p.role <> 'Super Admin';
delete from auth.identities i
using pg_temp.pruebas_reset_auth_users d
where i.user_id = d.id;
delete from auth.users u
using pg_temp.pruebas_reset_auth_users d
where u.id = d.id;

-- ---------- Restituir la configuración que sí modifica el seed -----------------
-- Las FK de perfiles ajenos al seed a sucursales eliminadas se ponen NULL.
delete from wm.branches where code <> 'S01';
update wm.branches
set code = 'S01', city = 'Principal', name = 'Principal', address = null,
    phone = null, manager_id = null, monthly_goal = 0, color = null,
    map_x = null, map_y = null, is_active = true, online_enabled = false
where code = 'S01';
update wm.settings
set rif = null, fiscal_address = null, phone = null, taxpayer_type = null
where id = 1;
update wm.online_settings set store_whatsapp = null where id = 1;

-- ALTER SEQUENCE RESTART, a diferencia de setval(), se revierte si hay rollback.
-- Los próximos números serán FAC-000001, OC-1 y W-000001.
alter sequence wm.invoice_seq restart with 1;
alter sequence wm.po_seq restart with 1;
alter sequence wm.online_order_seq restart with 1;

-- Siempre al final: cualquier auditoría de las operaciones anteriores ya ocurrió.
delete from wm.audit_log;
commit;
\echo '>>> Pruebas restablecida: owner y maestros bootstrap conservados.'

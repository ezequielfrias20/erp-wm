-- =============================================================================
--  ERP — candado de la matriz de permisos (wm.role_permissions).
--
--  La RLS deja escribir la matriz a quien tenga Usuarios nivel 2. Sin más, un
--  Administrador podía darse a sí mismo (o a cualquier rol) más acceso del que tiene,
--  por ejemplo control total de Configuración. La app ya lo impide; este disparador lo
--  impide también para quien llame a la API directamente.
--
--  Regla (sólo para usuarios del ERP que no son Super Admin):
--    · no se tocan los permisos del rol Super Admin;
--    · no se tocan los permisos del propio rol;
--    · no se da a ningún rol más nivel del que el propio rol tiene en ese módulo.
--  El Super Admin y las conexiones sin usuario del ERP (migraciones, service_role) pasan.
--
--  Idempotente.
-- =============================================================================

create or replace function wm.guard_role_permissions()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_role text := wm.my_role();
  v_target wm.role_permissions;
  v_actor_level int;
begin
  -- Sin usuario del ERP (migraciones, service_role) o Super Admin: sin restricción.
  if v_role is null or v_role = 'Super Admin' then
    return coalesce(new, old);
  end if;

  v_target := coalesce(new, old);
  if v_target.role = 'Super Admin' or (tg_op = 'UPDATE' and old.role = 'Super Admin') then
    raise exception 'Solo un Super Admin puede cambiar permisos de Super Admin.'
      using errcode = '42501';
  end if;
  if v_target.role = v_role or (tg_op = 'UPDATE' and old.role = v_role) then
    raise exception 'No puedes cambiar los permisos de tu propio rol.'
      using errcode = '42501';
  end if;
  if tg_op in ('INSERT', 'UPDATE') then
    select rp.level into v_actor_level
      from wm.role_permissions rp
     where rp.role = v_role and rp.module = new.module;
    if new.level > coalesce(v_actor_level, 0) then
      raise exception 'No puedes dar más acceso del que tienes en %.', new.module
        using errcode = '42501';
    end if;
  end if;
  return coalesce(new, old);
end
$function$;

revoke all on function wm.guard_role_permissions() from public, anon, authenticated;

drop trigger if exists role_permissions_guard on wm.role_permissions;
create trigger role_permissions_guard
  before insert or update or delete on wm.role_permissions
  for each row execute function wm.guard_role_permissions();

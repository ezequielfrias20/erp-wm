-- =============================================================================
--  ERP — códigos de acceso de un solo uso para activar o restablecer una cuenta.
--
--  Antes, /invite pedía sólo el correo: cualquiera que conociera el correo de un usuario
--  activo podía fijarle una contraseña nueva y entrar con su cuenta. Ahora el enlace del
--  correo lleva un código aleatorio; aquí se guarda sólo su huella (SHA-256), con su
--  caducidad. Un código por perfil: uno nuevo reemplaza al anterior y se borra al usarse.
--
--  Sólo el servidor (service_role) lee y escribe esta tabla: RLS activo, sin políticas y
--  sin privilegios para anon/authenticated (ni siquiera la huella se expone).
--
--  Idempotente. Aplicar ANTES de desplegar la app (sin la tabla no se pueden enviar
--  invitaciones ni activar cuentas).
-- =============================================================================

create table if not exists wm.profile_access_tokens (
  profile_id uuid primary key references wm.profiles(id) on delete cascade,
  token_hash text not null check (token_hash ~ '^[0-9a-f]{64}$'),
  purpose text not null check (purpose in ('invite', 'reset')),
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

alter table wm.profile_access_tokens enable row level security;

revoke all on wm.profile_access_tokens from public, anon, authenticated;
grant select, insert, update, delete on wm.profile_access_tokens to service_role;

notify pgrst, 'reload schema';

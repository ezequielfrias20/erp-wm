#!/usr/bin/env bash
# Sólo opera sobre el cliente ficticio pruebas. No carga ni ejecuta archivos de entorno.
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/../.."
readonly REF='hgsfxeuvsufithhrqpak'
readonly ENV_FILE='.env.cliente-pruebas'
modo="${1:-sembrar}"
if (( $# > 1 )); then
  echo 'Uso: scripts/pruebas/sembrar.sh [--reset|--solo-fotos|--solo-reset]' >&2
  exit 1
fi
case "$modo" in
  sembrar|--reset|--solo-fotos|--solo-reset) ;;
  *) echo 'Uso: scripts/pruebas/sembrar.sh [--reset|--solo-fotos|--solo-reset]' >&2; exit 1 ;;
esac
[[ -f "$ENV_FILE" ]] || { echo "No existe $ENV_FILE." >&2; exit 1; }
command -v git >/dev/null || { echo 'Se requiere git para comprobar que el archivo de secretos está ignorado.' >&2; exit 1; }
git check-ignore -q -- "$ENV_FILE" || { echo "Se abortó: $ENV_FILE debe estar ignorado por git." >&2; exit 1; }

# Sólo líneas exactas VAR=; ni comentarios ni expansiones shell. Valores sin comillas.
leer() { grep -m1 "^${1}=" "$ENV_FILE" | cut -d= -f2- || true; }
export NEXT_PUBLIC_SUPABASE_URL="$(leer NEXT_PUBLIC_SUPABASE_URL)"
export SUPABASE_SECRET_KEY="$(leer SUPABASE_SECRET_KEY)"
if [[ "$NEXT_PUBLIC_SUPABASE_URL" != *"$REF"* ]]; then
  echo 'Se abortó: la URL no contiene el ref fijo del proyecto pruebas.' >&2
  exit 1
fi
if [[ "${NEXT_PUBLIC_SUPABASE_URL%/}" != "https://${REF}.supabase.co" || -z "$SUPABASE_SECRET_KEY" ]]; then
  echo 'Se requiere la URL HTTPS del proyecto pruebas y SUPABASE_SECRET_KEY (valores sin comillas).' >&2
  exit 1
fi
command -v node >/dev/null || { echo 'Se requiere Node.js 20 o posterior.' >&2; exit 1; }

command -v psql >/dev/null || { echo 'Se requiere psql 15 o posterior.' >&2; exit 1; }
PGHOST="$(leer PGHOST)"
export PGPASSWORD="$(leer PGPASSWORD)"
export PGCONNECT_TIMEOUT=30
if [[ -z "$PGHOST" || -z "$PGPASSWORD" || ! "$PGHOST" =~ ^[a-zA-Z0-9.:-]+$ ]]; then
  echo 'Se requieren PGHOST (sólo hostname/IP) y PGPASSWORD en el archivo del cliente.' >&2
  exit 1
fi
# Keepalives: si la red corta la conexión en silencio, psql falla en ~2 min en vez de colgarse.
# El seed va en una transacción: un corte la revierte entera y basta con repetir el comando.
conexion="host=$PGHOST port=5432 user=postgres.$REF dbname=postgres sslmode=require keepalives=1 keepalives_idle=30 keepalives_interval=10 keepalives_count=6"

if [[ "$modo" == 'sembrar' || "$modo" == '--reset' ]]; then
  if grep -q '^PRUEBAS_ACCESO=' "$ENV_FILE"; then
    PRUEBAS_ACCESO="$(leer PRUEBAS_ACCESO)"
    [[ -n "$PRUEBAS_ACCESO" ]] || { echo 'PRUEBAS_ACCESO está definida pero vacía; asígnale una contraseña en el archivo del cliente.' >&2; exit 1; }
  else
    command -v openssl >/dev/null || { echo 'Se requiere openssl para generar la contraseña ficticia.' >&2; exit 1; }
    PRUEBAS_ACCESO="$(openssl rand -base64 18 | tr -d '/+=')"
    printf '\nPRUEBAS_ACCESO=%s\n' "$PRUEBAS_ACCESO" >> "$ENV_FILE"
    echo "Contraseña del personal generada y guardada en $ENV_FILE (PRUEBAS_ACCESO)."
  fi
fi

if [[ "$modo" == '--reset' || "$modo" == '--solo-reset' ]]; then
  echo 'Retirando las imágenes del catálogo de pruebas…'
  node scripts/pruebas/fotos.mjs --limpiar
  echo 'Restableciendo los datos de pruebas…'
  psql "$conexion" -X -v ON_ERROR_STOP=1 -f supabase/demo/pruebas/reset.sql
fi
if [[ "$modo" == 'sembrar' || "$modo" == '--reset' ]]; then
  echo 'Sembrando catálogo y operaciones ficticias…'
  psql "$conexion" -X -v ON_ERROR_STOP=1 -v acceso="$PRUEBAS_ACCESO" -f supabase/demo/pruebas/seed.sql
fi
if [[ "$modo" != '--solo-reset' ]]; then
  node scripts/pruebas/fotos.mjs
fi

psql "$conexion" -X -v ON_ERROR_STOP=1 <<'SQL'
select 'Productos' as concepto, count(*) as cantidad from wm.products
union all select 'Productos publicados', count(*) from wm.v_published_shop_products
union all select 'Variantes', count(*) from wm.product_variants
union all select 'Variantes shop', count(*) from shop.variants
union all select 'Clientes', count(*) from wm.customers
union all select 'Ventas', count(*) from wm.sales
union all select 'Fotos', count(*) from wm.product_media;
select status as estado_pedido, effective_status as estado_efectivo, count(*) as cantidad
from wm.v_online_orders group by status, effective_status order by status, effective_status;
select email as correo_personal from wm.profiles where email like '%@pruebas.test' order by email;
SQL
echo "Proceso terminado. Contraseña del personal: clave PRUEBAS_ACCESO en $ENV_FILE; no se imprime."

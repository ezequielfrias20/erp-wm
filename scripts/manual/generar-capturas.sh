#!/usr/bin/env bash
# Genera las capturas del manual desde cero, contra una base LOCAL con datos de demostración.
#
#   npm run manual:capturas                      # todas
#   npm run manual:capturas -- --solo login,pos-catalogo
#   MANTENER=1 npm run manual:capturas           # deja base y app arriba al terminar
#
# Pasos: Supabase local temporal (puertos propios) → bootstrap 01/02/03 → datos de
# demostración (supabase/demo/seed_demo.sql) → app (scripts/dev-local.sh) → capturas
# (scripts/manual/capturas.mjs) → limpieza. Nunca toca una base real ni guarda contraseñas:
# la de los usuarios de demo se genera en cada ejecución.
#
# Requisitos: Docker, Supabase CLI, psql 15+, Node y `npx playwright install chromium`.
set -euo pipefail

cd "$(dirname "$0")/../.."
ROOT="$(pwd)"

PORT_BASE="${CAPTURAS_PORT_BASE:-556}"   # 55621 API, 55622 DB…
APP_PORT="${CAPTURAS_APP_PORT:-3170}"
WORK="$(mktemp -d)"
PROJECT_DIR="$WORK/proyecto"
DIST_DIR=".next-capturas"
APP_PID=""
TSCONFIG_BACKUP="$WORK/tsconfig.json"
cp tsconfig.json "$TSCONFIG_BACKUP"   # next dev añade su carpeta de tipos a tsconfig

cleanup() {
  local code=$?
  if [[ -n "${MANTENER:-}" ]]; then
    echo ""
    echo "MANTENER=1: app en http://localhost:$APP_PORT y base en el puerto ${PORT_BASE}22."
    echo "Para apagar: kill $APP_PID; supabase stop --no-backup --workdir $PROJECT_DIR"
    return "$code"
  fi
  [[ -n "$APP_PID" ]] && kill "$APP_PID" 2>/dev/null || true
  pkill -f "next dev -p $APP_PORT" 2>/dev/null || true
  supabase stop --no-backup --workdir "$PROJECT_DIR" >/dev/null 2>&1 || true
  rm -rf "$DIST_DIR"
  cp "$TSCONFIG_BACKUP" tsconfig.json
  rm -rf "$WORK"
  return "$code"
}
trap cleanup EXIT

echo "=== Supabase local temporal ==="
mkdir -p "$PROJECT_DIR"
(cd "$PROJECT_DIR" && supabase init --force >/dev/null)
python3 - "$PROJECT_DIR/supabase/config.toml" "$PORT_BASE" <<'PY'
import re, sys
path, base = sys.argv[1], sys.argv[2]
s = open(path).read()
s = re.sub(r'project_id = ".*"', 'project_id = "erp-capturas-manual"', s)
s = re.sub(r'\b543(\d\d)\b', lambda m: base + m.group(1), s)
for section in ("studio", "inbucket", "analytics", "realtime", "edge_runtime"):
    s = re.sub(r'(\[%s\]\nenabled = )true' % section, r'\1false', s)
open(path, "w").write(s)
PY
supabase start --workdir "$PROJECT_DIR" \
  -x studio,mailpit,logflare,vector,realtime,imgproxy,edge-runtime,supavisor,postgres-meta >/dev/null
# La cadena de conexión la da la propia Supabase local (no se escribe aquí).
DB="$(supabase status -o env --workdir "$PROJECT_DIR" 2>/dev/null | grep '^DB_URL=' | cut -d= -f2- | tr -d '"')"
[[ -n "$DB" ]] || { echo "No se pudo leer la conexión de Supabase local."; exit 1; }

echo "=== Esquema, datos mínimos y datos de demostración ==="
PASSWORD="$(node -e "console.log(require('crypto').randomBytes(18).toString('base64url'))")"
psql "$DB" -X -q -v ON_ERROR_STOP=1 -f supabase/bootstrap/01_schema.sql >/dev/null 2>&1 \
  || { echo "Falló 01_schema.sql"; psql "$DB" -X -q -v ON_ERROR_STOP=1 -f supabase/bootstrap/01_schema.sql 2>&1 | grep -m5 ERROR; exit 1; }
psql "$DB" -X -q -v ON_ERROR_STOP=1 -v company_name="Uniformes Demo" \
  -f supabase/bootstrap/02_seed.sql >/dev/null
psql "$DB" -X -q -v ON_ERROR_STOP=1 -v owner_email=admin@demo.test \
  -v owner_name="Ana Administradora" -v owner_password="$PASSWORD" \
  -f supabase/bootstrap/03_owner.sql >/dev/null
psql "$DB" -X -q -v ON_ERROR_STOP=1 -v acceso_demo="$PASSWORD" -v owner_email=admin@demo.test \
  -f supabase/demo/seed_demo.sql 2>&1 | grep -E "ERROR|>>>" || true
psql "$DB" -X -q -c "notify pgrst, 'reload schema';" >/dev/null

echo "=== App en http://localhost:$APP_PORT ==="
NEXT_DIST_DIR="$DIST_DIR" SUPABASE_LOCAL_DIR="$PROJECT_DIR" \
  scripts/dev-local.sh "$APP_PORT" >"$WORK/app.log" 2>&1 &
APP_PID=$!
for _ in $(seq 1 120); do
  if curl -fs -o /dev/null "http://localhost:$APP_PORT/login"; then break; fi
  sleep 1
done
curl -fs -o /dev/null "http://localhost:$APP_PORT/login" \
  || { echo "La app no arrancó:"; tail -20 "$WORK/app.log"; exit 1; }

echo "=== Capturas ==="
DEMO_PASSWORD="$PASSWORD" BASE_URL="http://localhost:$APP_PORT" \
  node scripts/manual/capturas.mjs "$@"

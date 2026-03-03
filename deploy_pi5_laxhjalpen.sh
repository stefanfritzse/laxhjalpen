#!/usr/bin/env bash
set -euo pipefail

# Deploys the Läxhjälpen Vite build to Pi5 under /var/www/stefanfritz/laxhjalpen.

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_DIR_DEFAULT="$SCRIPT_DIR/läxhjälpen"

APP_DIR="${APP_DIR:-$APP_DIR_DEFAULT}"
REMOTE_USER="${REMOTE_USER:-stefan}"
REMOTE_HOST="${REMOTE_HOST:-192.168.1.230}"
REMOTE_ROOT="${REMOTE_ROOT:-/var/www/stefanfritz}"
REMOTE_SUBDIR="${REMOTE_SUBDIR:-laxhjalpen}"
BASE_PATH="${BASE_PATH:-/laxhjalpen/}"
SSH_KEY="${DEPLOY_SSH_KEY:-$HOME/.ssh/id_ed25519_sambandscentral}"
SSH_CONNECT_TIMEOUT="${SSH_CONNECT_TIMEOUT:-10}"

REMOTE_TARGET="$REMOTE_ROOT/$REMOTE_SUBDIR"

for cmd in npm ssh scp; do
    if ! command -v "$cmd" >/dev/null 2>&1; then
        echo "ERROR: missing required command: $cmd" >&2
        exit 1
    fi
done

if [[ ! -d "$APP_DIR" ]]; then
    echo "ERROR: app directory not found: $APP_DIR" >&2
    exit 1
fi

if [[ ! -f "$SSH_KEY" ]]; then
    echo "ERROR: SSH key not found: $SSH_KEY" >&2
    echo "Set DEPLOY_SSH_KEY to the correct private key path." >&2
    exit 1
fi

if [[ -z "${GEMINI_API_KEY:-}" ]]; then
    echo "WARNING: GEMINI_API_KEY is not set in this shell."
    echo "The deployed app can load, but AI extraction will fail."
fi

echo "Building app from: $APP_DIR"
(
    cd "$APP_DIR"
    npm install
    npm run build -- --base="$BASE_PATH"
)

STAGE_DIR="$(mktemp -d)"
trap 'rm -rf "$STAGE_DIR"' EXIT

mkdir -p "$STAGE_DIR/$REMOTE_SUBDIR"
cp -a "$APP_DIR/dist/." "$STAGE_DIR/$REMOTE_SUBDIR/"

SSH_OPTS=(
    -i "$SSH_KEY"
    -o BatchMode=yes
    -o StrictHostKeyChecking=accept-new
    -o ConnectTimeout="$SSH_CONNECT_TIMEOUT"
)

echo "Preparing remote target: $REMOTE_USER@$REMOTE_HOST:$REMOTE_TARGET"
ssh "${SSH_OPTS[@]}" "$REMOTE_USER@$REMOTE_HOST" "mkdir -p '$REMOTE_TARGET' && find '$REMOTE_TARGET' -mindepth 1 -maxdepth 1 -exec rm -rf {} +"

echo "Uploading build..."
scp "${SSH_OPTS[@]}" -r "$STAGE_DIR/$REMOTE_SUBDIR" "$REMOTE_USER@$REMOTE_HOST:$REMOTE_ROOT/"

echo "Verifying remote deploy..."
ssh "${SSH_OPTS[@]}" "$REMOTE_USER@$REMOTE_HOST" "ls -la '$REMOTE_TARGET' | sed -n '1,40p'"

echo "Deploy complete."
echo "Expected URL: https://voidpix2.com/laxhjalpen/"

#!/usr/bin/env bash

set -euo pipefail

WINDOWS_NODE="/mnt/c/Program Files/nodejs/node.exe"
WINDOWS_CMD="/mnt/c/Windows/System32/cmd.exe"

if command -v node >/dev/null 2>&1; then
  exec ./node_modules/.bin/next "$@"
fi

if grep -qi microsoft /proc/version 2>/dev/null && [ -x "$WINDOWS_NODE" ] && [ -x "$WINDOWS_CMD" ]; then
  PROJECT_DIR="$(pwd)"
  NEXT_BIN_WINDOWS="$(wslpath -w "$PROJECT_DIR/node_modules/next/dist/bin/next")"
  WINDOWS_NODE_PATH="$(wslpath -w "$WINDOWS_NODE")"
  exec "$WINDOWS_CMD" /c "\"$WINDOWS_NODE_PATH\" \"$NEXT_BIN_WINDOWS\" $*"
fi

exec ./node_modules/.bin/next "$@"

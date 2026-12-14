#!/usr/bin/env bash
set -euo pipefail

# Cross-platform macOS / Linux wrapper around scripts/render_cards.mjs
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if ! command -v node >/dev/null 2>&1; then
  echo "Error: Node.js (v18+) is required to run render_cards.mjs" >&2
  exit 1
fi

exec node "${SCRIPT_DIR}/render_cards.mjs" "$@"

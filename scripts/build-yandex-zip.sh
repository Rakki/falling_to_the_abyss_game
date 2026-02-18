#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DIST_DIR="$ROOT_DIR/dist"
ZIP_PATH="$DIST_DIR/yandex-game.zip"

mkdir -p "$DIST_DIR"
rm -f "$ZIP_PATH"

required=("index.html" "music")
for path in "${required[@]}"; do
  if [[ ! -e "$ROOT_DIR/$path" ]]; then
    echo "Missing required path: $path" >&2
    exit 1
  fi
done

cd "$ROOT_DIR"
zip -r "$ZIP_PATH" \
  index.html \
  tg-adapter.js \
  music \
  -x "*.DS_Store" "*/.git/*" "dist/*" >/dev/null

echo "Created: $ZIP_PATH"

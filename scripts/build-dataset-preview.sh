#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUTPUT="${1:-$ROOT/download}"
mkdir -p "$OUTPUT"
OUTPUT="$(cd "$OUTPUT" && pwd)"
STAGING="$(mktemp -d)"
trap 'rm -rf "$STAGING"' EXIT
cp "$ROOT"/experiments/dataset-only/{manifest.json,popup.html,popup.css,popup.js,extract.js} "$STAGING/"
cp "$ROOT"/mindflow-extension/dataset.js "$STAGING/"
{ cat "$ROOT"/mindflow-extension/adapters.js; printf '\n;\n'; cat "$ROOT"/experiments/dataset-only/capture.js; } > "$STAGING/capture.js"
cp "$ROOT/mindflow-extension/icons/icon-32.png" "$STAGING/icon.png"
cp "$ROOT/LICENSE" "$STAGING/LICENSE"
(cd "$STAGING" && zip -q "$STAGING/preview.zip" *.js *.html *.css manifest.json icon.png LICENSE)
mv "$STAGING/preview.zip" "$OUTPUT/MindFlow-Dataset-DOT-001-Chrome.zip"
printf '%s\n' "$OUTPUT/MindFlow-Dataset-DOT-001-Chrome.zip"

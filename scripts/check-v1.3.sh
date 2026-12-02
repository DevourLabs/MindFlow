#!/usr/bin/env bash
# Read-only local validation; no installation, network, push or release.
set -u
cd "$(dirname "$0")/.." || exit 1
failed=0
run(){ printf '\n== %s ==\n' "$*"; "$@" || { failed=$((failed+1)); printf 'FAIL: %s\n' "$*"; }; }
printf 'MindFlow candidate: '; git rev-parse --short HEAD || true
printf 'Node: '; node --version || exit 1
for f in mindflow-extension/*.js; do run node --check "$f"; done
for f in scripts/test-*.js scripts/test-pilot03-*.cjs; do [ -f "$f" ] && run node "$f"; done
printf '\nFailing checks: %s\n' "$failed"
[ "$failed" -eq 0 ] || exit 1
printf 'Local test gate PASS; real browser validation still required.\n'

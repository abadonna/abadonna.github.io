#!/bin/bash
# Rebuild striporama-pitch.pdf from deck.html using headless Google Chrome.
# Usage: ./build.sh
set -euo pipefail

cd "$(dirname "$0")"

CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
if [ ! -x "$CHROME" ]; then
  CHROME="$(command -v google-chrome || command -v chromium || command -v chromium-browser || true)"
fi
if [ -z "$CHROME" ] || [ ! -x "$CHROME" ]; then
  echo "Chrome/Chromium not found. Set CHROME=/path/to/chrome and retry." >&2
  exit 1
fi

DECK="$(pwd)/deck.html"
OUT="$(pwd)/striporama-pitch.pdf"
PROFILE="$(mktemp -d "${TMPDIR:-/tmp}/striporama-pitch.XXXXXX")"
trap 'rm -rf "$PROFILE"' EXIT

"$CHROME" \
  --headless=new \
  --disable-gpu \
  --no-first-run \
  --disable-extensions \
  --user-data-dir="$PROFILE" \
  --virtual-time-budget=8000 \
  --no-pdf-header-footer \
  --print-to-pdf="$OUT" \
  "file://$DECK" 2>/dev/null || true

if [ ! -s "$OUT" ]; then
  echo "PDF was not generated." >&2
  exit 1
fi
echo "OK: $OUT ($(du -h "$OUT" | cut -f1))"

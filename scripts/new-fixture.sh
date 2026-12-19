#!/bin/sh
# Saves a dated Allociné fixture, trimmed to the box-office section so the repo
# does not republish whole pages. One request per run: never call it in a loop.
# Usage: sh scripts/new-fixture.sh <allocine-id>
set -eu
cd "$(dirname "$0")/.."

case "${1:-}" in
  '' | *[!0-9]*) echo "usage: sh scripts/new-fixture.sh <allocine-id>" >&2; exit 2 ;;
esac

page=$(mktemp)
trap 'rm -f "$page"' EXIT
status=$(curl -sS -o "$page" -w '%{http_code}' \
  -A 'guichet-fixtures (open source browser extension)' \
  "https://www.allocine.fr/film/fichefilm-$1/box-office/")
[ "$status" = 200 ] || { echo "HTTP $status: nothing saved" >&2; exit 1; }

out="test/fixtures/allocine-$1-$(date +%F).html"
node scripts/trim-fixture.mjs "$page" >"$out"
echo "$out"

#!/bin/sh
# Asks for a release: checks main locally, then lets release-please open the
# release PR. No manual tag, ever.
set -eu
cd "$(dirname "$0")/.."

git fetch --quiet origin
if [ "$(git branch --show-current)" != main ] || [ -n "$(git status --porcelain)" ]; then
  echo "release: run this on a clean main" >&2
  exit 1
fi
if [ "$(git rev-parse HEAD)" != "$(git rev-parse origin/main)" ]; then
  echo "release: main is not up to date (git pull)" >&2
  exit 1
fi

pnpm install --frozen-lockfile
pnpm check
pnpm build
gh workflow run release-please.yml --ref main
echo "release: merge the release PR once it is green"

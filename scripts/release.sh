#!/bin/sh
# Publishes the version of package.json from a clean main, under your own
# account (D-014). The release then triggers release.yml, which attaches the zip.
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
tag="v$(node -p 'require("./package.json").version')"
if git ls-remote --exit-code --tags origin "$tag" >/dev/null; then
  echo "release: $tag exists. Bump \"version\" in package.json through a PR first." >&2
  exit 1
fi
gh release create "$tag" --target "$(git rev-parse HEAD)" --title "$tag" --generate-notes

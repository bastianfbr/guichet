#!/bin/sh
# Builds the installable archive as dist/guichet-<version>.zip.
set -eu
cd "$(dirname "$0")/.."

version=$(node -p 'require("./package.json").version')
rm -rf .output dist
pnpm zip
mkdir -p dist
cp .output/*-chrome.zip "dist/guichet-$version.zip"
echo "dist/guichet-$version.zip"

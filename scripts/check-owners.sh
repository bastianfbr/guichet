#!/bin/sh
# Some things have exactly one owner (D-004). A match anywhere else fails.
cd "$(dirname "$0")/.." || exit 1
failed=0

only() { # <owner path> <extended regex> <what> <pathspec>...
  owner=$1 pattern=$2 what=$3
  shift 3
  found=$(git grep --untracked -nIE "$pattern" -- "$@" ':!*.test.ts' | grep -v "^$owner")
  [ -z "$found" ] && return
  echo "$what belongs in $owner only:" >&2
  echo "$found" >&2
  failed=1
}

only src/services/cache.ts 'storage\.(local|sync|session|managed)\b' 'chrome.storage' src entrypoints
only src/services/allocine.ts 'fetch\([^)]*allocine|www\.allocine\.fr/film/fichefilm-' 'Allociné fetching' src entrypoints
only entrypoints/letterboxd.content/selectors.ts 'querySelector|getElementById\(|getElementsBy' 'Letterboxd selectors' entrypoints/letterboxd.content src

exit $failed

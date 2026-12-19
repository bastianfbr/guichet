#!/bin/sh
# Some things have exactly one owner (D-004). A match anywhere else fails.
cd "$(dirname "$0")/.." || exit 1
failed=0

only() { # <owner path> <extended regex> <what>
  found=$(git grep --untracked -nIE "$2" -- 'src/*.ts' 'entrypoints/*.ts' ':!*.test.ts' |
    grep -v "^$1")
  [ -z "$found" ] && return
  echo "$3 belongs in $1 only:" >&2
  echo "$found" >&2
  failed=1
}

only src/services/cache.ts 'storage\.(local|sync|session|managed)' 'chrome.storage'
only src/services/allocine.ts 'fetch\([^)]*allocine|www\.allocine\.fr/film/fichefilm-' 'Allociné fetching'
only entrypoints/letterboxd.content/selectors.ts 'querySelector|getElementById\(|getElementsBy' 'Letterboxd selectors'

exit $failed

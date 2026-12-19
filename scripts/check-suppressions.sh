#!/bin/sh
# Every lint suppression names the rule and says why after " -- ":
#   // oxlint-disable-next-line max-lines -- generated table
# oxlint has no rule for it, so this checks it (D-004). Tracked and new files.
cd "$(dirname "$0")/.." || exit 1

found=$(git grep --untracked -nIE '(eslint|oxlint)-disable' -- \
  '*.ts' '*.js' '*.mjs' '*.mts' ':!scripts/*' |
  grep -vE '(eslint|oxlint)-disable[a-z-]* +[^ ]+.* -- +[^ ]')

[ -z "$found" ] && exit 0
echo "Lint suppressions without a rule and a reason (\"<directive> <rule> -- <why>\"):" >&2
echo "$found" >&2
exit 1

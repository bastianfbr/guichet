#!/usr/bin/env bash
# Stop: before Claude hands back, typecheck and lint if code changed. A failure
# is reported back (exit 2). Never loops: stop_hook_active ends the second try.
set -uo pipefail

active=$(node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{console.log(!!JSON.parse(s).stop_hook_active)}catch{console.log(false)}})')
[[ "$active" == "true" ]] && exit 0

# The checkout the session works in (may be a git worktree).
cd "$(git rev-parse --show-toplevel 2>/dev/null || echo "$CLAUDE_PROJECT_DIR")" || exit 0
[[ -d node_modules ]] || exit 0

paths=('*.ts' '*.mjs' '*.mts' ':!.claude/**')
[[ -z "$(git status --porcelain -- "${paths[@]}" 2>/dev/null)" ]] && exit 0

# Skip when the code is exactly as it was at the last passing check.
fingerprint=$({
  git rev-parse HEAD
  git diff HEAD -- "${paths[@]}"
  git ls-files -o --exclude-standard -- "${paths[@]}" | git hash-object --stdin-paths
} 2>/dev/null | git hash-object --stdin)
stamp="$(git rev-parse --git-dir)/claude-stop-check"
[[ "$(cat "$stamp" 2>/dev/null)" == "$fingerprint" ]] && exit 0

for step in typecheck lint; do
  if ! out=$(pnpm "$step" 2>&1); then
    echo "pnpm $step failed:" >&2
    echo "$out" | tail -40 >&2
    exit 2
  fi
done
echo "$fingerprint" >"$stamp"

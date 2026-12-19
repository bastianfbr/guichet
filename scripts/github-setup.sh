#!/bin/sh
# Repository settings, labels and branch protection. Idempotent.
#   gh repo create guichet --public --source . --push
#   sh scripts/github-setup.sh
# --enable-releases also lets GitHub Actions open PRs and turns on
# release-please (D-010). That one is for the repository owner.
set -eu
cd "$(dirname "$0")/.."

repo=$(gh repo view --json nameWithOwner --jq .nameWithOwner)
echo "Setting up $repo"
git ls-remote --exit-code origin main >/dev/null ||
  { echo "Push main first." >&2; exit 1; }

gh repo edit "$repo" \
  --enable-squash-merge --enable-merge-commit=false --enable-rebase-merge=false \
  --enable-auto-merge --delete-branch-on-merge \
  --enable-projects=false --enable-wiki=false
gh api -X PATCH "repos/$repo" \
  -f squash_merge_commit_title=PR_TITLE -f squash_merge_commit_message=PR_BODY >/dev/null

label() { gh label create "$1" --color "$2" --description "$3" --force >/dev/null; }
label "in progress" FBCA04 "Claimed: an agent or a person is on it"
label bug D73A4A "Something doesn't work"
label blocked B60205 "Waits on a decision or another issue"
for area in core services ui ci docs; do
  label "area:$area" 1D76DB "Touches $area"
done

# main: PRs only, squash only, "CI passed" required, no bypass. 15368 is the
# GitHub Actions app.
if gh api "repos/$repo/rulesets" --jq '.[].name' | grep -qx 'Protect main'; then
  echo "Ruleset 'Protect main' exists"
else
  gh api -X POST "repos/$repo/rulesets" --input - >/dev/null <<'JSON'
{
  "name": "Protect main",
  "target": "branch",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["~DEFAULT_BRANCH"], "exclude": [] } },
  "bypass_actors": [],
  "rules": [
    { "type": "deletion" },
    { "type": "non_fast_forward" },
    {
      "type": "pull_request",
      "parameters": {
        "required_approving_review_count": 0,
        "dismiss_stale_reviews_on_push": false,
        "require_code_owner_review": false,
        "require_last_push_approval": false,
        "required_review_thread_resolution": false,
        "allowed_merge_methods": ["squash"]
      }
    },
    {
      "type": "required_status_checks",
      "parameters": {
        "strict_required_status_checks_policy": false,
        "required_status_checks": [{ "context": "CI passed", "integration_id": 15368 }]
      }
    }
  ]
}
JSON
  echo "Ruleset 'Protect main' added"
fi

if [ "${1:-}" = --enable-releases ]; then
  gh api -X PUT "repos/$repo/actions/permissions/workflow" \
    -f default_workflow_permissions=read -F can_approve_pull_request_reviews=true
  gh variable set RELEASES_ENABLED --repo "$repo" --body true
  echo "Releases enabled"
fi

if [ -z "$(gh issue list --state all --limit 1 --json number --jq '.[].number')" ]; then
  gh issue create --title "Scope v1 and split it into issues" --body "## What
Turn docs/brief.md into one issue per concern.

## Why
So that agents can claim independent pieces of work.

## Done when
The product issues exist." >/dev/null
fi
echo "Done."

# Guichet

A Chrome extension (Manifest V3, TypeScript) that shows French cinema
admissions (first week and total, from Allociné) on Letterboxd film pages.
The product spec is [docs/brief.md](docs/brief.md). Several agents may work
here at once: small files, design tokens only, one checked recipe.
**Prefer adding a file to growing one.**

## Where things live

| What                                              | Where                                          |
| ------------------------------------------------- | ---------------------------------------------- |
| Product spec and mock-up                          | [docs/brief.md](docs/brief.md), `docs/design/` |
| Work: tasks, who has them, what's done            | GitHub issues (`gh issue list`)                |
| Decisions that bind future work, and why          | [docs/decisions.md](docs/decisions.md)         |
| What we know about Allociné, Wikidata, Letterboxd | [docs/data-sources.md](docs/data-sources.md)   |
| Why one change was built the way it is            | its PR body (`git log` → PR number)            |
| Manual test in Chrome                             | [docs/smoke-test.md](docs/smoke-test.md)       |

## Stack

WXT, TypeScript strict, Manifest V3, Chrome only. No UI framework: DOM and a
closed Shadow DOM. pnpm (corepack), Node ≥ 22. oxlint + oxfmt, fallow,
Vitest, lefthook, commitlint.

## Layout

```
entrypoints/
  background.ts            # wiring only: listens for messages, calls services
  letterboxd.content/      # reads the page, asks for figures, mounts the UI
    selectors.ts           # every Letterboxd DOM selector, with fallbacks
  popup/                   # enable switch, clear cache
src/
  core/                    # pure: types, formatting, parser, cache rules
  services/                # wikidata, allocine, cache (chrome.storage), resolve-film
  messaging/protocol.ts    # typed content <-> background messages
  ui/                      # badge, popover, shadow root, tokens.css
test/fixtures/             # real, dated Allociné and Wikidata responses
preview/                   # static page mounting the badge with fake data
scripts/ store/ docs/
```

## Limits (enforced by `pnpm lint` and `pnpm lint:suppressions`)

- 200 lines per file (300 for tests), 60 per function.
- Imports go down only: `core` ← `services` ← `ui`/`messaging` ←
  `entrypoints`. `core` uses no `chrome.*`, DOM or `fetch`.
- One owner each: `chrome.storage` (`services/cache.ts`), the Allociné fetch
  (`services/allocine.ts`), Letterboxd selectors (`selectors.ts`).
- No `innerHTML` and friends: `createElement` + `textContent`.
- No unused files, exports or dependencies (fallow).
- A suppression names its rule and says why after `--`.

## Working on a task

1. **Read it:** `gh issue view <n> --comments` and the decisions it touches.
2. **Claim it:** skip it if it has `in progress` or a linked branch/PR.
   Otherwise `gh issue edit <n> --add-label "in progress"`.
3. **Own worktree and branch** from an up-to-date `main`: `type/<n>-short-name`
   (`feat/2-parser`, `fix/12-badge-overlap`).
4. **Small:** one issue, one concern. A second problem is a new issue.
5. **PR** once `pnpm check` and `pnpm build` pass: title
   `type(scope): summary`, body following the template with `Fixes #<n>`.
   Squash-merge (`gh pr merge <n> --squash`) once "CI passed" is green.
6. **Clean up:** remove the worktree and the label.

**Decision or PR body?** If the next issue needs to know it, add an entry to
`docs/decisions.md`. Otherwise it belongs in the PR body.

## Commands

```sh
pnpm dev            # WXT dev build with reload
pnpm build          # .output/chrome-mv3, load it unpacked
pnpm zip            # installable archive
pnpm preview        # badge and popover with fake data
pnpm check          # lint, suppressions, unused, types, format, tests
pnpm lint:fix | format | test | test:watch
sh scripts/new-fixture.sh <allocine-id>   # one request, never in a loop
pnpm release        # checks main, then asks release-please for a release PR
```

## Definition of done

1. `pnpm check` and `pnpm build` pass.
2. UI changed: `visual-check` subagent against the mock-up.
3. Permissions, network or storage changed: `mv3-review` subagent.
4. A decision that binds future work is in `docs/decisions.md`.

## Conventions

- Commits and PR titles: `type(scope): summary`, at most 100 characters,
  types `feat fix chore refactor test docs ci perf`, imperative, English.
- Comments say **why**, in English. No commented-out code. `TODO(#12): …`
  only, never a bare TODO.
- UI, README and docs in French with proper typography (`’`, `…`,
  non-breaking space before `: ; ! ?`). `AGENTS.md`, `.claude/`,
  `docs/decisions.md`, comments, commits and PRs in English.
- Never commit secrets. "Letterboxd" and "Allociné" never appear in the
  extension's or repo's name, only in descriptions saying it is unaffiliated.

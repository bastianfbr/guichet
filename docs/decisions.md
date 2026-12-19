# Decision log

One entry per decision that binds future work. To change one, add an entry
that supersedes it.

| ID    | Decision                                                         | Status |
| ----- | ---------------------------------------------------------------- | ------ |
| D-001 | Product name Guichet; third-party brands never in names or icons | agreed |
| D-002 | WXT + strict TypeScript, Manifest V3, Chrome only                | agreed |
| D-003 | No UI framework: DOM, closed Shadow DOM, tokens in one file      | agreed |
| D-004 | Structure enforced by tools                                      | agreed |
| D-005 | Permissions: storage, Allociné film pages, the Wikidata API      | agreed |
| D-006 | One MediaWiki API request maps a slug, TMDB id as fallback       | agreed |
| D-007 | Good conduct towards Allociné and Wikidata                       | agreed |
| D-008 | Parse with htmlparser2 in the service worker; no HTML injection  | agreed |
| D-009 | Versioned cache with TTLs computed in `core`                     | agreed |
| D-010 | Releases by release-please; workflows chained explicitly         | D-014  |
| D-011 | Agent settings only restrict; auto-approvals are opt-in          | agreed |
| D-012 | Figures are always shown, in the page flow; no hover or click    | agreed |
| D-013 | The weekly chart opens in a modal dialog, which links Allociné   | agreed |
| D-014 | Releases are cut by hand from the owner's account                | agreed |
| D-015 | The icon is a cinema ticket in the flag colours                  | agreed |

---

### D-001 Name

**2026-12-19.** The extension and repo are `guichet`. “Letterboxd” and
“Allociné” appear only in descriptions that say the project is unaffiliated.
The icon is the three-bar mark of the mock-up.

### D-002 Stack

**2026-12-19.** WXT generates the manifest and builds with Vite. TypeScript
strict, pnpm pinned by `packageManager`, Node ≥ 22. Chrome only in v1.

### D-003 UI without a framework

**2026-12-19.** Two small widgets don't pay for a framework. They live in a
closed Shadow DOM, so page styles and ours never meet. All colours are in
`src/ui/tokens.css`.

### D-004 Guardrails

**2026-12-19.** 200 lines per file, 60 per function, imports
`core ← services ← ui/messaging ← entrypoints`, single owners for storage,
the Allociné fetch and Letterboxd selectors (`scripts/check-owners.sh`),
reasoned suppressions, no unused code. Git hooks and CI run them.

### D-005 Permissions

**2026-12-19.** `storage`; host permissions
`https://www.allocine.fr/film/*` and `https://www.wikidata.org/w/api.php*`;
content script on `https://letterboxd.com/film/*`. Anything more needs a new
entry.

### D-006 Film mapping

**2026-12-19.** One request to the MediaWiki API: `generator=search` with
`haswbstatement:P6127=<slug>|P4947=<tmdb>` (the TMDB movie id is read from
the page) and `prop=revisions`, so the answer carries the item's statements and
its AlloCiné id (P1265). A slug match wins. Rejected: the SPARQL endpoint,
measured at 5-13 s per query (above our 8 s timeout, and it timed out on an
absent film), and `list=search` + `wbgetclaims`, which needs two requests.
The cost is a heavier answer (up to ~50 kB compressed for a big film).
Allociné's search is never used. Coverage is in
[data-sources.md](data-sources.md).

### D-007 Good conduct

**2026-12-19.** At most one Allociné request per film and visit, only for an
opened film page; in-flight dedupe; cache; 8 s timeout; `credentials: 'omit'`,
no referrer, no custom header; redirects are not followed (a film without
box-office redirects to its sheet). Errors are never cached; the content
script retries a retryable error once, after 30 s. Only numbers are stored.

### D-008 Parsing

**2026-12-19.** A service worker has no `DOMParser`. `htmlparser2` (streaming,
no DOM) keeps the parser a pure function; an offscreen document would add a
permission and a lifecycle. The table is chosen by its `<th>` headers: US
cells also carry `data-heading="Entrées"`. The parser returns only
`{ firstWeek, cumul, lastWeekEnd }`; ids and dates are added by the service.
External strings reach the DOM through `textContent` only.

### D-009 Cache

**2026-12-19.** `chrome.storage.local`, keys prefixed `v1:`. Slug → AlloCiné
id: 30 days. Figures: 6 h if the last week with admissions ended less than 30
days ago (or its date can't be read), else 7 days. `not-found`: 24 h.
`error`: never. Durations live in `src/core/cache-rules.ts`, tested with an
injected clock.

### D-010 Releases

**2026-12-19.** release-please opens the release PR with `GITHUB_TOKEN`.
GitHub holds that PR's workflows until a person with write access approves
them, after each update of the PR; `CI passed` then counts as usual (seen on
#22). A CI run started by `workflow_dispatch` succeeds but does not attach to
the PR, so the workflow doesn't start one. Releases made with `GITHUB_TOKEN`
start no other workflow, so `release-please.yml` calls `release.yml` itself.
Releases stay off until the owner turns them on
(`scripts/github-setup.sh --enable-releases`).

### D-011 Agent settings

**2026-12-19.** `.claude/settings.json` holds deny rules and the Stop hook.
The allow list and the MCP server approval are in
`.claude/settings.allow.example.json`; a person copies them if they want them.

### D-012 Figures always shown

**2026-12-19.** The owner wants the figures visible without any gesture. The
popover is gone: a panel is appended to the poster box, in the page flow, so it
pushes Letterboxd's content down instead of covering it. The badge stays on the
poster as a plain label. Supersedes the mock-up's hover behaviour.

### D-013 Weekly detail

**2026-12-19.** “Détail par semaine” opens a native modal `<dialog>` inside
the closed shadow root: weekly bars and the link to Allociné. D-012 still holds
for the headline figures. The weekly counts come from the page already fetched
(no new request or permission); cached figures moved to `v2:box:` keys.

### D-014 Releases by hand

**2026-12-19.** Supersedes D-010. release-please committed as
`github-actions[bot]`, which GitHub lists as a contributor. The owner bumps
`package.json` in a PR, then `pnpm release` creates the tag and the GitHub
release with their account; `release.yml` runs on `release: published` and
attaches the zip.

### D-015 Ticket icon

**2026-12-19.** Supersedes the icon sentence of D-001. The three flag bars said
“France” but not “cinema”. The icon is a ticket with a blue and a red stripe on
the dark badge ground, drawn by `scripts/icons.mjs`; 16 px has its own, larger
ticket. The badge on the poster keeps the small flag: it says the figures are
French.

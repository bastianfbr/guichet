---
paths:
  - '**/*.test.ts'
  - 'test/**'
  - 'vitest.config.mts'
---

# Tests

- Vitest, next to the file tested (`parser.ts` → `parser.test.ts`).
- Real fixtures in `test/fixtures/`, dated, made with `scripts/new-fixture.sh`.
- No network in tests: mock `fetch`. Inject the clock; never read `Date.now()`
  inside logic under test.
- No Playwright in CI: `docs/smoke-test.md` is the manual check.

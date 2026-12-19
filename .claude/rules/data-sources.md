---
paths:
  - 'src/services/**'
  - 'src/core/parse*.ts'
  - 'test/fixtures/**'
  - 'scripts/new-fixture.sh'
---

# Good conduct towards data sources (D-007)

- At most **one** Allociné request per film and per visit, only when the user
  opens a film page. Never in bursts, never in the background.
- Deduplicate in-flight requests, cache every answer, time out after 8 s.
- No cookies (`credentials: 'omit'`), no custom headers, no user data. Only a
  film id (Allociné) and a slug / TMDB id (Wikidata) leave the browser.
- Never use Allociné's search (`/rechercher/` is disallowed to robots).
- Read the France table only. Store numbers, never HTML.
- Don't follow Allociné redirects: that would be a second request.

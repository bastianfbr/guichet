---
paths:
  - 'entrypoints/**'
  - 'src/services/**'
  - 'src/messaging/**'
  - 'wxt.config.ts'
---

# Extension (MV3)

- The service worker is stateless: it can die between two events. Anything
  that must survive goes through `services/cache.ts`. A module-level map of
  in-flight requests is fine, since losing it costs nothing.
- Content and background talk only through `src/messaging/protocol.ts`
  (discriminated union). The background validates what it receives.
- Permissions stay minimal: `storage`, the two hosts of D-005, the Letterboxd
  content script. No `<all_urls>`, no `tabs`, no remote code, no analytics.
- A new permission needs a decision entry and an `mv3-review`.

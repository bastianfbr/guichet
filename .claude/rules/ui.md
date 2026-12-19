---
paths:
  - 'src/ui/**'
  - 'entrypoints/popup/**'
  - 'entrypoints/letterboxd.content/**'
  - 'preview/**'
---

# UI

- The badge, panel and dialog render in a **closed** Shadow DOM.
- Colours only in `src/ui/tokens.css`, used through `var(--g-…)`.
- `createElement` and `textContent` only, never `innerHTML`.
- No remote font or asset. `font-family: inherit` on the page.
- Badge: a plain label. Weekly detail: native modal `<dialog>`, closed by the
  cross, Escape or a backdrop click; 44 px hit areas; contrast ≥ 4.5:1; honour
  `prefers-reduced-motion`.
- UI copy in French.

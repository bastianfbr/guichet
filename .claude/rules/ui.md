---
paths:
  - 'src/ui/**'
  - 'entrypoints/popup/**'
  - 'entrypoints/letterboxd.content/**'
  - 'preview/**'
---

# UI

- The badge and popover render in a **closed** Shadow DOM.
- Colours only in `src/ui/tokens.css`, used through `var(--g-…)`.
- `createElement` and `textContent` only, never `innerHTML`.
- No remote font or asset. `font-family: inherit` on the page.
- Badge: `button` with `aria-expanded`/`aria-controls`; popover: non-modal
  `role="dialog"`, closed by Escape and outside click; 44 px hit areas;
  contrast ≥ 4.5:1; honour `prefers-reduced-motion`.
- UI copy in French.

import { mountWidget } from '@/src/ui/widget'

// The real widget on an original poster, with invented figures.
const figures = { firstWeek: 412380, cumul: 1204910, allocineUrl: 'https://example.org/' }

for (const slot of document.querySelectorAll<HTMLElement>('.slot')) {
  const { root } = mountWidget(slot, figures)
  // A click pins the popover; an outside click would close the previous one.
  if (slot.hasAttribute('data-open')) root.querySelector<HTMLButtonElement>('.badge')?.click()
}

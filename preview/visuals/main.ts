import { mountWidget } from '@/src/ui/widget'

// The real widget on an original poster, with invented figures.
const figures = {
  firstWeek: 412380,
  weeks: [412380, 355120, 238040, 140870, 58500],
  cumul: 1204910,
  allocineUrl: 'https://example.org/',
}

for (const slot of document.querySelectorAll<HTMLElement>('.slot:not(.open-detail)')) {
  mountWidget(slot, figures)
}

// The open dialog, as a reader sees it over the page.
for (const slot of document.querySelectorAll<HTMLElement>('.open-detail')) {
  const { root } = mountWidget(slot, figures)
  root.querySelector<HTMLButtonElement>('.link')?.click()
  // No focus ring on a still image.
  ;(root.activeElement as HTMLElement | null)?.blur()
}

// The dialog as a card beside the poster: not modal, the rest of its widget hidden.
for (const slot of document.querySelectorAll<HTMLElement>('.card')) {
  const { root } = mountWidget(slot, figures)
  for (const part of root.querySelectorAll<HTMLElement>('.overlay, .panel')) part.hidden = true
  const dialog = root.querySelector('dialog')
  if (dialog) {
    dialog.style.cssText = 'position: static; width: 100%; margin: 0'
    dialog.setAttribute('open', '')
  }
}

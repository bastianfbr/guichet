import { mountWidget } from '@/src/ui/widget'

// The real widget on an original poster, with invented figures.
const figures = {
  firstWeek: 412380,
  weeks: [412380, 355120, 238040, 140870, 58500],
  cumul: 1204910,
  allocineUrl: 'https://example.org/',
}

for (const slot of document.querySelectorAll<HTMLElement>('.slot')) {
  mountWidget(slot, figures)
}

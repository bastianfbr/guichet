import { mountWidget } from '@/src/ui/widget'

// Fake figures from the mock-up: no network, no storage.
const poster = document.getElementById('poster')
if (poster) {
  mountWidget(poster, {
    firstWeek: 412380,
    weeks: [412380, 355120, 238040, 140870, 58500],
    cumul: 1204910,
    allocineUrl: 'https://example.org/',
  })
}

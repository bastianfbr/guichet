import type { BoxOfficeFr } from './types'

// Every cache duration lives here (D-009). `now` is always passed in.

const HOUR = 3_600_000
const DAY = 24 * HOUR

export const MAPPING_TTL = 30 * DAY
export const NOT_FOUND_TTL = DAY
const RUNNING_FILM_TTL = 6 * HOUR
const SETTLED_FILM_TTL = 7 * DAY
const RECENT = 30 * DAY

/** How long to keep a result, in ms; 0 means never cache it. */
export function resultTtl(result: BoxOfficeFr, lastWeekEnd: number | null, now: number): number {
  if (result.status === 'error') return 0
  if (result.status === 'not-found') return NOT_FOUND_TTL
  // An unreadable date counts as recent: better to ask again than to go stale.
  const recent = lastWeekEnd === null || now - lastWeekEnd < RECENT
  return recent ? RUNNING_FILM_TTL : SETTLED_FILM_TTL
}

export const isFresh = (expiresAt: number, now: number): boolean => now < expiresAt

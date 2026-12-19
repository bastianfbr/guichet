import type { FilmRef } from '@/src/core/types'

// Typed messages between the content script and the background.

type Request = { type: 'box-office/lookup'; film: FilmRef }

export const lookupRequest = (film: FilmRef): Request => ({ type: 'box-office/lookup', film })

/** Validates what arrives: a message is data, whoever sent it. */
export function parseRequest(message: unknown): Request | null {
  if (typeof message !== 'object' || message === null) return null
  const { type, film } = message as Partial<Request>
  if (type !== 'box-office/lookup' || typeof film?.slug !== 'string') return null
  const { slug, tmdbId } = film
  const validId = tmdbId === null || (Number.isSafeInteger(tmdbId) && tmdbId > 0)
  return validId ? lookupRequest({ slug, tmdbId }) : null
}

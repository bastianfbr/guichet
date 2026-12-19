import { MAPPING_TTL, NOT_FOUND_TTL, resultTtl } from '@/src/core/cache-rules'
import { normalizeSlug } from '@/src/core/slug'
import type { BoxOfficeFr, FilmRef, LookupReply } from '@/src/core/types'
import { fetchBoxOffice } from './allocine'
import type { Cache } from './cache'
import { findAllocineId } from './wikidata'

type Deps = { cache: Cache; fetchFn: typeof fetch; now: () => number }

async function lookUp(film: FilmRef, { cache, fetchFn, now }: Deps): Promise<BoxOfficeFr> {
  let id = await cache.getMapping(film.slug)
  if (id === undefined) {
    const mapping = await findAllocineId(film, fetchFn)
    if (mapping.status === 'error') return mapping
    id = mapping.status === 'found' ? mapping.allocineId : null
    await cache.setMapping(film.slug, id, id === null ? NOT_FOUND_TTL : MAPPING_TTL)
  }
  if (id === null) return { status: 'not-found' }

  const cached = await cache.getResult(id)
  if (cached) return cached
  const { result, lastWeekEnd } = await fetchBoxOffice(id, fetchFn, now)
  const ttl = resultTtl(result, lastWeekEnd, now())
  if (ttl > 0) await cache.setResult(id, result, ttl)
  return result
}

export function createResolver(deps: Deps) {
  // Only dedupes concurrent asks: losing it with the service worker is fine.
  const pending = new Map<string, Promise<BoxOfficeFr>>()

  return async function resolve(film: FilmRef): Promise<LookupReply> {
    if (!(await deps.cache.isEnabled())) return { status: 'disabled' }
    const slug = normalizeSlug(film.slug)
    if (slug === null) return { status: 'not-found' }

    const running = pending.get(slug)
    if (running) return running
    const request = lookUp({ ...film, slug }, deps)
      .catch((): BoxOfficeFr => ({ status: 'error', retryable: false }))
      .finally(() => pending.delete(slug))
    pending.set(slug, request)
    return request
  }
}

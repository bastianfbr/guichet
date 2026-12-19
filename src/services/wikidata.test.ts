import { readFileSync } from 'node:fs'
import { expect, it, vi } from 'vitest'
import { findAllocineId, lookupUrl } from './wikidata'

const reply = (name: string) =>
  vi.fn<typeof fetch>(
    async () => new Response(readFileSync(`test/fixtures/wikidata-${name}-2026-12-19.json`)),
  )

it('finds a film by its slug', async () => {
  const film = { slug: 'parasite-2019', tmdbId: 496243 }
  expect(await findAllocineId(film, reply('found'))).toEqual({
    status: 'found',
    allocineId: 255238,
  })
})

it('falls back to the TMDB id when Wikidata has another slug', async () => {
  const film = { slug: 'lamour-ouf', tmdbId: 959604 }
  expect(await findAllocineId(film, reply('tmdb-only'))).toEqual({
    status: 'found',
    allocineId: 221617,
  })
})

it('reports an absent film', async () => {
  const film = { slug: 'no-such-film-zzz', tmdbId: null }
  expect(await findAllocineId(film, reply('absent'))).toEqual({ status: 'not-found' })
})

it('sends one anonymous request', async () => {
  const fetchFn = reply('absent')
  await findAllocineId({ slug: 'x', tmdbId: null }, fetchFn)
  expect(fetchFn).toHaveBeenCalledTimes(1)
  expect(fetchFn.mock.calls[0]?.[1]).toMatchObject({ credentials: 'omit' })
  expect(lookupUrl({ slug: 'x', tmdbId: null })).not.toContain('P4947')
})

it.each([
  [new Response('', { status: 429 }), true],
  [new Response('', { status: 400 }), false],
  [new Response('not json'), false],
  [new Response('{"error":{"code":"x"}}'), true],
])('reports HTTP and API failures', async (response, retryable) => {
  const result = await findAllocineId({ slug: 'x', tmdbId: null }, async () => response)
  expect(result).toEqual({ status: 'error', retryable })
})

it('reports a network failure as retryable', async () => {
  const result = await findAllocineId({ slug: 'x', tmdbId: null }, async () => {
    throw new TypeError('offline')
  })
  expect(result).toEqual({ status: 'error', retryable: true })
})

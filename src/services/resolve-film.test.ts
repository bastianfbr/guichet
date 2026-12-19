import { readFileSync } from 'node:fs'
import { expect, it, vi } from 'vitest'
import { memoryArea } from '@/test/helpers/memory-area'
import { createCache } from './cache'
import { createResolver } from './resolve-film'

const read = (name: string) => readFileSync(`test/fixtures/${name}-2026-12-19.${ext(name)}`, 'utf8')
const ext = (name: string) => (name.startsWith('wikidata') ? 'json' : 'html')
const film = { slug: 'parasite-2019', tmdbId: 496243 }

function setup(wikidata = 'wikidata-found') {
  const fetchFn = vi.fn<typeof fetch>(async (url) => {
    const fromWikidata = String(url).startsWith('https://www.wikidata.org/')
    return new Response(read(fromWikidata ? wikidata : 'allocine-255238'))
  })
  let time = Date.UTC(2026, 11, 19)
  const now = () => time
  const cache = createCache(memoryArea(), now)
  const resolve = createResolver({ cache, fetchFn, now })
  return { fetchFn, cache, resolve, later: (ms: number) => (time += ms) }
}

it('asks once for concurrent and later visits', async () => {
  const { resolve, fetchFn, later } = setup()
  const [a, b] = await Promise.all([resolve(film), resolve(film)])
  expect(a).toMatchObject({ status: 'ok', cumul: 1884582 })
  expect(b).toEqual(a)
  later(6 * 24 * 3_600_000) // a settled film is kept 7 days
  await resolve(film)
  expect(fetchFn).toHaveBeenCalledTimes(2)
})

it('remembers an absent film', async () => {
  const { resolve, fetchFn } = setup('wikidata-absent')
  expect(await resolve(film)).toEqual({ status: 'not-found' })
  await resolve(film)
  expect(fetchFn).toHaveBeenCalledTimes(1)
})

it('never caches an error', async () => {
  const { resolve, fetchFn } = setup()
  fetchFn.mockImplementationOnce(async () => new Response('', { status: 500 }))
  expect(await resolve(film)).toEqual({ status: 'error', retryable: true })
  expect(await resolve(film)).toMatchObject({ status: 'ok' })
})

it('does nothing when switched off or given a bad slug', async () => {
  const { resolve, cache, fetchFn } = setup()
  expect(await resolve({ slug: '"}', tmdbId: null })).toEqual({ status: 'not-found' })
  await cache.setEnabled(false)
  expect(await resolve(film)).toEqual({ status: 'disabled' })
  expect(fetchFn).not.toHaveBeenCalled()
})

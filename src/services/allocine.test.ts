import { readFileSync } from 'node:fs'
import { afterEach, expect, it, vi } from 'vitest'
import { fetchBoxOffice } from './allocine'

const page = readFileSync('test/fixtures/allocine-255238-2026-12-19.html', 'utf8')
const run = (fetchFn: typeof fetch) => fetchBoxOffice(255238, fetchFn, () => 42)

afterEach(() => vi.useRealTimers())

it('returns the figures with their page', async () => {
  const fetchFn = vi.fn<typeof fetch>(async () => new Response(page))
  const { result } = await run(fetchFn)
  expect(result).toEqual({
    status: 'ok',
    firstWeek: 376842,
    weeks: expect.arrayContaining([376842]),
    cumul: 1884582,
    allocineId: 255238,
    allocineUrl: 'https://www.allocine.fr/film/fichefilm-255238/box-office/',
    fetchedAt: 42,
  })
  expect(fetchFn).toHaveBeenCalledTimes(1)
  expect(fetchFn.mock.calls[0]?.[1]).toMatchObject({ credentials: 'omit', redirect: 'manual' })
})

it.each([301, 404])('reads HTTP %i as not found', async (status) => {
  const { result } = await run(async () => new Response(null, { status }))
  expect(result).toEqual({ status: 'not-found' })
})

it.each([
  [503, true],
  [403, false],
])('reads HTTP %i as an error', async (status, retryable) => {
  const { result } = await run(async () => new Response(null, { status }))
  expect(result).toEqual({ status: 'error', retryable })
})

it('gives up after 8 seconds', async () => {
  vi.useFakeTimers()
  const hanging: typeof fetch = (_url, init) =>
    new Promise((_resolve, reject) =>
      init?.signal?.addEventListener('abort', () => reject(new Error('aborted'))),
    )
  const pending = run(hanging)
  await vi.advanceTimersByTimeAsync(8000)
  expect((await pending).result).toEqual({ status: 'error', retryable: true })
})

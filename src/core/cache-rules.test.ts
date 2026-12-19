import { expect, it } from 'vitest'
import { isFresh, MAPPING_TTL, NOT_FOUND_TTL, resultTtl } from './cache-rules'
import type { BoxOfficeFr } from './types'

const HOUR = 3_600_000
const DAY = 24 * HOUR
const NOW = Date.UTC(2026, 11, 19)
const ok: BoxOfficeFr = {
  status: 'ok',
  firstWeek: 1,
  weeks: [1, 1],
  cumul: 2,
  allocineId: 3,
  allocineUrl: 'u',
  fetchedAt: NOW,
}

it('keeps a running film for 6 hours', () => {
  expect(resultTtl(ok, NOW - 29 * DAY, NOW)).toBe(6 * HOUR)
})

it('keeps a settled film for 7 days', () => {
  expect(resultTtl(ok, NOW - 30 * DAY, NOW)).toBe(7 * DAY)
})

it('treats an unknown date as running', () => {
  expect(resultTtl(ok, null, NOW)).toBe(6 * HOUR)
})

it('keeps not-found for a day and never keeps errors', () => {
  expect(resultTtl({ status: 'not-found' }, null, NOW)).toBe(DAY)
  expect(resultTtl({ status: 'error', retryable: true }, null, NOW)).toBe(0)
})

it('expires at the exact deadline', () => {
  expect(isFresh(NOW + 1, NOW)).toBe(true)
  expect(isFresh(NOW, NOW)).toBe(false)
})

it('keeps a mapping 30 days and an absence one day', () => {
  expect(MAPPING_TTL).toBe(30 * DAY)
  expect(NOT_FOUND_TTL).toBe(DAY)
})

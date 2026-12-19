import { expect, it } from 'vitest'
import { lookupRequest, parseRequest } from './protocol'

it('round-trips a lookup', () => {
  const request = lookupRequest({ slug: 'a', tmdbId: null })
  expect(parseRequest(structuredClone(request))).toEqual(request)
})

it.each([
  null,
  'x',
  {},
  { type: 'other' },
  { type: 'box-office/lookup' },
  { type: 'box-office/lookup', film: { slug: 1, tmdbId: null } },
  { type: 'box-office/lookup', film: { slug: 'a', tmdbId: '1|P31=x' } },
  { type: 'box-office/lookup', film: { slug: 'a', tmdbId: -1 } },
])('rejects %j', (message) => {
  expect(parseRequest(message)).toBeNull()
})

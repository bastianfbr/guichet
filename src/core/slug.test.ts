import { expect, it } from 'vitest'
import { normalizeSlug } from './slug'

it('accepts Letterboxd slugs', () => {
  expect(normalizeSlug('Parasite-2019 ')).toBe('parasite-2019')
})

it.each(['', 'a/b', 'x" } UNION {', 'é', 'a'.repeat(201)])('rejects %j', (raw) => {
  expect(normalizeSlug(raw)).toBeNull()
})

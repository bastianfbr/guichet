import { expect, it } from 'vitest'
import { memoryArea } from '@/test/helpers/memory-area'
import { createCache } from './cache'

it('returns entries until they expire', async () => {
  let now = 1000
  const cache = createCache(memoryArea(), () => now)
  await cache.setMapping('a', 12, 500)
  await cache.setResult(12, { status: 'not-found' }, 500)
  expect(await cache.getMapping('a')).toBe(12)
  expect(await cache.getResult(12)).toEqual({ status: 'not-found' })
  now = 1500
  expect(await cache.getMapping('a')).toBeUndefined()
  expect(await cache.getResult(12)).toBeUndefined()
})

it('tells a known absence from a miss', async () => {
  const cache = createCache(memoryArea(), () => 0)
  await cache.setMapping('a', null, 10)
  expect(await cache.getMapping('a')).toBeNull()
  expect(await cache.getMapping('b')).toBeUndefined()
})

it('clears films under v1: and keeps the settings', async () => {
  const area = memoryArea()
  const cache = createCache(area, () => 0)
  expect(await cache.isEnabled()).toBe(true)
  await cache.setEnabled(false)
  await cache.setMapping('a', 1, 10)
  await cache.clear()
  expect([...area.data.keys()]).toEqual(['v1:settings:enabled'])
  expect(await cache.isEnabled()).toBe(false)
})

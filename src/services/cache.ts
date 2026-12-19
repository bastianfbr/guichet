import { browser } from 'wxt/browser'
import { isFresh } from '@/src/core/cache-rules'
import type { BoxOfficeFr } from '@/src/core/types'

// The only owner of chrome.storage (D-009). Keys are versioned: `v1:`, then `v2:`.

export type Area = {
  get(keys: string | null): Promise<Record<string, unknown>>
  set(items: Record<string, unknown>): Promise<void>
  remove(keys: string[]): Promise<void>
}

type Entry<T> = { value: T; expiresAt: number }

const PREFIX = 'v1:'
// Figures gained the weekly series: entries stored without it must not be read.
const FIGURES = 'v2:box:'
const VERSIONED = /^v\d+:/
const SETTINGS = `${PREFIX}settings:`
const ENABLED = `${SETTINGS}enabled`

export type Cache = ReturnType<typeof createCache>

export function createCache(area: Area = browser.storage.local, now: () => number = Date.now) {
  async function read<T>(key: string): Promise<T | undefined> {
    const entry = (await area.get(key))[key] as Entry<T> | undefined
    return entry && isFresh(entry.expiresAt, now()) ? entry.value : undefined
  }
  const write = <T>(key: string, value: T, ttl: number) =>
    area.set({ [key]: { value, expiresAt: now() + ttl } })

  return {
    /** A null id means "known to be absent"; undefined means "ask again". */
    getMapping: (slug: string) => read<number | null>(`${PREFIX}film:${slug}`),
    setMapping: (slug: string, id: number | null, ttl: number) =>
      write(`${PREFIX}film:${slug}`, id, ttl),
    getResult: (id: number) => read<BoxOfficeFr>(`${FIGURES}${id}`),
    setResult: (id: number, result: BoxOfficeFr, ttl: number) =>
      write(`${FIGURES}${id}`, result, ttl),

    isEnabled: async () => (await area.get(ENABLED))[ENABLED] !== false,
    setEnabled: (enabled: boolean) => area.set({ [ENABLED]: enabled }),

    /** Forgets every film; settings stay. */
    async clear() {
      const keys = Object.keys(await area.get(null))
      await area.remove(keys.filter((k) => VERSIONED.test(k) && !k.startsWith(SETTINGS)))
    },
  }
}

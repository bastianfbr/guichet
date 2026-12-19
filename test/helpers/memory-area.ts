import type { Area } from '@/src/services/cache'

export function memoryArea(): Area & { data: Map<string, unknown> } {
  const data = new Map<string, unknown>()
  return {
    data,
    get: async (key) =>
      Object.fromEntries(
        key === null ? data : data.has(key) ? [[key, data.get(key)]] : ([] as [string, unknown][]),
      ),
    set: async (items) => {
      for (const [key, value] of Object.entries(items)) data.set(key, value)
    },
    remove: async (keys) => {
      for (const key of keys) data.delete(key)
    },
  }
}

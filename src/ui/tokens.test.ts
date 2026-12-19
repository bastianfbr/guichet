import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

const css = readFileSync('src/ui/tokens.css', 'utf8')
const token = (name: string) => new RegExp(`--g-${name}: (#[0-9a-f]{6})`).exec(css)?.[1] ?? ''

function luminance(hex: string): number {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const contrast = (a: string, b: string) => {
  const [hi = 0, lo = 0] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

it.each(['value', 'text', 'label', 'muted', 'accent'])('%s reads at 4.5:1 or more', (name) => {
  expect(contrast(token(name), token('surface'))).toBeGreaterThanOrEqual(4.5)
  expect(contrast(token(name), token('badge'))).toBeGreaterThanOrEqual(4.5)
})

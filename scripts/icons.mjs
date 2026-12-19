// Draws the three-bar mark of the mock-up as PNG icons: `node scripts/icons.mjs`.
import { readFileSync, writeFileSync } from 'node:fs'
import { crc32, deflateSync } from 'node:zlib'

const css = readFileSync(new URL('../src/ui/tokens.css', import.meta.url), 'utf8')
const bars = ['blue', 'white', 'red'].map((name) => {
  const hex = new RegExp(`--g-flag-${name}: #([0-9a-f]{6})`).exec(css)[1]
  return [0, 2, 4].map((i) => Number.parseInt(hex.slice(i, i + 2), 16))
})

function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type), data])
  const head = Buffer.alloc(4)
  const tail = Buffer.alloc(4)
  head.writeUInt32BE(data.length)
  tail.writeUInt32BE(crc32(body))
  return Buffer.concat([head, body, tail])
}

/** Coverage of a pixel by the rounded square, 4×4 supersampled. */
function coverage(x, y, size, inset, radius) {
  let hits = 0
  for (let i = 0; i < 16; i++) {
    const px = x + ((i % 4) + 0.5) / 4
    const py = y + (Math.floor(i / 4) + 0.5) / 4
    const dx = Math.max(inset + radius - px, 0, px - (size - inset - radius))
    const dy = Math.max(inset + radius - py, 0, py - (size - inset - radius))
    if (px >= inset && px <= size - inset && dx * dx + dy * dy <= radius * radius) hits++
  }
  return hits / 16
}

function png(size) {
  const inset = size / 16
  const width = size - 2 * inset
  const rows = Buffer.alloc(size * (size * 4 + 1))
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const bar = Math.min(2, Math.max(0, Math.floor(((x + 0.5 - inset) / width) * 3)))
      const alpha = Math.round(255 * coverage(x, y, size, inset, width / 6))
      rows.set([...bars[bar], alpha], y * (size * 4 + 1) + 1 + x * 4)
    }
  }
  const header = Buffer.alloc(13)
  header.writeUInt32BE(size, 0)
  header.writeUInt32BE(size, 4)
  header.set([8, 6], 8) // 8 bits, RGBA
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(rows)),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

for (const size of [16, 32, 48, 128]) {
  writeFileSync(new URL(`../public/icon/${size}.png`, import.meta.url), png(size))
}

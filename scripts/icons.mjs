// Draws the ticket mark (D-015) as PNG icons: `node scripts/icons.mjs`.
import { readFileSync, writeFileSync } from 'node:fs'
import { crc32, deflateSync } from 'node:zlib'

const css = readFileSync(new URL('../src/ui/tokens.css', import.meta.url), 'utf8')
const color = (name) => {
  const hex = new RegExp(`--g-${name}: #([0-9a-f]{6})`).exec(css)[1]
  return [0, 2, 4].map((i) => Number.parseInt(hex.slice(i, i + 2), 16))
}
const [ground, edge, blue, white, red] = [
  'badge',
  'border',
  'flag-blue',
  'flag-white',
  'flag-red',
].map(color)

// A cinema ticket, on a 128-unit grid. The 16 px icon gets a bigger one, on
// whole pixels, so that its notches survive.
const LARGE = { left: 24, right: 104, top: 40, bottom: 88, notch: 10, stripe: [34, 10, 50, 78] }
const SMALL = { left: 16, right: 112, top: 32, bottom: 96, notch: 16, stripe: [32, 16, 40, 88] }

function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type), data])
  const head = Buffer.alloc(4)
  const tail = Buffer.alloc(4)
  head.writeUInt32BE(data.length)
  tail.writeUInt32BE(crc32(body))
  return Buffer.concat([head, body, tail])
}

const inRounded = (x, y, inset, radius) => {
  const dx = Math.max(inset + radius - x, 0, x - (128 - inset - radius))
  const dy = Math.max(inset + radius - y, 0, y - (128 - inset - radius))
  return x >= inset && x <= 128 - inset && dx * dx + dy * dy <= radius * radius
}

/** The colour at a point of the grid, or null outside the icon. */
function paint(x, y, ticket) {
  if (!inRounded(x, y, 8, 24)) return null
  const { left, right, top, bottom, notch, stripe } = ticket
  const notched = Math.min(Math.hypot(x - left, y - 64), Math.hypot(x - right, y - 64)) < notch
  if (x < left || x > right || y < top || y > bottom || notched) {
    return inRounded(x, y, 11, 21) ? ground : edge
  }
  const [from, width, stripeTop, stripeBottom] = stripe
  if (y >= stripeTop && y <= stripeBottom) {
    if (x >= from && x <= from + width) return blue
    if (x >= 128 - from - width && x <= 128 - from) return red
  }
  return white
}

/** One pixel as RGBA, 4×4 supersampled. */
function pixel(x, y, size, ticket) {
  const hits = []
  for (let i = 0; i < 16; i++) {
    const px = ((x + ((i % 4) + 0.5) / 4) * 128) / size
    const py = ((y + (Math.floor(i / 4) + 0.5) / 4) * 128) / size
    const hit = paint(px, py, ticket)
    if (hit) hits.push(hit)
  }
  const mean = (c) => Math.round(hits.reduce((sum, hit) => sum + hit[c], 0) / (hits.length || 1))
  return [mean(0), mean(1), mean(2), Math.round((255 * hits.length) / 16)]
}

function png(size) {
  const ticket = size === 16 ? SMALL : LARGE
  const rows = Buffer.alloc(size * (size * 4 + 1))
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      rows.set(pixel(x, y, size, ticket), y * (size * 4 + 1) + 1 + x * 4)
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

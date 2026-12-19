// Renders the README and store images from preview/visuals/ with the installed
// Chrome: `pnpm visuals`.
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const config = fileURLToPath(new URL('../preview/vite.config.ts', import.meta.url))
const server = await createServer({ configFile: config, server: { port: 5198 } })
await server.listen()
const browser = await chromium.launch({ channel: 'chrome' })

const shots = [
  { page: 'cover', width: 1280, height: 640, to: 'docs/assets/cover.png' },
  { page: 'states', width: 960, height: 640, to: 'docs/assets/states.png' },
  { page: 'detail', width: 960, height: 640, to: 'docs/assets/detail.png' },
  // The store wants these sizes exactly.
  { page: 'store', width: 1280, height: 800, scale: 1, to: 'store/capture-1280x800.png' },
  { page: 'promo', width: 440, height: 280, scale: 1, to: 'store/promo-440x280.png' },
  { page: 'detail', width: 1280, height: 800, scale: 1, to: 'store/capture-detail-1280x800.png' },
]
for (const { page: name, width, height, scale = 2, to } of shots) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale })
  await page.goto(`http://localhost:5198/visuals/${name}.html`, { waitUntil: 'networkidle' })
  const path = fileURLToPath(new URL(`../${to}`, import.meta.url))
  await page.screenshot({ path })
  await page.close()
}

await browser.close()
await server.close()

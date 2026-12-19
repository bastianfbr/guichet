// Renders docs/assets/*.png from preview/visuals/ with the installed Chrome:
// `pnpm visuals`.
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const config = fileURLToPath(new URL('../preview/vite.config.ts', import.meta.url))
const server = await createServer({ configFile: config, server: { port: 5198 } })
await server.listen()
const browser = await chromium.launch({ channel: 'chrome' })

const shots = [
  { page: 'cover', width: 1280, height: 640 },
  { page: 'states', width: 960, height: 640 },
]
for (const { page: name, width, height } of shots) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 })
  await page.goto(`http://localhost:5198/visuals/${name}.html`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(300) // the popover's 120 ms entrance
  const path = fileURLToPath(new URL(`../docs/assets/${name}.png`, import.meta.url))
  await page.screenshot({ path })
  await page.close()
}

await browser.close()
await server.close()

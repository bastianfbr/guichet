import { browser } from 'wxt/browser'
import type { FilmRef, LookupReply } from '@/src/core/types'
import { lookupRequest } from '@/src/messaging/protocol'
import { debug } from '@/src/services/log'
import { mountWidget } from '@/src/ui/widget'
import { readFilmPage } from './selectors'

const RETRY_AFTER = 30_000

const ask = (film: FilmRef): Promise<LookupReply> =>
  browser.runtime.sendMessage(lookupRequest(film))

async function askWithOneRetry(film: FilmRef): Promise<LookupReply> {
  const reply = await ask(film)
  if (reply.status !== 'error' || !reply.retryable) return reply
  await new Promise((resolve) => setTimeout(resolve, RETRY_AFTER))
  return ask(film)
}

// Letterboxd loads each film page in full (no client-side navigation seen).
export default defineContentScript({
  matches: ['https://letterboxd.com/film/*'],
  async main() {
    const page = readFilmPage(document, location.pathname)
    if (!page) return debug('no film poster on this page')
    try {
      const reply = await askWithOneRetry(page.film)
      if (reply.status !== 'ok') return debug(page.film.slug, reply)
      mountWidget(page.poster, reply)
    } catch (error) {
      // E.g. the extension was reloaded under an open tab: show nothing.
      debug(error)
    }
  },
})

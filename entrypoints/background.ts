import { browser } from 'wxt/browser'
import { parseRequest } from '@/src/messaging/protocol'
import { createCache } from '@/src/services/cache'
import { createResolver } from '@/src/services/resolve-film'

// Wiring only: listens for messages and calls the services.
export default defineBackground(() => {
  const resolve = createResolver({
    cache: createCache(),
    fetchFn: (input, init) => fetch(input, init),
    now: Date.now,
  })

  browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
    const request = sender.id === browser.runtime.id ? parseRequest(message) : null
    if (!request) return
    const answer = async () => sendResponse(await resolve(request.film))
    void answer()
    // Keeps the channel open for the asynchronous answer.
    return true
  })
})

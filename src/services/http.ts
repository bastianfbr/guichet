// The one way out to the network (D-007): no cookies, no referrer, no custom
// headers, and a deadline that covers the body too.

const TIMEOUT_MS = 8000

type HttpReply = { status: number; redirected: boolean; body: string }

export async function getText(url: string, fetchFn: typeof fetch): Promise<HttpReply> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const response = await fetchFn(url, {
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      // Following would be a second request to the same host.
      redirect: 'manual',
      signal: controller.signal,
    })
    const redirected =
      response.type === 'opaqueredirect' || (response.status >= 300 && response.status < 400)
    const body = response.ok ? await response.text() : ''
    return { status: response.status, redirected, body }
  } finally {
    clearTimeout(timer)
  }
}

export const isRetryable = (status: number): boolean => status === 429 || status >= 500

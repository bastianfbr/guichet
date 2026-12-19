import { parseBoxOffice } from '@/src/core/parse-box-office'
import type { BoxOfficeFr } from '@/src/core/types'
import { getText, isRetryable } from './http'

// The only place that fetches Allociné (D-007).

export type Fetched = { result: BoxOfficeFr; lastWeekEnd: number | null }

export const boxOfficeUrl = (id: number): string =>
  `https://www.allocine.fr/film/fichefilm-${id}/box-office/`

const notFound: Fetched = { result: { status: 'not-found' }, lastWeekEnd: null }
const failed = (retryable: boolean): Fetched => ({
  result: { status: 'error', retryable },
  lastWeekEnd: null,
})

export async function fetchBoxOffice(
  id: number,
  fetchFn: typeof fetch,
  now: () => number,
): Promise<Fetched> {
  const allocineUrl = boxOfficeUrl(id)
  let reply
  try {
    reply = await getText(allocineUrl, fetchFn)
  } catch {
    return failed(true)
  }
  // A film without box-office redirects to its sheet.
  if (reply.redirected || reply.status === 404) return notFound
  if (reply.status !== 200) return failed(isRetryable(reply.status))
  try {
    const figures = parseBoxOffice(reply.body)
    if (!figures) return notFound
    const { firstWeek, weeks, cumul, lastWeekEnd } = figures
    const result: BoxOfficeFr = {
      status: 'ok',
      firstWeek,
      weeks,
      cumul,
      allocineId: id,
      allocineUrl,
      fetchedAt: now(),
    }
    return { result, lastWeekEnd }
  } catch {
    return failed(false)
  }
}

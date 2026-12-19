import type { FilmRef } from '@/src/core/types'
import { getText, isRetryable } from './http'

/*
 * One request (D-006): search the item by Letterboxd slug (P6127) OR TMDB movie
 * id (P4947) and get its statements back, to read the AlloCiné id (P1265).
 */

type Mapping =
  | { status: 'found'; allocineId: number }
  | { status: 'not-found' }
  | { status: 'error'; retryable: boolean }

type Statement = { rank?: string; mainsnak?: { datavalue?: { value?: unknown } } }
type Claims = Record<string, Statement[] | undefined>
type Page = { revisions?: { slots?: { main?: { content?: string } } }[] }

export function lookupUrl({ slug, tmdbId }: FilmRef): string {
  const tmdb = tmdbId === null ? '' : `|P4947=${tmdbId}`
  const params = new URLSearchParams({
    action: 'query',
    format: 'json',
    formatversion: '2',
    generator: 'search',
    gsrsearch: `haswbstatement:P6127=${slug}${tmdb}`,
    gsrlimit: '3',
    prop: 'revisions',
    rvprop: 'content',
    rvslots: 'main',
    origin: '*',
  })
  return `https://www.wikidata.org/w/api.php?${params}`
}

const values = (claims: Claims, property: string): string[] =>
  (claims[property] ?? []).flatMap((statement) => {
    const value = statement.mainsnak?.datavalue?.value
    return statement.rank !== 'deprecated' && typeof value === 'string' ? [value] : []
  })

const claimsOf = (page: Page): Claims => {
  const content = page.revisions?.[0]?.slots?.main?.content
  return content ? ((JSON.parse(content) as { claims?: Claims }).claims ?? {}) : {}
}

function pickId(pages: Page[], { slug, tmdbId }: FilmRef): number | null {
  const items = pages.map(claimsOf)
  // A slug match is the film on screen; the TMDB id is only the fallback.
  const bySlug = items.filter((claims) => values(claims, 'P6127').includes(slug))
  const byTmdb = items.filter((claims) => values(claims, 'P4947').includes(String(tmdbId)))
  const ids = [...bySlug, ...byTmdb].flatMap((claims) => values(claims, 'P1265'))
  const id = ids.find((value) => /^\d+$/.test(value))
  return id === undefined ? null : Number(id)
}

export async function findAllocineId(film: FilmRef, fetchFn: typeof fetch): Promise<Mapping> {
  try {
    const { status, body } = await getText(lookupUrl(film), fetchFn)
    if (status !== 200) return { status: 'error', retryable: isRetryable(status) }
    const data = JSON.parse(body) as { error?: unknown; query?: { pages?: Page[] } }
    // The API reports failures as 200 + error: don't cache those as "absent".
    if (data.error) return { status: 'error', retryable: true }
    const allocineId = pickId(data.query?.pages ?? [], film)
    return allocineId === null ? { status: 'not-found' } : { status: 'found', allocineId }
  } catch (error) {
    return { status: 'error', retryable: !(error instanceof SyntaxError) }
  }
}

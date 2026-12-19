import { normalizeSlug } from '@/src/core/slug'
import type { FilmRef } from '@/src/core/types'

/*
 * Every Letterboxd selector, each with a fallback (checked 2026-12-19, see
 * docs/data-sources.md). Anything not found means: do nothing.
 */

export type FilmPage = { film: FilmRef; poster: HTMLElement }

function readSlug(doc: Document, pathname: string): string | null {
  const fromPath = /^\/film\/([^/]+)/.exec(pathname)?.[1]
  const canonical = doc.querySelector('meta[property="og:url"]')?.getAttribute('content')
  const fromMeta = /\/film\/([^/]+)/.exec(canonical ?? '')?.[1]
  return normalizeSlug(fromPath ?? fromMeta ?? '')
}

function readTmdbId(doc: Document): number | null {
  const { tmdbType, tmdbId } = doc.body.dataset
  // TMDB numbers TV shows separately: only movie ids match Wikidata's P4947.
  const fromBody = tmdbType === 'movie' ? tmdbId : undefined
  const link = doc.querySelector('a[href*="themoviedb.org/movie/"]')?.getAttribute('href')
  const id = Number(fromBody ?? /\/movie\/(\d+)/.exec(link ?? '')?.[1])
  return Number.isSafeInteger(id) && id > 0 ? id : null
}

/** The positioned box around the large poster (not the small ones of lists). */
function findPoster(doc: Document, slug: string): HTMLElement | null {
  const column = doc.querySelector<HTMLElement>('#js-poster-col section.poster-list')
  if (column) return column
  const large = `[data-item-slug="${slug}"][data-image-width="230"]`
  return doc.querySelector(large)?.parentElement ?? null
}

export function readFilmPage(doc: Document, pathname: string): FilmPage | null {
  const slug = readSlug(doc, pathname)
  if (!slug) return null
  const poster = findPoster(doc, slug)
  return poster ? { film: { slug, tmdbId: readTmdbId(doc) }, poster } : null
}

// The data contract shared by every layer.

export type BoxOfficeFr =
  | {
      status: 'ok'
      firstWeek: number
      cumul: number
      allocineId: number
      allocineUrl: string
      fetchedAt: number
    }
  | { status: 'not-found' } // no mapping, or no France table
  | { status: 'error'; retryable: boolean } // network, parsing, timeout

/** What the content script reads from the page to identify a film. */
export type FilmRef = { slug: string; tmdbId: number | null }

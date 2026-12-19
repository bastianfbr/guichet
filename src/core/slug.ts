const SLUG = /^[a-z0-9-]{1,200}$/

/**
 * Lower-cases a Letterboxd slug and rejects anything else: the value ends up
 * inside a MediaWiki `haswbstatement:` search and a storage key.
 */
export function normalizeSlug(raw: string): string | null {
  const slug = raw.trim().toLowerCase()
  return SLUG.test(slug) ? slug : null
}

// @vitest-environment happy-dom
import { beforeEach, expect, it } from 'vitest'
import { readFilmPage } from './selectors'

// The real markup, reduced to what the selectors read.
const poster = `<div class="react-component" data-item-slug="parasite-2019" data-image-width="230"></div>`

beforeEach(() => {
  document.head.replaceChildren()
  document.body.replaceChildren()
  delete document.body.dataset.tmdbType
  delete document.body.dataset.tmdbId
})

const fill = (html: string) => {
  const parsed = new DOMParser().parseFromString(html, 'text/html')
  document.body.append(...parsed.body.children)
}

it('reads the slug, the TMDB id and the poster box', () => {
  document.body.dataset.tmdbType = 'movie'
  document.body.dataset.tmdbId = '496243'
  fill(`<div id="js-poster-col"><section class="poster-list">${poster}</section></div>`)
  const page = readFilmPage(document, '/film/parasite-2019/')
  expect(page?.film).toEqual({ slug: 'parasite-2019', tmdbId: 496243 })
  expect(page?.poster.tagName).toBe('SECTION')
})

it('falls back to the poster attributes, the TMDB link and og:url', () => {
  document.head.insertAdjacentElement(
    'beforeend',
    Object.assign(document.createElement('meta'), {}),
  )
  document.head.lastElementChild?.setAttribute('property', 'og:url')
  document.head.lastElementChild?.setAttribute(
    'content',
    'https://letterboxd.com/film/parasite-2019/',
  )
  fill(
    `<div class="renamed">${poster}</div><a href="https://www.themoviedb.org/movie/496243/">T</a>`,
  )
  const page = readFilmPage(document, '/unexpected')
  expect(page?.film).toEqual({ slug: 'parasite-2019', tmdbId: 496243 })
  expect(page?.poster.className).toBe('renamed')
})

it('ignores TV ids', () => {
  document.body.dataset.tmdbType = 'tv'
  document.body.dataset.tmdbId = '1'
  fill(`<div id="js-poster-col"><section class="poster-list">${poster}</section></div>`)
  expect(readFilmPage(document, '/film/x/')?.film.tmdbId).toBeNull()
})

it('gives up without a poster', () => {
  fill('<p>reviews</p>')
  expect(readFilmPage(document, '/film/parasite-2019/reviews/')).toBeNull()
})

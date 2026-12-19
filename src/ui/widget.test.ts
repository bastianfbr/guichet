// @vitest-environment happy-dom
import { readFileSync } from 'node:fs'
import { afterEach, beforeEach, expect, it } from 'vitest'
import { mountWidget, type Widget } from './widget'

const URL_ = 'https://www.allocine.fr/film/fichefilm-1/box-office/'
let widget: Widget
let container: HTMLElement

const q = <T extends HTMLElement>(selector: string) => widget.root.querySelector(selector) as T

beforeEach(() => {
  container = document.body.appendChild(document.createElement('div'))
  widget = mountWidget(container, { firstWeek: 412380, cumul: 1204910, allocineUrl: URL_ })
})
afterEach(() => {
  widget.destroy()
  document.body.replaceChildren()
})

it('shows the figures and a safe link', () => {
  expect(q('.badge').textContent).toBe('1\u202f204\u202f910')
  expect(q('.panel').textContent).toContain('412\u202f380')
  expect(q('.panel').textContent).toContain('Source : Allociné (CBO)')
  expect(q('.link').getAttribute('rel')).toBe('noopener noreferrer')
  expect(q('.link').getAttribute('target')).toBe('_blank')
  expect(widget.host.shadowRoot).toBeNull() // closed
})

it('shows the figures at once, with nothing to hover or click', () => {
  expect(q('.panel').hidden).toBe(false)
  expect(widget.root.querySelector('button')).toBeNull()
  expect(container.lastElementChild).toBe(widget.host)
})

// The page hides `:not(:defined)`; happy-dom can't cascade into a shadow root.
it('forces its host to stay visible', () => {
  expect(readFileSync('src/ui/badge.css', 'utf8')).toContain('visibility: visible !important')
})

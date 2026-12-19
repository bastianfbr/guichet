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
  widget = mountWidget(container, {
    firstWeek: 412380,
    weeks: [412380, 58500],
    cumul: 1204910,
    allocineUrl: URL_,
  })
})
afterEach(() => {
  widget.destroy()
  document.body.replaceChildren()
})

it('shows the figures and a safe link in the dialog', () => {
  expect(q('.badge').textContent).toBe('1\u202f204\u202f910')
  expect(q('.panel').textContent).toContain('412\u202f380')
  expect(q('.panel').textContent).toContain('Source : Allociné (CBO)')
  expect(q('.cta').getAttribute('rel')).toBe('noopener noreferrer')
  expect(q('.cta').getAttribute('target')).toBe('_blank')
  expect(q('.cta').getAttribute('href')).toBe(URL_)
  expect(widget.host.shadowRoot).toBeNull() // closed
})

it('shows the figures at once, with nothing to hover or click', () => {
  expect(q('.panel').hidden).toBe(false)
  expect(q<HTMLDialogElement>('.dialog').open).toBe(false)
  expect(container.lastElementChild).toBe(widget.host)
})

// The page hides `:not(:defined)`; happy-dom can't cascade into a shadow root.
it('forces its host to stay visible', () => {
  expect(readFileSync('src/ui/badge.css', 'utf8')).toContain('visibility: visible !important')
})

it('opens the weekly chart and closes it by the cross or the backdrop', () => {
  const dialog = q<HTMLDialogElement>('.dialog')

  q('.link').click()
  expect(dialog.open).toBe(true)
  expect(widget.root.querySelectorAll('.week')).toHaveLength(2)
  expect(q('.week').textContent).toContain('412\u202f380 entrées')

  q('.sheet').click()
  expect(dialog.open).toBe(true)
  q('.close').click()
  expect(dialog.open).toBe(false)

  q('.link').click()
  dialog.click() // a drag that ended on the backdrop
  expect(dialog.open).toBe(true)
  dialog.dispatchEvent(new Event('pointerdown'))
  dialog.click()
  expect(dialog.open).toBe(false)
})

it('keeps its clicks and keys away from the page', () => {
  const heard: string[] = []
  for (const type of ['click', 'keydown']) container.addEventListener(type, () => heard.push(type))

  q('.link').click()
  q('.close').dispatchEvent(
    new KeyboardEvent('keydown', { key: 'f', bubbles: true, composed: true }),
  )
  q('.close').click()

  expect(heard).toEqual([])
})

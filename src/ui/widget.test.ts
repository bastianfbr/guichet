// @vitest-environment happy-dom
import { readFileSync } from 'node:fs'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { mountWidget, type Widget } from './widget'

const URL_ = 'https://www.allocine.fr/film/fichefilm-1/box-office/'
let widget: Widget
let container: HTMLElement

const q = <T extends HTMLElement>(selector: string) => widget.root.querySelector(selector) as T
const open = () => !q('.popover').hidden
const fire = (target: EventTarget, event: Event) => target.dispatchEvent(event)

beforeEach(() => {
  vi.useFakeTimers()
  container = document.body.appendChild(document.createElement('div'))
  widget = mountWidget(container, { firstWeek: 412380, cumul: 1204910, allocineUrl: URL_ })
})
afterEach(() => {
  widget.destroy()
  document.body.replaceChildren()
  vi.useRealTimers()
})

it('shows the figures and a safe link', () => {
  expect(q('.badge').textContent).toBe('1\u202f204\u202f910')
  expect(q('.popover').textContent).toContain('412\u202f380')
  expect(q('.popover').textContent).toContain('Source : Allociné (CBO)')
  expect(q('.link').getAttribute('rel')).toBe('noopener noreferrer')
  expect(q('.link').getAttribute('target')).toBe('_blank')
  expect(widget.host.shadowRoot).toBeNull() // closed
  expect(open()).toBe(false)
})

it('pins on click and closes on a second click', () => {
  q('.badge').click()
  expect(open()).toBe(true)
  expect(q('.badge').getAttribute('aria-expanded')).toBe('true')
  fire(q('.badge'), new Event('pointerleave'))
  vi.runAllTimers()
  expect(open()).toBe(true)
  q('.badge').click()
  expect(open()).toBe(false)
})

it('previews on hover and closes after leaving', () => {
  fire(q('.badge'), new Event('pointerenter'))
  expect(open()).toBe(true)
  fire(q('.badge'), new Event('pointerleave'))
  fire(q('.popover'), new Event('pointerenter'))
  vi.runAllTimers()
  expect(open()).toBe(true)
  fire(q('.popover'), new Event('pointerleave'))
  vi.runAllTimers()
  expect(open()).toBe(false)
})

it('closes on Escape and on an outside click, not on an inside one', () => {
  q('.badge').click()
  fire(document, new KeyboardEvent('keydown', { key: 'Escape' }))
  expect(open()).toBe(false)
  q('.badge').click()
  fire(q('.title'), new Event('pointerdown', { bubbles: true, composed: true }))
  expect(open()).toBe(true)
  fire(document.body, new Event('pointerdown', { bubbles: true }))
  expect(open()).toBe(false)
})

it('lifts the poster only while open', () => {
  q('.badge').click()
  expect(container.style.zIndex).toBe('20')
  q('.badge').click()
  expect(container.style.zIndex).toBe('')
})

// The page hides `:not(:defined)`; happy-dom can't cascade into a shadow root.
it('forces its host to stay visible', () => {
  expect(readFileSync('src/ui/badge.css', 'utf8')).toContain('visibility: visible !important')
})

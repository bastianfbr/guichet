import { formatAdmissions, formatShortAdmissions } from '@/src/core/format'
import { element } from './element'

function bar(doc: Document, entries: number, index: number, max: number): HTMLLIElement {
  const fill = element(doc, 'span', { class: 'bar', 'aria-hidden': 'true' })
  // Set through the CSSOM: a page CSP can refuse a style attribute.
  fill.style.setProperty('--ratio', String(max === 0 ? 0 : entries / max))
  return element(
    doc,
    'li',
    { class: 'week' },
    element(doc, 'span', { class: 'count', 'aria-hidden': 'true' }, formatShortAdmissions(entries)),
    fill,
    element(doc, 'span', { class: 'week-label' }, `S${index + 1}`),
    element(doc, 'span', { class: 'sr-only' }, `\u00a0: ${formatAdmissions(entries)} entrées`),
  )
}

/** One bar per week, scrolling sideways when the run is long. */
export function createChart(doc: Document, weeks: number[]): HTMLElement {
  const max = Math.max(0, ...weeks)
  return element(
    doc,
    'div',
    // Focusable, so that the arrow keys can scroll it.
    { class: 'chart', role: 'group', 'aria-label': 'Entrées par semaine', tabindex: '0' },
    element(doc, 'ol', { class: 'weeks' }, ...weeks.map((n, i) => bar(doc, n, i, max))),
  )
}

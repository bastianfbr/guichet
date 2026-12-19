import { formatAdmissions } from '@/src/core/format'
import { element } from './element'

/** A label on the poster. Hidden from screen readers: the panel says the same. */
export function createBadge(doc: Document, cumul: number): HTMLDivElement {
  return element(
    doc,
    'div',
    { class: 'badge', 'aria-hidden': 'true' },
    element(doc, 'span', { class: 'flag' }),
    formatAdmissions(cumul),
  )
}

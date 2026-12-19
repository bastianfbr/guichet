import { formatAdmissions } from '@/src/core/format'
import { element } from './element'

export function createBadge(doc: Document, cumul: number, popoverId: string): HTMLButtonElement {
  const figure = formatAdmissions(cumul)
  return element(
    doc,
    'button',
    {
      type: 'button',
      class: 'badge',
      'aria-expanded': 'false',
      'aria-controls': popoverId,
      'aria-label': `Box-office France : ${figure} entrées`,
    },
    element(doc, 'span', { class: 'flag', 'aria-hidden': 'true' }),
    figure,
  )
}

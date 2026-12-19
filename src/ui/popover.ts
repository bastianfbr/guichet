import { formatAdmissions } from '@/src/core/format'
import { element } from './element'

export type Figures = { firstWeek: number; cumul: number; allocineUrl: string }

const row = (doc: Document, label: string, count: number) =>
  element(
    doc,
    'div',
    { class: 'row' },
    element(doc, 'dt', {}, label),
    element(doc, 'dd', {}, formatAdmissions(count)),
  )

export function createPopover(doc: Document, figures: Figures, id: string): HTMLDivElement {
  const titleId = `${id}-title`
  const popover = element(
    doc,
    'div',
    { id, class: 'popover', role: 'dialog', 'aria-labelledby': titleId },
    element(doc, 'p', { id: titleId, class: 'title' }, 'Box-office France'),
    element(
      doc,
      'dl',
      { class: 'figures' },
      row(doc, '1re semaine', figures.firstWeek),
      row(doc, 'Cumul', figures.cumul),
    ),
    element(doc, 'p', { class: 'note' }, 'entrées en salles'),
    element(
      doc,
      'a',
      { class: 'link', href: figures.allocineUrl, target: '_blank', rel: 'noopener noreferrer' },
      'Détail par semaine →',
    ),
    element(doc, 'p', { class: 'source' }, 'Source : Allociné (CBO)'),
  )
  popover.hidden = true
  return popover
}

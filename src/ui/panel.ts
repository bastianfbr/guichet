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

const TITLE_ID = 'guichet-title'

export function createPanel(doc: Document, figures: Figures): HTMLElement {
  return element(
    doc,
    'section',
    { class: 'panel', 'aria-labelledby': TITLE_ID },
    element(doc, 'p', { id: TITLE_ID, class: 'title' }, 'Box-office France'),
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
}

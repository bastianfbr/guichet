import { formatAdmissions } from '@/src/core/format'
import { element } from './element'

export type Figures = { firstWeek: number; weeks: number[]; cumul: number; allocineUrl: string }

const row = (doc: Document, label: string, count: number) =>
  element(
    doc,
    'div',
    { class: 'row' },
    element(doc, 'dt', {}, label),
    element(doc, 'dd', {}, formatAdmissions(count)),
  )

const TITLE_ID = 'guichet-title'

export function createPanel(doc: Document, figures: Figures, onDetail: () => void): HTMLElement {
  const detail = element(
    doc,
    'button',
    { type: 'button', class: 'link', 'aria-haspopup': 'dialog' },
    'Détail par semaine\u00a0→',
  )
  detail.addEventListener('click', (event) => {
    event.stopPropagation()
    onDetail()
  })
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
    detail,
    element(doc, 'p', { class: 'source' }, 'Source : Allociné (CBO)'),
  )
}

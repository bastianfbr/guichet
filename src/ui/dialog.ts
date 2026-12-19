import { formatAdmissions } from '@/src/core/format'
import { createChart } from './chart'
import { element } from './element'
import type { Figures } from './panel'

const TITLE_ID = 'guichet-dialog-title'

function cta(doc: Document, href: string): HTMLAnchorElement {
  return element(
    doc,
    'a',
    { class: 'cta', href, target: '_blank', rel: 'noopener noreferrer' },
    'Voir sur Allociné ',
    element(doc, 'span', { 'aria-hidden': 'true' }, '↗'),
  )
}

export function createDialog(doc: Document, figures: Figures): HTMLDialogElement {
  const close = element(
    doc,
    'button',
    { type: 'button', class: 'close', 'aria-label': 'Fermer', title: 'Fermer (Échap)' },
    '×',
  )
  const count = figures.weeks.length
  const sheet = element(
    doc,
    'div',
    { class: 'sheet' },
    element(
      doc,
      'div',
      { class: 'head' },
      element(doc, 'h2', { id: TITLE_ID, class: 'title' }, 'Box-office France'),
      close,
    ),
    element(
      doc,
      'p',
      { class: 'total' },
      element(doc, 'strong', {}, formatAdmissions(figures.cumul)),
      ` entrées cumulées · ${count}\u00a0semaine${count > 1 ? 's' : ''}`,
    ),
    createChart(doc, figures.weeks),
    element(doc, 'p', { class: 'note' }, 'Entrées en salles par semaine · S1 = 1re semaine'),
    element(
      doc,
      'div',
      { class: 'foot' },
      element(doc, 'p', { class: 'source' }, 'Source : Allociné (CBO)'),
      cta(doc, figures.allocineUrl),
    ),
  )
  const dialog = element(doc, 'dialog', { class: 'dialog', 'aria-labelledby': TITLE_ID }, sheet)

  close.addEventListener('click', () => dialog.close())
  // The sheet fills the dialog: an event on the dialog itself is on the backdrop.
  // A drag that only ends there (selecting a figure) must not close it.
  let pressedBackdrop = false
  dialog.addEventListener('pointerdown', (event) => {
    pressedBackdrop = event.target === dialog
  })
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog && pressedBackdrop) dialog.close()
    // Ours only: the page must not read it as a click on the poster.
    event.stopPropagation()
  })
  // Same for keys and the page's shortcuts. Escape still closes a modal dialog.
  for (const type of ['keydown', 'keypress', 'keyup'] as const) {
    dialog.addEventListener(type, (event) => event.stopPropagation())
  }
  return dialog
}

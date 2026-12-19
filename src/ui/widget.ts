import { createBadge } from './badge'
import badgeCss from './badge.css?inline'
import { createDialog } from './dialog'
import dialogCss from './dialog.css?inline'
import { element } from './element'
import { createPanel, type Figures } from './panel'
import panelCss from './panel.css?inline'
import tokens from './tokens.css?inline'

export type Widget = { host: HTMLElement; root: ShadowRoot; destroy: () => void }

/**
 * Puts the badge over a positioned poster container and the figures at its end,
 * inside a closed shadow root so that neither side's styles reach the other
 * (D-003).
 */
export function mountWidget(container: HTMLElement, figures: Figures): Widget {
  const doc = container.ownerDocument
  const host = doc.createElement('guichet-box-office')
  const root = host.attachShadow({ mode: 'closed' })
  const style = element(doc, 'style', {}, tokens, badgeCss, panelCss, dialogCss)
  const overlay = element(doc, 'div', { class: 'overlay' }, createBadge(doc, figures.cumul))
  const dialog = createDialog(doc, figures)
  const panel = createPanel(doc, figures, () => dialog.showModal())
  root.append(style, overlay, panel, dialog)
  container.append(host)

  return { host, root, destroy: () => host.remove() }
}

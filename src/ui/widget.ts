import { createBadge } from './badge'
import badgeCss from './badge.css?inline'
import { attachDisclosure } from './disclosure'
import { element } from './element'
import { createPopover, type Figures } from './popover'
import popoverCss from './popover.css?inline'
import tokens from './tokens.css?inline'

const POPOVER_ID = 'guichet-popover'

export type Widget = { host: HTMLElement; root: ShadowRoot; destroy: () => void }

/**
 * Puts the badge over a positioned poster container, inside a closed shadow
 * root so that neither side's styles reach the other (D-003).
 */
export function mountWidget(container: HTMLElement, figures: Figures): Widget {
  const doc = container.ownerDocument
  const host = doc.createElement('guichet-box-office')
  const root = host.attachShadow({ mode: 'closed' })
  const badge = createBadge(doc, figures.cumul, POPOVER_ID)
  const popover = createPopover(doc, figures, POPOVER_ID)
  const style = element(doc, 'style', {}, tokens, badgeCss, popoverCss)
  root.append(style, badge, popover)

  const { zIndex } = container.style
  const detach = attachDisclosure({
    host,
    root,
    badge,
    popover,
    // The page gives the poster its own stacking level: lift it while open.
    onToggle: (open) => (container.style.zIndex = open ? '20' : zIndex),
  })
  container.append(host)

  return {
    host,
    root,
    destroy: () => {
      detach()
      host.remove()
    },
  }
}

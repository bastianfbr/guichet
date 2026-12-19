// When the popover opens and closes: hover and keyboard focus preview it, a
// click pins it, Escape and an outside click close it.

const LEAVE_DELAY = 250

type Parts = {
  host: HTMLElement
  root: ShadowRoot
  badge: HTMLButtonElement
  popover: HTMLElement
  onToggle: (open: boolean) => void
}

function createState({ badge, popover, onToggle }: Parts) {
  let pinned = false
  let timer: ReturnType<typeof setTimeout> | undefined
  const set = (open: boolean) => {
    clearTimeout(timer)
    if (popover.hidden !== open) return
    popover.hidden = !open
    badge.setAttribute('aria-expanded', String(open))
    onToggle(open)
  }
  return {
    open: () => set(true),
    close: () => {
      pinned = false
      set(false)
    },
    toggle: () => {
      pinned = !pinned
      set(pinned)
    },
    leave: () => {
      clearTimeout(timer)
      if (!pinned) timer = setTimeout(() => set(false), LEAVE_DELAY)
    },
  }
}

export function attachDisclosure(parts: Parts): () => void {
  const { host, root, badge, popover } = parts
  const doc = host.ownerDocument
  const state = createState(parts)
  let restoringFocus = false

  badge.addEventListener('click', state.toggle)
  for (const zone of [badge, popover]) {
    zone.addEventListener('pointerenter', state.open)
    zone.addEventListener('pointerleave', state.leave)
  }
  badge.addEventListener('focus', () => {
    if (!restoringFocus && badge.matches(':focus-visible')) state.open()
  })
  root.addEventListener('focusout', (event) => {
    const next = (event as FocusEvent).relatedTarget as Node | null
    if (next && !root.contains(next)) state.close()
  })

  const onKey = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || popover.hidden) return
    const hadFocus = root.activeElement !== null
    state.close()
    restoringFocus = true
    if (hadFocus) badge.focus()
    restoringFocus = false
  }
  const onPointer = (event: Event) => {
    if (!event.composedPath().includes(host)) state.close()
  }
  doc.addEventListener('keydown', onKey)
  doc.addEventListener('pointerdown', onPointer)

  return () => {
    state.close()
    doc.removeEventListener('keydown', onKey)
    doc.removeEventListener('pointerdown', onPointer)
  }
}

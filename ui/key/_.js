import { $on, $rtl } from '../dom/_.js'

// Check whether target element accepts direct text or form input
export const isEditable = (el) => {
    const tag = el.tagName
    return (
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      tag === 'SELECT' ||
      Boolean(el.isContentEditable)
    )
  },
  // Bind Enter/Space keyboard activation onto non-native button elements
  onKeyTap = (el, fn) =>
    $on(el, 'keydown', (e) => {
      if (e.isComposing || e.defaultPrevented) return
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        fn(e)
      }
    })

// Only consume arrow keys handled by the current widget.
const step = (event, back, forward) => {
  if (event.isComposing || event.defaultPrevented) return 0
  const { key } = event
  if (key !== back && key !== forward) return 0
  event.preventDefault()
  return key === forward ? 1 : -1
}

export const verticalStep = (event) => step(event, 'ArrowUp', 'ArrowDown'),
  horizontalStep = (event, root) => {
    const delta = step(event, 'ArrowLeft', 'ArrowRight')
    if (!delta) return 0
    const rtl = root ? $rtl(root) : document.dir === 'rtl'
    return rtl ? -delta : delta
  },
  cycleIndex = (index, delta, size) => {
    if (!size) return -1
    if (index < 0) return delta > 0 ? 0 : size - 1
    return (index + delta + size) % size
  }

import { $get, $on } from '../dom/_.js'

const headLevel = (el) => {
  const n = Number(el.tagName.slice(1))
  return n >= 1 && n <= 6 ? n : 2
}

// Scan heading anchors inside container into [[id, text, level, el], ...]
export const spyScan = (container, sel = 'h2[id], h3[id]') => {
  const out_li = []
  for (const el of container.querySelectorAll(sel)) {
    const id = $get(el, 'id'),
      text = el.textContent.trim()
    if (id && text) out_li.push([id, text, headLevel(el), el])
  }
  return out_li
}

// Missing headings keep their slots so the index still matches the original link.
export default (
  target_li,
  onActive,
  scroll_view = globalThis.window,
  offset = 110
) => {
  // Preserve source indices for missing targets without copying dense lists.
  let slots
  if (target_li.findIndex((el) => !el) >= 0) {
    slots = []
    target_li.forEach((el, i) => {
      if (el) slots.push(i)
    })
  }
  const size = slots?.length ?? target_li.length
  if (!size) return () => {}

  let last_idx = -1
  const sync = () => {
    const top =
        scroll_view === globalThis.window
          ? 0
          : scroll_view.getBoundingClientRect().top,
      limit = top + offset
    // Find the last heading at or above the reading line using live positions.
    let lo = 0,
      hi = size
    while (lo + 1 < hi) {
      const mid = (lo + hi) >>> 1
      if (
        target_li[slots ? slots[mid] : mid].getBoundingClientRect().top <= limit
      )
        lo = mid
      else hi = mid
    }
    const idx = slots ? slots[lo] : lo
    if (idx === last_idx) return
    last_idx = idx
    onActive(idx, target_li[idx])
  }

  sync()
  return $on(scroll_view, 'scroll', sync)
}

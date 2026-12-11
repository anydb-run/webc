import { $get, $on } from '../dom/_.js'

const headLevel = (el) => {
    const n = Number(String(el?.tagName || '').replace(/\D/g, ''))
    return n >= 1 && n <= 6 ? n : 2
  },
  baseTop = (sv) =>
    typeof sv?.getBoundingClientRect === 'function'
      ? sv.getBoundingClientRect().top
      : 0,
  elRelTop = (el, sv) =>
    typeof el?.getBoundingClientRect === 'function'
      ? el.getBoundingClientRect().top - baseTop(sv)
      : (el?.offsetTop ?? 0) - (sv?.scrollTop ?? sv?.scrollY ?? 0)

// Scan heading anchors inside container into [[id, text, level, el], ...]
export const spyScan = (container, { sel = 'h2[id], h3[id]' } = {}) => {
  if (!container?.querySelectorAll) return []
  const out_li = []
  for (const el of container.querySelectorAll(sel)) {
    const id = $get(el, 'id'),
      text = (el.textContent || '').trim()
    if (id && text) out_li.push([id, text, headLevel(el), el])
  }
  return out_li
}

// Track active target index on scroll and invoke onActive(idx, el), returning unmount
export default (
  target_li = [],
  onActive,
  { scroll_view = globalThis.window, offset = 110 } = {}
) => {
  if (!scroll_view || typeof onActive !== 'function') return () => {}
  const doc = globalThis.document,
    item_li = target_li
      .map((raw) =>
        typeof raw === 'string' ? doc?.getElementById?.(raw) || null : raw
      )
      .filter(Boolean)
  if (item_li.length === 0) return () => {}

  let last_idx = -1
  const sync = () => {
    const hit = item_li.findLastIndex(
        (el) => elRelTop(el, scroll_view) <= offset
      ),
      cur_idx = hit >= 0 ? hit : 0
    if (cur_idx !== last_idx) {
      last_idx = cur_idx
      onActive(cur_idx, item_li[cur_idx])
    }
  }

  sync()
  return $on(scroll_view, 'scroll', sync)
}

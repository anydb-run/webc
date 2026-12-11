import { $on } from '../dom/_.js'

const topOf = (sv, e) => {
  if (typeof e?.detail?.scrollTop === 'number') return e.detail.scrollTop
  return sv.scrollTop ?? sv.scrollY ?? sv.pageYOffset ?? 0
}

// Toggle visibility and float callback on scroll down (hide) and scroll up (show) with anti-jitter delta
export default (scroll_view, onChange, { offset = 48, delta = 6 } = {}) => {
  if (!scroll_view || typeof onChange !== 'function') return () => {}
  let last_top = scroll_view.scrollTop ?? scroll_view.scrollY ?? 0,
    hidden = false,
    floated = last_top > offset
  if (floated) onChange(hidden, floated)
  return $on(scroll_view, 'scroll', (e) => {
    const top = topOf(scroll_view, e),
      diff = top - last_top,
      next_floated = top > offset
    let next_hidden = hidden
    if (!next_floated) {
      next_hidden = false
      last_top = top
    } else if (diff >= delta && !hidden) {
      next_hidden = true
      last_top = top
    } else if (diff <= -delta && hidden) {
      next_hidden = false
      last_top = top
    } else if ((diff > 0 && hidden) || (diff < 0 && !hidden)) {
      last_top = top
    }
    if (next_hidden !== hidden || next_floated !== floated) {
      hidden = next_hidden
      floated = next_floated
      onChange(hidden, floated)
    }
  })
}

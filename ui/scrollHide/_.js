import { $on } from '@webc.site/web'

const topOf = (sv, e) => {
  if (typeof e?.detail?.scrollTop === 'number') return e.detail.scrollTop
  return sv.scrollTop ?? sv.scrollY ?? sv.pageYOffset ?? 0
}

// Toggle visibility callback on scroll down (hide) and scroll up (show) with anti-jitter delta
export default (scroll_view, onChange, offset = 48, delta = 6) => {
  if (!scroll_view || typeof onChange !== 'function') return () => {}
  let last_top = scroll_view.scrollTop ?? scroll_view.scrollY ?? 0,
    hidden = false
  return $on(scroll_view, 'scroll', (e) => {
    const top = topOf(scroll_view, e),
      diff = top - last_top
    if (top <= offset) {
      if (hidden) {
        hidden = false
        onChange(false)
      }
      last_top = top
      return
    }
    if (diff >= delta && !hidden) {
      hidden = true
      onChange(true)
      last_top = top
    } else if (diff <= -delta && hidden) {
      hidden = false
      onChange(false)
      last_top = top
    } else if ((diff > 0 && hidden) || (diff < 0 && !hidden)) {
      last_top = top
    }
  })
}

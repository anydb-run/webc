import { $on } from '@webc.site/web'

// Toggle visibility callback on scroll down (hide) and scroll up (show) with anti-jitter delta
export default (scroll_view, onChange, offset = 48, delta = 6) => {
  if (!scroll_view || typeof onChange !== 'function') return () => {}
  let last_top = scroll_view.scrollTop || 0,
    hidden = false
  return $on(scroll_view, 'scroll', (e) => {
    const top =
        typeof e?.detail?.scrollTop === 'number'
          ? e.detail.scrollTop
          : scroll_view.scrollTop || 0,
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

import { $add, $attr, $on, $rm, $style } from './papi.js'

const MIN_THUMB = 16,
  PAD = 3,
  HIDE_MS = 1000,
  { max, min, round } = Math

// Bind custom virtual overlay scrollbar onto Lynx scroll-view nodes
export const scrollBind = (root, view, _inner, bar, si, is_h = false) => {
  const size_key = is_h ? 'width' : 'height',
    pos_key = is_h ? 'left' : 'top',
    scroll_pos_key = is_h ? 'scrollLeft' : 'scrollTop',
    scroll_size_key = is_h ? 'scrollWidth' : 'scrollHeight',
    client_size_key = is_h ? 'clientWidth' : 'clientHeight'

  $attr(view, 'scroll-orientation', is_h ? 'horizontal' : 'vertical')
  $attr(view, 'scroll-bar-enable', false)

  let scroll_size = 0,
    view_size = 0,
    offset = 0,
    mounted = false,
    timer = 0

  const clearTimer = () => {
      if (!timer) return
      clearTimeout(timer)
      timer = 0
    },
    renderThumb = (show) => {
      const ds = scroll_size - view_size
      if (ds <= 0 || view_size <= 0) {
        if (mounted) {
          $rm(root, bar)
          mounted = false
        }
        return
      }
      if (!mounted) {
        $add(root, bar)
        mounted = true
      }
      const thumb = max(
          MIN_THUMB,
          round((view_size * view_size) / scroll_size)
        ),
        db = max(1, view_size - thumb - PAD * 2),
        st = max(0, min(offset, ds)),
        top_px = PAD + round((db * st) / ds)
      $style(si, {
        [size_key]: thumb + 'px',
        [pos_key]: top_px + 'px'
      })
      $style(bar, { opacity: show ? 1 : 0 })
      if (show) {
        clearTimer()
        timer = setTimeout(() => {
          $style(bar, { opacity: 0 })
        }, HIDE_MS)
      }
    },
    un_scroll = $on(view, 'scroll', (e) => {
      const detail = e?.detail ?? e ?? {}
      if (typeof detail[scroll_size_key] === 'number') {
        scroll_size = detail[scroll_size_key]
      }
      if (typeof detail[client_size_key] === 'number') {
        view_size = detail[client_size_key]
      }
      if (typeof detail[scroll_pos_key] === 'number') {
        offset = detail[scroll_pos_key]
      }
      renderThumb(true)
    }),
    un_size = $on(view, 'contentsizechanged', (e) => {
      const detail = e?.detail ?? e ?? {}
      if (typeof detail[scroll_size_key] === 'number') {
        scroll_size = detail[scroll_size_key]
      }
      if (typeof detail[client_size_key] === 'number') {
        view_size = detail[client_size_key]
      }
      renderThumb(false)
    }),
    sync = (metrics) => {
      if (metrics) {
        if (typeof metrics.scroll_size === 'number')
          scroll_size = metrics.scroll_size
        if (typeof metrics.view_size === 'number') view_size = metrics.view_size
        if (typeof metrics.offset === 'number') offset = metrics.offset
      }
      renderThumb(false)
    },
    unmount = () => {
      clearTimer()
      un_scroll()
      un_size()
      if (mounted) {
        $rm(root, bar)
        mounted = false
      }
    }

  $style(bar, { opacity: 0 })
  return [sync, unmount]
}

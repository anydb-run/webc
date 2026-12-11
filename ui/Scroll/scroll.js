import { $add, $on, $rm, $toggle, $un } from '../dom/_.js'

const MIN_THUMB = 16,
  PAD = 3,
  HIDE_MS = 1000,
  RESIZE_MS = 200,
  DRAG_CLS = 'Drag',
  BODY_DRAG = 'ScrollDrag',
  { max, min, round } = Math

// Bind custom virtual overlay scrollbar onto Web scroll nodes
export const scrollBind = (root, view, inner, bar, si, is_h = false) => {
  const can_hide =
    typeof globalThis.CSS?.supports === 'function'
      ? globalThis.CSS.supports('scrollbar-width', 'none')
      : true
  if (!can_hide) return [() => {}, () => {}]

  const size = is_h ? 'Width' : 'Height',
    pos = is_h ? 'Left' : 'Top',
    axis = is_h ? 'X' : 'Y',
    style_size = size.toLowerCase(),
    style_pos = pos.toLowerCase(),
    client_size = 'client' + size,
    scroll_size = 'scroll' + size,
    scroll_pos = 'scroll' + pos,
    client_pos = 'client' + axis

  let timer_bar,
    timer_resize,
    un_cur_drag = null,
    pre_st = -1

  const geo = (sih = si[client_size]) => {
      const ch = view[client_size] || 0,
        sh = max(inner[scroll_size] || 0, view[scroll_size] || 0),
        thumb = sih || max(MIN_THUMB, round((ch * ch) / max(1, sh)))
      return { ds: sh - ch, db: max(1, ch - thumb - PAD * 2), thumb, ch, sh }
    },
    sync = (forced_h) => {
      const { ds, db, ch, sh } = geo(forced_h)
      if (ds <= 0) {
        if (bar.parentNode === root) $rm(root, bar)
        pre_st = -1
        return
      }
      if (bar.parentNode !== root) $add(root, bar)
      const h = forced_h ?? max(MIN_THUMB, round((ch * ch) / sh))
      si.style[style_size] = h + 'px'
      const st = max(0, min(view[scroll_pos] || 0, ds))
      if (pre_st !== -1 && pre_st !== st) {
        bar.style.opacity = '1'
        clearTimeout(timer_bar)
        timer_bar = setTimeout(() => {
          bar.style.opacity = '0'
        }, HIDE_MS)
      }
      pre_st = st
      si.style[style_pos] = PAD + round((db * st) / ds) + 'px'
    },
    dragBind = (e) => {
      if (un_cur_drag) return
      const bd = globalThis.document.body
      bd.setPointerCapture?.(e.pointerId)
      $toggle(bd, BODY_DRAG, true)
      $toggle(bar, DRAG_CLS, true)
      let pre = e[client_pos]
      const onMove = (evt) => {
          const { ds, db } = geo()
          view[scroll_pos] += round((ds * (evt[client_pos] - pre)) / db)
          pre = evt[client_pos]
          sync()
        },
        detach = $un(
          [
            $on(bd, 'pointermove', onMove),
            $on(bd, 'pointerup', () => un_cur_drag?.()),
            $on(bd, 'lostpointercapture', () => un_cur_drag?.())
          ],
          () => {
            un_cur_drag = null
            $toggle(bd, BODY_DRAG, false)
            $toggle(bar, DRAG_CLS, false)
          }
        )
      un_cur_drag = detach
    },
    onTrack = (e) => {
      const rect = bar.getBoundingClientRect(),
        { ds, db, thumb } = geo(),
        ratio = max(
          min((e[client_pos] - rect[style_pos] - PAD - thumb / 2) / db, 1),
          0
        )
      view[scroll_pos] = round(ds * ratio)
      sync()
      dragBind(e)
    },
    onThumb = (e) => {
      e.stopPropagation?.()
      dragBind(e)
    },
    ob = globalThis.ResizeObserver
      ? new globalThis.ResizeObserver(() => {
          clearTimeout(timer_resize)
          timer_resize = setTimeout(() => sync(), RESIZE_MS)
        })
      : null

  ob?.observe(view)
  ob?.observe(inner)
  bar.style.opacity = '0'
  queueMicrotask(() => sync())

  return [
    () => sync(),
    $un(
      [
        () => clearTimeout(timer_bar),
        () => clearTimeout(timer_resize),
        $on(bar, 'pointerdown', onTrack),
        $on(si, 'pointerdown', onThumb),
        $on(view, 'scroll', () => sync()),
        () => un_cur_drag?.(),
        () => ob?.disconnect()
      ],
      () => $rm(root, bar)
    )
  ]
}

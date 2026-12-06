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
    drag_ac = null,
    pre_st = -1

  const ac = new AbortController(),
    removeBar = () => {
      if (typeof bar.remove === 'function') bar.remove()
      else if (bar.parentNode === root) root.removeChild(bar)
    },
    geo = (sih = si[client_size]) => {
      const ch = view[client_size] || 0,
        sh = max(inner[scroll_size] || 0, view[scroll_size] || 0),
        thumb = sih || max(MIN_THUMB, round((ch * ch) / max(1, sh)))
      return [sh - ch, max(1, ch - thumb - PAD * 2), thumb, ch, sh]
    },
    update = (forced_h) => {
      const [ds, db, , ch, sh] = geo(forced_h)
      if (ds <= 0) {
        removeBar()
        pre_st = -1
        return
      }
      if (bar.parentNode !== root) root.appendChild(bar)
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
    onDown = (e) => {
      if (drag_ac) return
      const bd = globalThis.document.body,
        cur_drag = new AbortController()
      drag_ac = cur_drag
      bd.setPointerCapture?.(e.pointerId)
      bd.classList?.add(BODY_DRAG)
      bar.classList?.add(DRAG_CLS)
      let pre = e[client_pos]
      const onMove = (evt) => {
          const [ds, db] = geo()
          view[scroll_pos] += round((ds * (evt[client_pos] - pre)) / db)
          pre = evt[client_pos]
          update()
        },
        detach = () => {
          if (drag_ac !== cur_drag) return
          drag_ac = null
          bd.classList?.remove(BODY_DRAG)
          bar.classList?.remove(DRAG_CLS)
          cur_drag.abort()
        }
      bd.addEventListener('pointermove', onMove, { signal: cur_drag.signal })
      bd.addEventListener('pointerup', detach, { signal: cur_drag.signal })
      bd.addEventListener('lostpointercapture', detach, {
        signal: cur_drag.signal
      })
    },
    onTrack = (e) => {
      const rect = bar.getBoundingClientRect(),
        [ds, db, sih] = geo(),
        ratio = max(
          min((e[client_pos] - rect[style_pos] - PAD - sih / 2) / db, 1),
          0
        )
      view[scroll_pos] = round(ds * ratio)
      update()
      onDown(e)
    },
    onThumb = (e) => {
      e.stopPropagation?.()
      onDown(e)
    },
    onScroll = () => update(),
    sync = () => update()

  bar.addEventListener('pointerdown', onTrack, { signal: ac.signal })
  si.addEventListener('pointerdown', onThumb, { signal: ac.signal })
  view.addEventListener('scroll', onScroll, {
    passive: true,
    signal: ac.signal
  })

  const ob = globalThis.ResizeObserver
    ? new globalThis.ResizeObserver(() => {
        clearTimeout(timer_resize)
        timer_resize = setTimeout(sync, RESIZE_MS)
      })
    : null
  ob?.observe(view)
  ob?.observe(inner)

  bar.style.opacity = '0'
  queueMicrotask(sync)

  const unmount = () => {
    clearTimeout(timer_bar)
    clearTimeout(timer_resize)
    ac.abort()
    if (drag_ac) {
      const bd = globalThis.document.body
      bd.classList?.remove(BODY_DRAG)
      bar.classList?.remove(DRAG_CLS)
      drag_ac.abort()
      drag_ac = null
    }
    ob?.disconnect()
    removeBar()
  }

  return [sync, unmount]
}

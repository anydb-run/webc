import './_.styl'
import { $one, $toggle } from '../dom/_.js'
import { FILL, LAYER, paramsMake } from '../wgpu/draft/letter.js'
import focus from './js/focus.js'
import render from './js/render.js'
import traceMake from './js/trace.js'
import { READY } from '../wgpu/loop.js'
import Text3d from '../Text3d/_.js'

// The mark owns the device, replay, visibility and the single frame clock.
export default (track, source, theme) => async (device, mark, pose) => {
  const root = mark.parentElement,
    host = $one(root, 'Word3d'),
    brief = $one(root, 'Brief'),
    params = paramsMake(),
    text_job = brief ? Text3d(device, brief, params).catch(() => []) : null
  let rendered
  try {
    rendered = await render(
      device,
      host.firstElementChild,
      params,
      source,
      theme
    )
  } catch (err) {
    ;(await text_job)?.[1]?.()
    throw err
  }
  const [resize, draw, stop, drop, contours, box] = rendered,
    [write, dispose, restore, link] = text_job ? await text_job : []
  let shown = false,
    trace,
    off,
    reset
  const connect = (wake, aim) => {
      const [step, un, clear] = focus(host, params, wake, aim, brief)
      link?.(wake)
      off = un
      reset = clear
      return step
    },
    hide = () => {
      drop()
      reset?.()
      if (shown) shown = $toggle(host, READY, false)
      restore?.()
      trace?.()
      trace = undefined
    },
    sync = (force, rect) => {
      if ((force || !shown) && !resize(rect ?? mark.getBoundingClientRect()))
        return hide()
      const phase = track(params, pose)
      draw(force || !shown)
      if (!shown) shown = $toggle(host, READY, true)
      if (params[FILL] < 1 || params[LAYER]) {
        trace ??= traceMake(host, contours, box, theme)
        trace(params)
      } else if (trace) {
        trace()
        trace = undefined
      }
      write?.(phase, force)
    },
    release = () => {
      trace?.()
      trace = undefined
      if (shown) shown = $toggle(host, READY, false)
      dispose?.()
      off?.()
      stop()
    }
  return [sync, release, hide, connect, drop]
}

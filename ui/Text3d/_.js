import './_.styl'
import { $new, $on, $toggle, $un } from '../dom/_.js'
import { watchLayout } from '../dom/resize.js'
import { READY } from '../wgpu/loop.js'
import render from './js/render.js'

const CLASS = 'Text3d'

// Reuse the one translated text node. The canvas owns it only after submission.
export default async (device, el, pose) => {
  const canvas = $new('canvas'),
    [resize, draw, stop, texDrop] = await render(device, el, canvas, pose),
    plain = globalThis.matchMedia?.('print, (forced-colors: active)')
  let active = true,
    dirty = true,
    visible = false,
    attached = false,
    scale,
    wake
  const invalidate = () => {
      dirty = true
      if (visible) wake?.()
    },
    observer = new MutationObserver(invalidate),
    restore = () => {
      if (!attached) return
      if (canvas.parentNode === el) canvas.replaceWith(...canvas.childNodes)
      el.removeAttribute('data-3d')
      $toggle(el, READY, false)
      attached = $toggle(el, CLASS, false)
      observer.takeRecords()
    },
    hide = () => {
      visible = false
      dirty = true
      restore()
      texDrop()
    },
    un_li = [
      stop,
      watchLayout(invalidate, el),
      () => observer.disconnect(),
      hide
    ]
  if (plain)
    un_li.push(
      $on(plain, 'change', () => {
        if (plain.matches) restore()
        invalidate()
      })
    )
  const release = $un(un_li, () => {
      active = false
    }),
    sync = (phase, force) => {
      if (!active) return
      visible = true
      if (plain?.matches) return
      try {
        if (dirty || scale !== devicePixelRatio) {
          restore()
          scale = devicePixelRatio
          if (!resize()) return
          dirty = false
          draw(true, phase)
          canvas.replaceChildren(el.firstChild)
          el.replaceChildren(canvas)
          el.setAttribute('data-3d', 'gpu')
          $toggle(el, READY, true)
          attached = $toggle(el, CLASS, true)
          observer.takeRecords()
        } else if (attached) draw(force, phase)
      } catch {
        release()
      }
    }
  observer.observe(el, {
    childList: true,
    characterData: true,
    subtree: true,
    attributeFilter: ['style', 'lang', 'dir']
  })
  observer.observe(document.documentElement, {
    attributeFilter: ['lang', 'dir']
  })
  return [
    sync,
    release,
    hide,
    (fn) => {
      wake = fn
    }
  ]
}

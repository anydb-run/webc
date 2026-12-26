import { $lang, $un } from '../dom/_.js'
import { watchLayout } from '../dom/resize.js'
import fit from './fit.js'

const EPS = 0.25

let shared_ctx
const ctxGet = () =>
    (shared_ctx ??= document.createElement('canvas').getContext('2d')),
  spacingOf = (val) => {
    const n = parseFloat(val)
    return Number.isFinite(n) ? n : 0
  }

// Automatically compute an optimal font size via offscreen Canvas DP to fill el cleanly.
export default (el, min_size = 16, max_size = 26, prop = '', max_lines = 4) => {
  let active = true,
    last_size = 0,
    last_key = ''
  const apply = (size) => {
      if (Math.abs(size - last_size) < EPS) return
      last_size = size
      if (prop) el.style.setProperty(prop, size + 'px')
      else el.style.fontSize = size + 'px'
    },
    sync = () => {
      if (!active) return
      const width = el.clientWidth,
        text = (el.textContent || '').trim()
      if (!width || !text) return
      const style = getComputedStyle(el),
        font_head = style.fontStyle + ' ' + style.fontWeight + ' ',
        font_tail = ' ' + style.fontFamily,
        tracking = spacingOf(style.letterSpacing),
        lang = $lang(el),
        key =
          (lang || '') +
          '|' +
          text +
          '|' +
          width +
          '|' +
          font_head +
          font_tail +
          '|' +
          tracking
      if (key === last_key) return
      const ctx = ctxGet()
      if (!ctx) return
      last_key = key
      const measure = (str, size) => {
          ctx.font = font_head + size + 'px' + font_tail
          const w = ctx.measureText(str).width
          return tracking ? w + Math.max(0, str.length - 1) * tracking : w
        },
        [size] = fit(text, width, measure, min_size, max_size, max_lines, lang)
      apply(size)
    },
    un_li = []
  sync()
  un_li.push(
    watchLayout(() => {
      last_key = ''
      sync()
    }, el)
  )
  const stop = $un(un_li, () => {
    active = false
    if (prop) el.style.removeProperty(prop)
    else el.style.fontSize = ''
  })
  return [sync, stop]
}

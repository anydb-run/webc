import { EVT_MAP } from './const.js'

const doc = () => globalThis.document,
  create = (tag, cls) => {
    const el = doc().createElement(tag)
    if (cls) el.className = cls
    return el
  }

export const $new = create,
  $div = (cls) => create('div', cls),
  $b = (cls) => create('b', cls),
  $span = (cls) => create('span', cls),
  $a = (cls) => create('a', cls),
  $img = (cls) => create('img', cls),
  $scroll = (cls) => create('div', cls),
  $txt = (el, text) => {
    el.textContent = text == null ? '' : String(text)
  },
  $cls = (el, cls) => {
    el.className = cls || ''
  },
  $attr = (el, key, val) => {
    if (val === undefined || val === null || val === false) {
      el.removeAttribute(key)
      return
    }
    el.setAttribute(key, val === true ? '' : String(val))
  },
  $style = (el, style_obj) => {
    if (typeof style_obj === 'string') {
      el.setAttribute('style', style_obj)
      return
    }
    Object.assign(el.style, style_obj)
  },
  $add = (parent, ...child_li) => {
    parent.append(...child_li)
  },
  $ins = (parent, child, ref) => {
    parent.insertBefore(child, ref ?? null)
  },
  $rm = (parent, child) => {
    parent.removeChild(child)
  },
  $on = (el, evt, fn) => {
    const name = EVT_MAP[evt] ?? evt
    el.addEventListener(name, fn)
    return () => el.removeEventListener(name, fn)
  },
  $root = () => doc().body,
  $esc = (fn) => {
    const bd = doc().body,
      onKey = (e) => {
        if (e.key === 'Escape' || e.keyCode === 27) {
          const tag = e.target?.tagName
          if (tag === 'INPUT' || tag === 'TEXTAREA') {
            e.target.blur()
            return
          }
          fn()
        }
      }
    bd.addEventListener('keyup', onKey)
    return () => bd.removeEventListener('keyup', onKey)
  }

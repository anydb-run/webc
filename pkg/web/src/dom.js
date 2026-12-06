import { EVT_MAP } from './const.js'

const PASSIVE_SET = new Set(['scroll', 'wheel', 'touchstart', 'touchmove']),
  doc = () => globalThis.document,
  create = (tag, cls) => {
    const el = doc().createElement(tag)
    if (cls) el.className = cls
    return el
  }

export const $new = create,
  $div = (cls) => create('div', cls),
  $b = (cls) => create('b', cls),
  $btn = (cls) => {
    const el = create('button', cls)
    el.type = 'button'
    return el
  },
  $span = (cls) => create('span', cls),
  $a = (cls) => create('a', cls),
  $img = (cls) => create('img', cls),
  $scroll = (cls) => create('div', cls),
  $txt = (el, text) => {
    el.textContent = String(text ?? '')
  },
  $cls = (el, cls) => {
    el.className = cls || ''
  },
  $toggle = (el, cls, on) => {
    if (!cls) return false
    return on === undefined
      ? el.classList.toggle(cls)
      : el.classList.toggle(cls, Boolean(on))
  },
  $attr = (el, key, val) => {
    if (val == null || val === false) {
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
    const target = child ?? parent
    if (!target) return
    if (typeof target.remove === 'function') target.remove()
    else parent?.removeChild?.(target)
  },
  $on = (el, evt, fn, opt) => {
    const name = EVT_MAP[evt] ?? evt,
      opts = opt ?? (PASSIVE_SET.has(name) ? { passive: true } : undefined)
    el.addEventListener(name, fn, opts)
    return () => el.removeEventListener(name, fn, opts)
  },
  $root = () => doc().body,
  $esc = (fn) => {
    const bd = doc().body,
      ac = new AbortController(),
      onKey = (e) => {
        if (e.key === 'Escape') {
          const tag = e.target?.tagName
          if (tag === 'INPUT' || tag === 'TEXTAREA') {
            e.target.blur()
            return
          }
          fn()
        }
      }
    bd.addEventListener('keyup', onKey, { signal: ac.signal })
    return () => ac.abort()
  }

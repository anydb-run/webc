import { listenKey } from '../rx/listen.js'

const PASSIVE_SET = /*#__PURE__*/ new Set([
    'scroll',
    'wheel',
    'touchstart',
    'touchmove'
  ]),
  HUB_MAP = /*#__PURE__*/ new WeakMap(),
  SVG_NS = 'http://www.w3.org/2000/svg',
  create = (tag, cls) => {
    const el = document.createElement(tag)
    if (cls) el.className = cls
    return el
  }

// Web-native DOM creation, attribute/class/event helpers, and idempotent cleanup ($un)
export const $new = create,
  $svg = (tag) => document.createElementNS(SVG_NS, tag),
  $div = (cls) => create('div', cls),
  $b = (cls) => create('b', cls),
  $btn = (cls) => {
    const el = create('button', cls)
    el.type = 'button'
    return el
  },
  $iconBtn = (cls, symbol) => {
    const btn = $btn(cls),
      icon = $span('Ico')
    if (symbol) $txt(icon, symbol)
    $add(btn, icon)
    return btn
  },
  $span = (cls) => create('span', cls),
  $a = (cls) => create('a', cls),
  $blank = (link) => {
    $attr(link, 'target', '_blank')
    if (!$get(link, 'rel')) $attr(link, 'rel', 'noopener noreferrer')
  },
  $img = (cls) => create('img', cls),
  $scroll = $div,
  $lang = (el) => el.closest('[lang]')?.lang || undefined,
  $rtl = (el) => getComputedStyle(el).direction === 'rtl',
  $motionReduce = () =>
    globalThis.matchMedia?.('(prefers-reduced-motion: reduce)'),
  // Keep fractional and out-of-bounds coordinates for captured pointers.
  $pointX = (rect, point, width = 1) =>
    ((point.clientX - rect.left) * width) / rect.width,
  $pointY = (rect, point, height = 1) =>
    ((point.clientY - rect.top) * height) / rect.height,
  $point = (el, point, width = 1, height = 1) => {
    const rect = el.getBoundingClientRect()
    return [$pointX(rect, point, width), $pointY(rect, point, height)]
  },
  // Use the same alignment for measured items and virtual row estimates.
  $revealBy = (view, above, below, block) => {
    if (block === 'center') view.scrollTop += (above + below) / 2
    else if (above < 0) view.scrollTop += above
    else if (below > 0) view.scrollTop += below
  },
  $reveal = (view, item, block) => {
    if (!item || view.scrollHeight <= view.clientHeight) return
    const box = view.getBoundingClientRect(),
      rect = item.getBoundingClientRect()
    $revealBy(view, rect.top - box.top, rect.bottom - box.bottom, block)
  },
  $join = (...name_li) => name_li.filter(Boolean).join(' '),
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
  $busy = (el, active) => $attr(el, 'aria-busy', active ? 'true' : null),
  $status = (host, target, cls) => {
    const box = $div(cls)
    $attr(box, 'role', 'status')
    $busy(target ?? box, true)
    $add(host, box)
    return box
  },
  $loadBox = (host, target) => {
    const box = $status(host, target, 'LoadBox')
    $add(box, $span('Load'))
    return box
  },
  // Cover the interval before a lazy dialog has a card to host its loader.
  $loadWait = async (task, signal) => {
    if (signal.aborted) return task
    const box = $loadBox($root()),
      drop = () => $rm(box)
    $toggle(box, 'LoadFloat', true)
    signal.addEventListener('abort', drop, { once: true })
    try {
      return await task
    } finally {
      signal.removeEventListener('abort', drop)
      drop()
    }
  },
  $label = (el, text) => {
    $attr(el, 'aria-label', text)
    $attr(el, 'title', text)
  },
  $style = (el, style_obj) => {
    Object.assign(el.style, style_obj)
  },
  $add = (parent, ...child_li) => {
    parent.append(...child_li)
  },
  $ins = (parent, child, ref = null) => {
    parent.insertBefore(child, ref)
  },
  $rm = (el) => el.remove(),
  $on = (el, evt, fn, opt) => {
    const name = evt === 'tap' ? 'click' : evt,
      opts = opt ?? (PASSIVE_SET.has(name) ? { passive: true } : undefined)
    el.addEventListener(name, fn, opts)
    return () => el.removeEventListener(name, fn, opts)
  },
  $root = () => document.body,
  // Share one native DOM listener per (target, event) across multiple hook subscribers
  $hub = (target, evt, fn) => {
    let evt_map = HUB_MAP.get(target)
    if (!evt_map) {
      evt_map = new Map()
      HUB_MAP.set(target, evt_map)
    }
    const [on] = listenKey(evt_map, evt, (emit) => $on(target, evt, emit))
    return on(fn)
  },
  $esc = (fn) =>
    $hub(document.body, 'keyup', (e) => {
      if (e.key !== 'Escape' || e.isComposing) return
      const tag = e.target.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') {
        e.target.blur()
        return
      }
      fn()
    }),
  $get = (el, key) => el.getAttribute(key) ?? '',
  $has = (el, cls) => el.classList.contains(cls),
  // Snapshot the live collection so callers can mutate the tree during iteration.
  $find = (root, cls) => {
    const match_li = Array.from(root.getElementsByClassName(cls))
    if ($has(root, cls)) match_li.unshift(root)
    return match_li
  },
  $one = (root, cls) =>
    $has(root, cls) ? root : (root.getElementsByClassName(cls)[0] ?? null),
  $clear = (el) => el.replaceChildren(),
  $unClear = (un_li) => {
    while (un_li.length) un_li.pop()()
  },
  // Push optional render cleanup only when one is returned
  $unPush = (un_li, un) => {
    if (un) un_li.push(un)
  },
  $un = (un_li, onDone) => {
    let active = true
    return () => {
      if (!active) return
      active = false
      $unClear(un_li)
      onDone?.()
    }
  },
  // Release resources in reverse order before detaching the component.
  $unRoot = (root, un_li = []) => $un(un_li, $rm.bind(null, root)),
  $trimChildren = (el, count) => {
    const { children } = el
    while (children.length > count) children[children.length - 1].remove()
  },
  $onEsc = (el, close, enabled) =>
    $on(el, 'keyup', (event) => {
      if (
        event.key !== 'Escape' ||
        event.isComposing ||
        (enabled && !enabled())
      )
        return
      event.stopPropagation()
      close()
    })

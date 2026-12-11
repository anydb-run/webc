const EVT_MAP = { tap: 'click' },
  PASSIVE_SET = new Set(['scroll', 'wheel', 'touchstart', 'touchmove']),
  HUB_MAP = new WeakMap(),
  doc = () => globalThis.document,
  create = (tag, cls) => {
    const el = doc().createElement(tag)
    if (cls) el.className = cls
    return el
  },
  // Depth-first walk returning the first node accepted by hit
  walk = (root, hit) => {
    if (!root) return null
    if (hit(root)) return root
    for (const child of root.children || []) {
      const found = walk(child, hit)
      if (found) return found
    }
    return null
  }

// Web-native DOM creation, attribute/class/event helpers, and idempotent cleanup ($un)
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
  $scroll = $div,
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
  $label = (el, text) => {
    $attr(el, 'aria-label', text)
    $attr(el, 'title', text)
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
    if (!el?.addEventListener) return () => {}
    const name = EVT_MAP[evt] ?? evt,
      opts = opt ?? (PASSIVE_SET.has(name) ? { passive: true } : undefined)
    el.addEventListener(name, fn, opts)
    return () => el.removeEventListener?.(name, fn, opts)
  },
  $root = () => doc().body,
  // Share one native DOM listener per (target, event) across multiple hook subscribers
  $hub = (target, evt, fn) => {
    if (!target || typeof fn !== 'function') return () => {}
    let evt_map = HUB_MAP.get(target)
    if (!evt_map) {
      evt_map = new Map()
      HUB_MAP.set(target, evt_map)
    }
    let entry = evt_map.get(evt)
    if (!entry) {
      const fn_set = new Set(),
        un_native = $on(target, evt, (e) => {
          for (const cb of [...fn_set]) cb(e)
        })
      entry = [fn_set, un_native]
      evt_map.set(evt, entry)
    }
    const [fn_set, un_native] = entry
    fn_set.add(fn)
    return () => {
      fn_set.delete(fn)
      if (fn_set.size === 0) {
        un_native()
        evt_map.delete(evt)
        if (evt_map.size === 0) HUB_MAP.delete(target)
      }
    }
  },
  $esc = (fn) =>
    $hub(doc()?.body, 'keyup', (e) => {
      if (e.key !== 'Escape') return
      const tag = e.target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') {
        e.target.blur()
        return
      }
      fn()
    }),
  $get = (el, key) => el?.getAttribute?.(key) ?? el?.attrs?.get?.(key) ?? '',
  $has = (el, cls) =>
    Boolean(
      el?.classList?.contains
        ? el.classList.contains(cls)
        : String(el?.className || '')
            .split(/\s+/)
            .includes(cls)
    ),
  $find = (root, cls) => {
    const out_li = []
    walk(root, (node) => {
      if ($has(node, cls)) out_li.push(node)
    })
    return out_li
  },
  $one = (root, cls) => walk(root, (node) => $has(node, cls)),
  $clear = (el) => {
    if (el?.replaceChildren) el.replaceChildren()
    else while (el?.children?.length) $rm(el, el.children[0])
  },
  $unClear = (un_li) => {
    while (un_li.length) un_li.pop()?.()
  },
  // Push optional render cleanup only when a function is returned
  $unPush = (un_li, un) => {
    if (typeof un === 'function') un_li.push(un)
  },
  $un = (un_li, onDone) => {
    let active = true
    return () => {
      if (!active) return
      active = false
      $unClear(un_li)
      onDone?.()
    }
  }

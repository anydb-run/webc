import { EVT_BIND, EVT_MAP } from './const.js'
import { PAGE, PAGE_ID, flushSchedule } from './page.js'

const TXT_MAP = new WeakMap(),
  CLS_MAP = new WeakMap(),
  EVT_REG_MAP = new WeakMap(),
  TOKEN_MAP = new Map(),
  clsSetInit = (el, cls) => {
    const set = new Set(
      String(cls || '')
        .split(/\s+/)
        .filter(Boolean)
    )
    CLS_MAP.set(el, set)
    return set
  }

let evt_seq = 0

const createEl = (tag, cls) => {
    const pid = PAGE_ID
    let el
    if (
      tag === 'view' ||
      tag === 'div' ||
      tag === 'b' ||
      tag === 'button' ||
      tag === 'span' ||
      tag === 'a'
    ) {
      el = globalThis.__CreateView(pid)
    } else if (tag === 'text') {
      el = globalThis.__CreateText(pid)
    } else if (tag === 'image' || tag === 'img') {
      el = globalThis.__CreateImage(pid)
    } else if (tag === 'scroll-view') {
      el = globalThis.__CreateScrollView(pid)
    } else {
      el = globalThis.__CreateElement(tag, pid, {})
    }
    if (cls) {
      clsSetInit(el, cls)
      globalThis.__SetClasses(el, cls)
    }
    return el
  },
  evtName = (evt) => EVT_MAP[evt] ?? evt

export const $new = createEl,
  $div = (cls) => createEl('view', cls),
  $b = (cls) => createEl('view', cls),
  $btn = (cls) => createEl('view', cls),
  $span = (cls) => createEl('view', cls),
  $a = (cls) => createEl('view', cls),
  $img = (cls) => createEl('image', cls),
  $scroll = (cls) => createEl('scroll-view', cls),
  $txt = (el, text) => {
    const str = String(text ?? '')
    let entry = TXT_MAP.get(el)
    if (!entry) {
      const txt_el = globalThis.__CreateText(PAGE_ID),
        raw_el = globalThis.__CreateRawText(str)
      globalThis.__AppendElement(txt_el, raw_el)
      globalThis.__AppendElement(el, txt_el)
      entry = [txt_el, raw_el]
      TXT_MAP.set(el, entry)
    } else {
      globalThis.__SetAttribute(entry[1], 'text', str)
    }
    flushSchedule()
  },
  $cls = (el, cls) => {
    clsSetInit(el, cls)
    globalThis.__SetClasses(el, cls || '')
    flushSchedule()
  },
  $toggle = (el, cls, on) => {
    if (!cls) return false
    let set = CLS_MAP.get(el)
    if (!set) {
      set = new Set()
      CLS_MAP.set(el, set)
    }
    const next = on === undefined ? !set.has(cls) : Boolean(on)
    if (next === set.has(cls)) return next
    if (next) set.add(cls)
    else set.delete(cls)
    globalThis.__SetClasses(el, [...set].join(' '))
    flushSchedule()
    return next
  },
  $attr = (el, key, val) => {
    globalThis.__SetAttribute(el, key, val)
    flushSchedule()
  },
  $style = (el, style_obj) => {
    globalThis.__SetInlineStyles(el, style_obj)
    flushSchedule()
  },
  $add = (parent, ...child_li) => {
    child_li.forEach((child) => globalThis.__AppendElement(parent, child))
    flushSchedule()
  },
  $ins = (parent, child, ref) => {
    globalThis.__InsertElementBefore(parent, child, ref ?? null)
    flushSchedule()
  },
  $rm = (parent, child) => {
    if (!child) return
    globalThis.__RemoveElement(parent, child)
    flushSchedule()
  },
  $on = (el, evt, fn) => {
    const name = evtName(evt)
    let evt_map = EVT_REG_MAP.get(el)
    if (!evt_map) {
      evt_map = new Map()
      EVT_REG_MAP.set(el, evt_map)
    }
    let rec = evt_map.get(name)
    if (!rec) {
      const token = '_webc_e_' + ++evt_seq,
        fn_set = new Set()
      rec = { token, fn_set }
      evt_map.set(name, rec)
      TOKEN_MAP.set(token, fn_set)
      globalThis.__AddEvent(el, EVT_BIND, name, token)
    }
    rec.fn_set.add(fn)
    return () => {
      rec.fn_set.delete(fn)
      if (rec.fn_set.size === 0) {
        evt_map.delete(name)
        TOKEN_MAP.delete(rec.token)
        globalThis.__AddEvent(el, EVT_BIND, name, undefined)
      }
    }
  },
  // Dispatch an incoming Lynx event token to all registered JS callbacks
  eventDispatch = (token, evt_data) => {
    const fn_set = TOKEN_MAP.get(token)
    if (!fn_set) return
    fn_set.forEach((fn) => fn(evt_data))
  },
  $root = () => PAGE,
  $esc = () => () => {}

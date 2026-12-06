import './_.styl'
import { $add, $b, $cls, $div, $on, $rm, $txt } from '@webc.site/web'

const C_TAB = 'Tab',
  C_NAV = 'Nav',
  C_BTN = 'TabBtn',
  C_PANELS = 'Panels',
  C_FIRST = 'First',
  C_PANEL = 'Panel',
  C_ACTIVE = 'A',
  storeRead = (key) => {
    if (!key || !globalThis.localStorage) return ''
    return globalThis.localStorage.getItem(key) || ''
  },
  storeWrite = (key, val) => {
    if (!key || !globalThis.localStorage) return
    globalThis.localStorage.setItem(key, val)
  }

// Mount cross-platform concave-corner tab switcher and return [setVal, unmount]
export default (dom, item_li, active_val = '', onChange, store_key = '') => {
  const root = $div(C_TAB),
    nav = $div(C_NAV),
    has_panels = item_li.some((item) => typeof item[2] === 'function'),
    panels = has_panels ? $div(C_PANELS) : null,
    row_li = [],
    un_li = []

  $add(root, nav)
  if (panels) $add(root, panels)
  $add(dom, root)

  const val_set = new Set(item_li.map((item) => item[0])),
    saved = storeRead(store_key)
  let current = val_set.has(saved)
    ? saved
    : val_set.has(active_val)
      ? active_val
      : (item_li[0]?.[0] ?? '')

  const applyClasses = () => {
      let is_first = false
      row_li.forEach(([val, btn, panel], idx) => {
        const on = val === current
        if (on && idx === 0) is_first = true
        $cls(btn, on ? C_BTN + ' ' + C_ACTIVE : C_BTN)
        if (panel) $cls(panel, on ? C_PANEL + ' ' + C_ACTIVE : C_PANEL)
      })
      if (panels) {
        $cls(panels, is_first ? C_PANELS + ' ' + C_FIRST : C_PANELS)
      }
    },
    setVal = (next_val, notify = true) => {
      if (!val_set.has(next_val)) return
      const changed = next_val !== current
      current = next_val
      storeWrite(store_key, next_val)
      applyClasses()
      if (notify && changed) onChange?.(next_val)
    }

  item_li.forEach(([val, label, renderPanel]) => {
    const btn = $b(C_BTN)
    if (typeof label === 'function') {
      const un_lbl = label(btn)
      if (typeof un_lbl === 'function') un_li.push(un_lbl)
    } else {
      $txt(btn, label)
    }
    $add(nav, btn)

    let panel = null
    if (panels) {
      panel = $div(C_PANEL)
      $add(panels, panel)
      if (typeof renderPanel === 'function') {
        const un_panel = renderPanel(panel)
        if (typeof un_panel === 'function') un_li.push(un_panel)
      }
    }

    row_li.push([val, btn, panel])
    un_li.push($on(btn, 'tap', () => setVal(val, true)))
  })

  applyClasses()
  if (store_key && current) storeWrite(store_key, current)

  let mounted = true
  const unmount = () => {
    if (!mounted) return
    mounted = false
    un_li.forEach((un) => un())
    $rm(dom, root)
  }

  return [setVal, unmount]
}

import './_.styl'
import { $add, $b, $div, $on, $rm, $toggle, $txt, $un } from '../dom/_.js'
import { storeRead, storeWrite } from '../store/_.js'

const C_TAB = 'Tab',
  C_NAV = 'TabNav',
  C_BTN = 'TabBtn',
  C_PANELS = 'Panels',
  C_FIRST = 'First',
  C_PANEL = 'Panel',
  C_ACTIVE = 'A'

// Mount cross-platform concave-corner tab switcher and return [setVal, setLabels, unmount]
export default (
  dom,
  item_li,
  { active_val = '', onChange = null, store_key = '' } = {}
) => {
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
        $toggle(btn, C_ACTIVE, on)
        if (panel) $toggle(panel, C_ACTIVE, on)
      })
      if (panels) {
        $toggle(panels, C_FIRST, is_first)
      }
    },
    setVal = (next_val, notify = true) => {
      if (!val_set.has(next_val)) return
      const changed = next_val !== current
      current = next_val
      storeWrite(store_key, next_val)
      applyClasses()
      if (notify && changed) onChange?.(next_val)
    },
    setLabels = (label_li = []) => {
      if (!label_li.length) return
      if (Array.isArray(label_li[0])) {
        const map = new Map(label_li)
        row_li.forEach(([val, btn, , is_fn]) => {
          if (!is_fn && map.has(val)) $txt(btn, map.get(val))
        })
        return
      }
      row_li.forEach(([, btn, , is_fn], idx) => {
        if (!is_fn && label_li[idx] !== undefined) $txt(btn, label_li[idx])
      })
    }

  item_li.forEach(([val, label, renderPanel]) => {
    const btn = $b(C_BTN),
      is_fn = typeof label === 'function'
    if (is_fn) {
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

    row_li.push([val, btn, panel, is_fn])
    un_li.push($on(btn, 'tap', () => setVal(val, true)))
  })

  applyClasses()
  if (store_key && current) storeWrite(store_key, current)

  return [setVal, setLabels, $un(un_li, () => $rm(dom, root))]
}

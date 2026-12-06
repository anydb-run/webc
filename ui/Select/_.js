import './_.styl'
import { $add, $b, $div, $new, $on, $rm, $txt } from '@webc.site/web'

const C_ROOT = 'Select',
  C_VAL = 'Val',
  normOpt = (item) => (Array.isArray(item) ? item : [item, item])

// Mount native-backed minimal dropdown select and return [setVal, getVal, unmount]
export default (dom, opt_li = [], val = '', onChange) => {
  const root = $div(C_ROOT),
    label_el = $b(C_VAL),
    sel = $new('select'),
    pair_li = opt_li.map(normOpt),
    label_map = new Map(pair_li)

  pair_li.forEach(([v, label]) => {
    const opt = $new('option')
    opt.value = String(v)
    $txt(opt, label)
    $add(sel, opt)
  })

  let cur_val = label_map.has(val) ? val : (pair_li[0]?.[0] ?? '')

  const syncDisplay = () => {
      sel.value = String(cur_val)
      $txt(label_el, label_map.get(cur_val) ?? cur_val)
    },
    setVal = (next_val, notify = false) => {
      if (!label_map.has(next_val)) return
      const changed = next_val !== cur_val
      cur_val = next_val
      syncDisplay()
      if (notify && changed) onChange?.(cur_val)
    },
    getVal = () => cur_val,
    un_change = $on(sel, 'change', () => {
      setVal(sel.value, true)
    }),
    un_tap = $on(sel, 'tap', (e) => {
      e?.stopPropagation?.()
    })

  syncDisplay()
  $add(root, label_el, sel)
  $add(dom, root)

  let mounted = true
  const unmount = () => {
    if (!mounted) return
    mounted = false
    un_change()
    un_tap()
    $rm(dom, root)
  }

  return [setVal, getVal, unmount]
}

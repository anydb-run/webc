import './_.styl'
import '../Lg/_.js'
import {
  $add,
  $attr,
  $btn,
  $div,
  $esc,
  $on,
  $rm,
  $span,
  $toggle,
  $txt
} from '@webc.site/web'
import { onOutTap } from '../outTap/_.js'

const C_ROOT = 'Select',
  C_OPEN = 'Open',
  C_VAL = 'Val',
  C_VAL_TXT = 'ValTxt',
  C_MENU = 'SelMenu',
  C_OPT = 'Opt',
  C_OPT_TXT = 'OptTxt',
  C_OPT_DOT = 'OptDot',
  C_ACTIVE = 'A',
  normOpt = (item) => (Array.isArray(item) ? item : [item, item])

// Mount liquid-glass custom dropdown select and return { setVal, getVal, setOpts, unmount }
export default (dom, opt_li = [], val = '', onChange) => {
  const root = $div(C_ROOT),
    trig = $btn(C_VAL),
    trig_txt = $span(C_VAL_TXT),
    menu = $div(C_MENU),
    un_li = []

  $attr(trig, 'aria-haspopup', 'listbox')
  $attr(trig, 'aria-expanded', 'false')
  $attr(menu, 'role', 'listbox')
  $add(trig, trig_txt)

  let pair_li = [],
    label_map = new Map(),
    opt_row_li = [],
    opt_un_li = [],
    cur_val = '',
    is_open = false

  const syncOpen = (next_open) => {
      if (is_open === next_open) return
      is_open = next_open
      $toggle(root, C_OPEN, is_open)
      $attr(trig, 'aria-expanded', is_open ? 'true' : 'false')
    },
    syncDisplay = () => {
      $txt(trig_txt, label_map.get(cur_val) ?? cur_val)
      opt_row_li.forEach(([opt_val, opt_el]) => {
        const on = opt_val === cur_val
        $toggle(opt_el, C_ACTIVE, on)
        $attr(opt_el, 'aria-selected', on ? 'true' : 'false')
      })
    },
    setVal = (next_val, notify = false) => {
      if (!label_map.has(next_val)) return
      const changed = next_val !== cur_val
      cur_val = next_val
      syncDisplay()
      if (notify && changed) onChange?.(cur_val)
    },
    getVal = () => cur_val,
    setOpts = (next_opt_li = []) => {
      opt_un_li.forEach((un) => un())
      opt_row_li.forEach(([, opt_el]) => $rm(menu, opt_el))
      opt_un_li = []
      opt_row_li = []
      pair_li = next_opt_li.map(normOpt)
      label_map = new Map(pair_li)
      if (!label_map.has(cur_val)) cur_val = pair_li[0]?.[0] ?? ''

      pair_li.forEach(([v, label]) => {
        const opt = $btn(C_OPT),
          opt_txt = $span(C_OPT_TXT),
          opt_dot = $span(C_OPT_DOT)

        $attr(opt, 'role', 'option')
        $txt(opt_txt, label)
        $add(opt, opt_txt, opt_dot)
        $add(menu, opt)
        opt_row_li.push([v, opt])

        opt_un_li.push(
          $on(opt, 'tap', (e) => {
            e?.stopPropagation?.()
            setVal(v, true)
            syncOpen(false)
          })
        )
      })
      syncDisplay()
    },
    stepVal = (delta) => {
      if (pair_li.length === 0) return
      const cur_idx = pair_li.findIndex(([v]) => v === cur_val),
        next_idx = (cur_idx + delta + pair_li.length) % pair_li.length
      setVal(pair_li[next_idx][0], true)
    }

  cur_val = val
  setOpts(opt_li)
  if (!label_map.has(cur_val)) {
    cur_val = pair_li[0]?.[0] ?? ''
    syncDisplay()
  }

  un_li.push(
    $on(trig, 'tap', (e) => {
      e?.stopPropagation?.()
      syncOpen(!is_open)
    }),
    $on(trig, 'keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault?.()
        syncOpen(!is_open)
        return
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault?.()
        if (!is_open) syncOpen(true)
        else stepVal(1)
        return
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault?.()
        if (!is_open) syncOpen(true)
        else stepVal(-1)
      }
    }),
    $esc(() => syncOpen(false)),
    onOutTap(root, () => syncOpen(false))
  )

  $add(root, trig, menu)
  $add(dom, root)

  let mounted = true
  const unmount = () => {
    if (!mounted) return
    mounted = false
    opt_un_li.forEach((un) => un())
    un_li.forEach((un) => un())
    $rm(dom, root)
  }

  return { setVal, getVal, setOpts, unmount }
}

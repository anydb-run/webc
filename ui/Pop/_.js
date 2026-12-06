import './_.styl'
import { $add, $cls, $div, $rm } from '@webc.site/web'

const C_ROOT = 'Pop',
  C_TRIG = 'PopTrig',
  C_TIP = 'PopTip',
  POS_MAP = {
    bottom: 'Bottom',
    left: 'Left',
    right: 'Right'
  }

// Mount floating glassmorphic popover tooltip around a trigger and return [setOpen, unmount]
export default (dom, triggerRender, popRender, pos = 'top', cls = '') => {
  const pos_cls = POS_MAP[pos] || '',
    base_cls = [C_ROOT, pos_cls, cls].filter(Boolean).join(' '),
    root = $div(base_cls),
    trig = $div(C_TRIG),
    tip = $div(C_TIP),
    un_li = []

  $add(root, trig, tip)
  $add(dom, root)

  const un_trig = triggerRender?.(trig),
    un_tip = popRender?.(tip)
  if (typeof un_trig === 'function') un_li.push(un_trig)
  if (typeof un_tip === 'function') un_li.push(un_tip)

  const setOpen = (open, extra_cls = '') => {
    const next_cls = [base_cls, open ? 'A' : '', extra_cls]
      .filter(Boolean)
      .join(' ')
    $cls(root, next_cls)
  }

  let mounted = true
  const unmount = () => {
    if (!mounted) return
    mounted = false
    un_li.forEach((un) => un())
    $rm(dom, root)
  }

  return [setOpen, unmount]
}

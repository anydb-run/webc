import './_.styl'
import { $add, $div, $rm, $toggle } from '@webc.site/web'

const C_ROOT = 'Pop',
  C_TRIG = 'PopTrig',
  C_TIP = 'PopTip',
  C_BODY = 'PopBody',
  C_ARROW = 'PopArrow',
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
    body = $div(C_BODY),
    arrow = $div(C_ARROW),
    un_li = []

  $add(tip, body, arrow)
  $add(root, trig, tip)
  $add(dom, root)

  const un_trig = triggerRender?.(trig),
    un_tip = popRender?.(body)
  if (typeof un_trig === 'function') un_li.push(un_trig)
  if (typeof un_tip === 'function') un_li.push(un_tip)

  let mounted = true,
    prev_extra = ''
  const setOpen = (open, extra_cls = '') => {
      $toggle(root, 'A', open)
      if (prev_extra && prev_extra !== extra_cls)
        $toggle(root, prev_extra, false)
      if (extra_cls) $toggle(root, extra_cls, Boolean(open))
      prev_extra = open ? extra_cls : ''
    },
    unmount = () => {
      if (!mounted) return
      mounted = false
      un_li.forEach((un) => un())
      $rm(dom, root)
    }

  return [setOpen, unmount]
}

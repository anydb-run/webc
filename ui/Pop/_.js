import './_.styl'
import {
  $add,
  $attr,
  $div,
  $join,
  $on,
  $toggle,
  $txt,
  $unPush,
  $unRoot
} from '../dom/_.js'

const C_ROOT = 'Pop',
  C_TRIG = 'PopTrig',
  C_TIP = 'PopTip',
  C_BODY = 'PopBody',
  C_ARROW = 'PopArrow',
  POS_MAP = {
    bottom: 'Bottom',
    left: 'Left',
    right: 'Right',
    start: 'Start',
    end: 'End'
  }

// Mount floating glassmorphic popover tooltip around a trigger and return [setOpen, unmount]
const Pop = (dom, triggerRender, popRender, pos = 'top', cls = '') => {
  const root = $div($join(C_ROOT, POS_MAP[pos], cls)),
    trig = $div(C_TRIG),
    tip = $div(C_TIP),
    body = $div(C_BODY),
    arrow = $div(C_ARROW),
    un_li = []

  $add(tip, body, arrow)
  $add(root, trig, tip)
  $add(dom, root)

  $unPush(un_li, triggerRender(trig))
  $unPush(un_li, popRender(body))

  let prev_extra = ''
  const setOpen = (open, extra_cls = '') => {
      $toggle(root, 'A', open)
      if (prev_extra && prev_extra !== extra_cls)
        $toggle(root, prev_extra, false)
      if (extra_cls) $toggle(root, extra_cls, Boolean(open))
      prev_extra = open ? extra_cls : ''
    },
    unmount = $unRoot(root, un_li)

  return [setOpen, unmount]
}

export const popButton = (dom, btn, onClick, pos, cls) => {
  let tip
  const [, unmount] = Pop(
      dom,
      (trigger) => {
        $add(trigger, btn)
        return $on(btn, 'tap', onClick)
      },
      (body) => {
        tip = body
        $attr(tip, 'aria-hidden', 'true')
      },
      pos,
      cls
    ),
    init = (text) => {
      $attr(btn, 'aria-label', text)
      $txt(tip, text)
    }
  return [init, unmount]
}

export default Pop

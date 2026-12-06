import './_.styl'
import '../Btn/_.js'
import {
  $add,
  $attr,
  $btn,
  $div,
  $on,
  $rm,
  $span,
  $toggle,
  $txt
} from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'
import { $i18n } from '@webc.site/i18n'
import Pop from '../Pop/_.js'

const C_ROOT = 'Copy',
  C_DONE = 'Done',
  C_BTN = 'BtnIco',
  C_ICO = 'Ico',
  RESET_MS = 2000

// Mount compact icon Copy button with Pop tooltip onto dom and return cleanup callback
export default (dom, textGet) => {
  const root = $div(C_ROOT)
  $add(dom, root)

  let timer = 0,
    btn = null,
    tip_el = null,
    is_done = false,
    t_copy = '',
    t_done = ''

  const clearTimer = () => {
      if (!timer) return
      clearTimeout(timer)
      timer = 0
    },
    [setOpen, un_pop] = Pop(
      root,
      (trig) => {
        btn = $btn(C_BTN)
        $add(btn, $span(C_ICO))
        $add(trig, btn)
      },
      (tip) => {
        tip_el = tip
      },
      'top'
    ),
    syncText = () => {
      if (btn) {
        $attr(btn, 'aria-label', t_copy)
        $attr(btn, 'title', t_copy)
      }
      if (tip_el) $txt(tip_el, is_done ? t_done : t_copy)
    },
    reset = () => {
      if (!is_done) return
      is_done = false
      clearTimer()
      $toggle(root, C_DONE, false)
      setOpen(false, '')
      syncText()
    },
    onTap = () => {
      const val =
        typeof textGet === 'function' ? (textGet() ?? '') : (textGet ?? '')
      if (!val) return
      clipWrite(val)
      is_done = true
      $toggle(root, C_DONE, true)
      setOpen(true, C_DONE)
      syncText()
      clearTimer()
      timer = setTimeout(reset, RESET_MS)
    },
    un_lang = $i18n((copy, done) => {
      t_copy = copy
      t_done = done
      syncText()
    }),
    un_tap = $on(btn, 'tap', onTap),
    un_enter = $on(btn, 'mouseenter', reset)

  let mounted = true
  return () => {
    if (!mounted) return
    mounted = false
    clearTimer()
    un_lang()
    un_tap()
    un_enter()
    un_pop()
    $rm(dom, root)
  }
}

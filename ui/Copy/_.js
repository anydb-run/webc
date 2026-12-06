import './_.styl'
import { $add, $attr, $b, $cls, $div, $on, $rm, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'
import { $i18n } from '@webc.site/i18n'
import Pop from '../Pop/_.js'

const C_ROOT = 'Copy',
  C_DONE = 'Done',
  C_BTN = 'BtnIco',
  RESET_MS = 2000

// Mount compact icon Copy button with Pop tooltip onto dom and return cleanup callback
export default (dom, textGet) => {
  const root = $div(C_ROOT)
  $add(dom, root)

  let timer,
    btn = null,
    tip_el = null,
    is_done = false,
    t_copy = '',
    t_done = ''

  const [setOpen, un_pop] = Pop(
      root,
      (trig) => {
        btn = $b(C_BTN)
        $attr(btn, 'role', 'button')
        $attr(btn, 'tabindex', '0')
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
      clearTimeout(timer)
      $cls(root, C_ROOT)
      setOpen(false, '')
      syncText()
    },
    onTap = () => {
      const val =
        typeof textGet === 'function' ? (textGet() ?? '') : (textGet ?? '')
      if (!val) return
      clipWrite(val)
      is_done = true
      $cls(root, C_ROOT + ' ' + C_DONE)
      setOpen(true, C_DONE)
      syncText()
      clearTimeout(timer)
      timer = setTimeout(reset, RESET_MS)
    },
    un_lang = $i18n((copy, done) => {
      t_copy = copy
      t_done = done
      syncText()
    }),
    un_tap = $on(btn, 'tap', onTap),
    un_key = $on(btn, 'keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault?.()
        onTap()
      }
    }),
    un_enter = $on(btn, 'mouseenter', reset)

  let mounted = true
  return () => {
    if (!mounted) return
    mounted = false
    clearTimeout(timer)
    un_lang()
    un_tap()
    un_key()
    un_enter()
    un_pop()
    $rm(dom, root)
  }
}

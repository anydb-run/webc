import './_.styl'
import { $add, $b, $cls, $div, $on, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'
import { $i18n } from '@webc.site/i18n'

const C_ROOT = 'Copy',
  C_DONE = 'Done',
  RESET_MS = 2000

// Mount Copy button widget onto dom and return cleanup callback
export default (dom, textGet) => {
  const root = $div(C_ROOT),
    btn = $b('BtnIco'),
    tip = $div('Tip')

  $add(root, btn, tip)
  $add(dom, root)

  let timer,
    count = 0,
    is_done = false,
    t_copy = '',
    t_done = '',
    t_copied_n = (n) => String(n)

  const renderTip = () => {
      $txt(tip, is_done ? t_done + ' · ' + t_copied_n(count) : '')
    },
    un_lang = $i18n((copy, done, copied_n) => {
      t_copy = copy
      t_done = done
      t_copied_n = copied_n
      $txt(btn, t_copy)
      renderTip()
    }),
    onTap = () => {
      const val = textGet?.() ?? ''
      if (!val) return
      clipWrite(val)
      ++count
      is_done = true
      $cls(root, C_ROOT + ' ' + C_DONE)
      renderTip()
      clearTimeout(timer)
      timer = setTimeout(() => {
        is_done = false
        $cls(root, C_ROOT)
        renderTip()
      }, RESET_MS)
    },
    un_tap = $on(btn, 'tap', onTap)

  return () => {
    un_lang()
    un_tap()
    clearTimeout(timer)
  }
}

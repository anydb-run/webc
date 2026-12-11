import './_.styl'
import '../Btn/_.js'
import {
  $a,
  $add,
  $attr,
  $btn,
  $label,
  $on,
  $rm,
  $span,
  $un
} from '../dom/_.js'
import { $i18n } from '@webc.site/i18n'

const C_ROOT = 'Back BtnC',
  C_ICO = 'Ico'

// Mount circular frosted-glass back button and return cleanup callback
export default (dom, { href = '/', onTap = null } = {}) => {
  const btn = href ? $a(C_ROOT) : $btn(C_ROOT),
    ico = $span(C_ICO),
    un_li = []

  if (href) $attr(btn, 'href', href)

  $add(btn, ico)
  $add(dom, btn)

  un_li.push($i18n((back) => $label(btn, back)))

  if (onTap) {
    un_li.push(
      $on(btn, 'tap', (e) => {
        e?.preventDefault?.()
        onTap(e)
      })
    )
  }

  return $un(un_li, () => $rm(dom, btn))
}

import './_.styl'
import '../Btn/_.js'
import { $a, $add, $attr, $btn, $on, $rm, $span } from '@webc.site/web'
import { $i18n } from '@webc.site/i18n'

const C_ROOT = 'Back BtnC',
  C_ICO = 'Ico'

// Mount circular frosted-glass back button and return cleanup callback
export default (dom, href = '/', onTap) => {
  const btn = href ? $a(C_ROOT) : $btn(C_ROOT),
    ico = $span(C_ICO),
    un_li = []

  if (href) {
    $attr(btn, 'href', href)
  }

  $add(btn, ico)
  $add(dom, btn)

  un_li.push(
    $i18n((back) => {
      $attr(btn, 'aria-label', back)
      $attr(btn, 'title', back)
    })
  )

  if (onTap) {
    const fire = (e) => {
      e?.preventDefault?.()
      onTap(e)
    }
    un_li.push($on(btn, 'tap', fire))
  }

  let mounted = true
  return () => {
    if (!mounted) return
    mounted = false
    un_li.forEach((un) => un())
    $rm(dom, btn)
  }
}

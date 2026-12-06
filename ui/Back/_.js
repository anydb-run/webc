import './_.styl'
import { $a, $add, $attr, $b, $on, $rm, $span } from '@webc.site/web'
import { $i18n } from '@webc.site/i18n'

const C_ROOT = 'Back',
  C_ICO = 'Ico'

// Mount circular frosted-glass back button and return cleanup callback
export default (dom, href = '/', onTap) => {
  const btn = href ? $a(C_ROOT) : $b(C_ROOT),
    ico = $span(C_ICO),
    un_li = []

  if (href) $attr(btn, 'href', href)
  else {
    $attr(btn, 'role', 'button')
    $attr(btn, 'tabindex', '0')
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
    un_li.push(
      $on(btn, 'tap', (e) => {
        e?.preventDefault?.()
        onTap(e)
      })
    )
  }

  let mounted = true
  return () => {
    if (!mounted) return
    mounted = false
    un_li.forEach((un) => un())
    $rm(dom, btn)
  }
}

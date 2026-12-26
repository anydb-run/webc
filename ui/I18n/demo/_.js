import './_.styl'
import '../../Btn/_.js'
import '../../_demo/_.js'
import { CODE } from '@i18n.site/lang/CODE.js'
import nameOf from '@i18n.site/lang/nameOf.js'
import { $add, $btn, $div, $on, $span, $txt, $unRoot } from '../../dom/_.js'
import { $i18n, LANG, onLang } from '../../$i18n/_.js'
import I18n, { i18nOpen } from '../_.js'

// Standalone demo showcasing @i18n.site/lang list inside Box + virtual Scroll
export default (dom) => {
  const wrap = $div('DemoCol I18nDemo'),
    bar = $div('DemoRow'),
    open_btn = $btn('Btn'),
    status = $span('DemoMsg Status')

  $add(bar, open_btn)
  $add(wrap, bar, status)
  $add(dom, wrap)

  let active_close = null

  const un_btn = I18n(bar, CODE, dom),
    // Keep existing labels until the new key is translated.
    un_i18n = $i18n((choose, choose_n) => {
      $txt(open_btn, LANG === 'zh' ? choose : choose_n(CODE.length))
    }),
    un_sub = onLang((code) => {
      $txt(status, (nameOf(code) ?? code) + ' (' + code + ')')
    }),
    un_open = $on(open_btn, 'tap', () => {
      active_close?.()
      active_close = i18nOpen(dom, CODE, null, () => {
        active_close = null
      })
    })

  return $unRoot(wrap, [
    un_i18n,
    un_open,
    un_sub,
    un_btn,
    () => active_close?.()
  ])
}

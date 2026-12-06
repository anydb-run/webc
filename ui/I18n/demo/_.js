import './_.styl'
import '../../Btn/_.js'
import { CODE } from '@i18n.site/lang/CODE.js'
import nameOf from '@i18n.site/lang/nameOf.js'
import { $add, $btn, $div, $on, $span, $txt } from '@webc.site/web'
import { onLang } from '@webc.site/i18n'
import I18n, { i18nOpen } from '../_.js'

// Standalone demo showcasing @i18n.site/lang list inside Box + virtual Scroll
export default (dom) => {
  const wrap = $div('I18nDemo'),
    bar = $div('Bar'),
    open_btn = $btn('Btn'),
    status = $span('Status')

  $txt(open_btn, 'Choose Language (' + CODE.length + ')')
  $add(bar, open_btn)
  $add(wrap, bar, status)
  $add(dom, wrap)

  let active_close = null

  const un_btn = I18n(bar, CODE, dom),
    un_sub = onLang((code) => {
      $txt(status, (nameOf(code) ?? code) + ' (' + code + ')')
    }),
    un_open = $on(open_btn, 'tap', () => {
      active_close?.()
      active_close = i18nOpen(dom, CODE, null, () => {
        active_close = null
      })
    })

  return () => {
    active_close?.()
    un_open()
    un_sub()
    un_btn()
  }
}

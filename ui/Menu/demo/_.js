import './_.styl'
import { $add, $div, $rm, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import Menu from '../_.js'

// Demo displaying frosted sidebar Menu with level indentation and active switch
export default (dom) => {
  const wrap = $div('MenuDemo')
  let active_href = '#dev'

  const {
      setItems,
      setActive,
      setTitle,
      unmount: un_menu
    } = Menu(wrap, '', [], {
      onPick: (href) => {
        active_href = href
        setActive(href)
      }
    }),
    un_i18n = $i18n((title, m1, m2, m3, m4, m5, m6) => {
      setTitle(title)
      setItems([
        [m1, '#demo', active_href === '#demo'],
        [m2, '#dev', active_href === '#dev'],
        [m3, '#arch', active_href === '#arch', 3],
        [m4, '#i18n', active_href === '#i18n'],
        [m5, '#dl', active_href === '#dl'],
        [m6, '#styl', active_href === '#styl']
      ])
    })

  $add(dom, wrap)
  return $un([un_i18n, un_menu], () => $rm(dom, wrap))
}

import './_.styl'
import { $add, $div, $rm, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import NavMenu from '../_.js'

// Demo mounting responsive desktop pill nav and mobile drawer trigger
export default (dom) => {
  const wrap = $div('NavMenuDemo')
  let active_href = '#home'

  const [renderBar, setActive, un_menu] = NavMenu(wrap, [], {
      pop_dom: dom,
      onPick: (href) => {
        active_href = href
        setActive(href)
      }
    }),
    un_i18n = $i18n((home, doc, ui, about) =>
      renderBar([
        [home, '#home', active_href === '#home'],
        [doc, '#doc', active_href === '#doc'],
        [ui, '#ui', active_href === '#ui'],
        [about, '#about', active_href === '#about']
      ])
    )

  $add(dom, wrap)
  return $un([un_i18n, un_menu], () => $rm(dom, wrap))
}

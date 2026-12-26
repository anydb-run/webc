import './_.styl'
import { $add, $div, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import NavMenu from '../_.js'

// Demo mounting responsive desktop pill nav and mobile drawer trigger
export default (dom) => {
  const wrap = $div('NavMenuDemo'),
    // Handle links locally so the demo never changes the page fragment.
    [init, setActive, un_menu] = NavMenu(wrap, dom, () => {}),
    un_i18n = $i18n((home, doc, ui, about) =>
      init([
        [home, '#home'],
        [doc, '#doc'],
        [ui, '#ui'],
        [about, '#about']
      ])
    )
  setActive(0)

  $add(dom, wrap)
  return $unRoot(wrap, [un_i18n, un_menu])
}

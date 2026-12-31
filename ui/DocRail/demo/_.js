import './_.styl'
import '../_.js'
import { $add, $div, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import Scroll from '../../Scroll/_.js'

export default (dom) => {
  const wrap = $div('DocRailDemo'),
    [inner, sync, drop] = Scroll(wrap),
    grid = $div('RailLayout'),
    rail = $div('DocRail Lg'),
    body = $div('Sections'),
    section_li = Array.from({ length: 6 }, () => $div('Lg'))

  $add(body, ...section_li)
  $add(grid, rail, body)
  $add(inner, grid)
  $add(dom, wrap)
  const off = $i18n((sidebar, section) => {
    $txt(rail, sidebar)
    section_li.forEach((el, i) => $txt(el, section(i + 1)))
    sync()
  })
  return $unRoot(wrap, [drop, off])
}

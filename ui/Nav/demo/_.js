import './_.styl'
import { $add, $b, $div, $txt, $unRoot } from '../../dom/_.js'
import { $i18n } from '../../$i18n/_.js'
import Nav from '../_.js'
import Scroll, { scrollView } from '../../Scroll/_.js'

const ROW_COUNT = 12

// Standalone demo for transparent sticky Nav with scroll auto-hide
export default (dom) => {
  const wrap = $div('NavDemo'),
    [inner, sync, un_scroll] = Scroll(wrap, 'v'),
    scroll_view = scrollView(inner),
    [l_slot, r_slot, un_nav] = Nav(inner, scroll_view),
    l_tag = $b('Tag'),
    r_tag = $b('Tag'),
    list = $div('Body'),
    row_li = []

  $add(l_slot, l_tag)
  $add(r_slot, r_tag)

  for (let i = 1; i <= ROW_COUNT; ++i) {
    const row_el = $div('Row')
    row_li.push([row_el, i])
    $add(list, row_el)
  }

  $add(inner, list)
  $add(dom, wrap)
  sync()

  return $unRoot(wrap, [
    $i18n((left, right, row) => {
      $txt(l_tag, left)
      $txt(r_tag, right)
      row_li.forEach(([row_el, n]) => $txt(row_el, row(n)))
      sync()
    }),
    un_nav,
    un_scroll
  ])
}

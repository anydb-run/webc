import './_.styl'
import { $add, $b, $div, $rm, $txt, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import Nav from '../_.js'
import Scroll from '../../Scroll/_.js'

const ROW_COUNT = 12

// Standalone demo for transparent sticky Nav with scroll auto-hide
export default (dom) => {
  const wrap = $div('NavDemo'),
    [inner, sync, un_scroll] = Scroll(wrap, 'v'),
    scroll_view = wrap.children[0]?.children[0],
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

  return $un(
    [
      $i18n((left, right, row) => {
        $txt(l_tag, left)
        $txt(r_tag, right)
        row_li.forEach(([row_el, n]) => $txt(row_el, row(n)))
        sync()
      }),
      un_nav,
      un_scroll
    ],
    () => $rm(dom, wrap)
  )
}

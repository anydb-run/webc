import './_.styl'
import { $add, $b, $div, $txt } from '@webc.site/web'
import Nav from '../_.js'
import Scroll from '../../Scroll/_.js'

// Standalone demo for transparent sticky Nav with scroll auto-hide
export default (dom) => {
  const wrap = $div('NavDemo'),
    [inner, un_scroll, sync] = Scroll(wrap, 'v'),
    scroll_view = wrap.children[0]?.children[0],
    [left, right, un_nav] = Nav(inner, scroll_view),
    l_tag = $b('Tag'),
    r_tag = $b('Tag'),
    list = $div('Body')

  $txt(l_tag, 'NavL')
  $txt(r_tag, 'NavR')
  $add(left, l_tag)
  $add(right, r_tag)

  for (let i = 1; i <= 12; ++i) {
    const row = $div('Row')
    $txt(row, 'Scroll down to hide navbar, scroll up to reveal · #' + i)
    $add(list, row)
  }

  $add(inner, list)
  $add(dom, wrap)
  sync()

  return () => {
    un_nav()
    un_scroll()
  }
}

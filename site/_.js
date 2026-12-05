import './_.styl'
import { CODE } from '@i18n.site/lang/CODE.js'
import { $a, $add, $attr, $div, $txt } from '@webc.site/web'
import { $i18n } from '@webc.site/i18n'
import I18n from '../ui/I18n/_.js'
import Scroll from '../ui/Scroll/_.js'
import { routeInit } from './lib/route.js'
import demoMount from './page/demo.js'
import indexMount from './page/index.js'

// Mount component showcase SPA inside a virtual-scrolled shell
export default (dom) => {
  const root = $div('SiteRoot'),
    [inner, un_scroll, sync] = Scroll(root, 'v', 'SiteScroll'),
    nav = $div('SiteNav'),
    brand = $a('Brand'),
    nav_r = $div('NavRight'),
    main = $div('SiteMain'),
    scroll_pos_map = new Map()

  $attr(brand, 'href', '/')
  $add(nav, brand, nav_r)
  $add(inner, nav, main)
  $add(dom, root)

  const scroll_view = root.children[0]?.children[0],
    un_brand = $i18n((title) => $txt(brand, title)),
    un_i18n_btn = I18n(nav_r, CODE, root)

  let cur_route = '',
    page_un = null

  const saveScroll = (path) => {
      if (scroll_view) scroll_pos_map.set(path, scroll_view.scrollTop || 0)
    },
    restoreScroll = (path) => {
      if (scroll_view) scroll_view.scrollTop = scroll_pos_map.get(path) || 0
      sync()
    },
    [, un_route] = routeInit((next_route, go) => {
      saveScroll(cur_route)
      page_un?.()
      page_un = null
      main.textContent = ''
      cur_route = next_route
      page_un = next_route
        ? demoMount(main, next_route, go, () => restoreScroll(next_route))
        : indexMount(main, go, () => restoreScroll(''))
      restoreScroll(next_route)
    })

  return () => {
    un_route()
    page_un?.()
    un_i18n_btn()
    un_brand()
    un_scroll()
    root.parentNode?.removeChild(root)
  }
}

import './_.styl'
import { CODE } from '@i18n.site/lang/CODE.js'
import { COMP_LI, FROM_LANG } from '@webc.site/catalog'
import { $add, $div } from '@webc.site/web'
import { $i18n, onLang } from '@webc.site/i18n'
import Back from '../ui/Back/_.js'
import I18n from '../ui/I18n/_.js'
import Nav from '../ui/Nav/_.js'
import Scroll from '../ui/Scroll/_.js'
import Search from '../ui/Search/_.js'
import { routeInit } from './lib/route.js'
import demoMount from './page/demo.js'
import indexMount from './page/index.js'

const ls_cache = new Map(),
  lsFetch = async (lang) => {
    if (ls_cache.has(lang)) return ls_cache.get(lang)
    let res = await fetch('/ls/' + encodeURIComponent(lang) + '.json')
    if (!res.ok || !res.headers.get('content-type')?.includes('json')) {
      res = await fetch('/ls/' + encodeURIComponent(FROM_LANG) + '.json')
    }
    const list = res.ok
      ? await res.json()
      : COMP_LI.map((c) => [c.name, '', c.has_demo ? 1 : 0])
    ls_cache.set(lang, list)
    return list
  }

// Mount component showcase SPA inside a seamless virtual-scrolled shell
export default (dom) => {
  const root = $div('SiteRoot'),
    [inner, un_scroll, sync] = Scroll(root, 'v', 'SiteScroll'),
    scroll_view = root.children[0]?.children[0],
    [nav_l, nav_r, un_nav] = Nav(inner, scroll_view),
    main = $div('SiteMain'),
    scroll_pos_map = new Map()

  $add(inner, main)
  $add(dom, root)

  let cur_route = '',
    cur_lang = FROM_LANG,
    site_title = 'WebC',
    page_un = null,
    back_un = null,
    go_fn = null

  const docTitleSync = () => {
      if (!globalThis.document) return
      globalThis.document.title = cur_route
        ? cur_route + ' · ' + site_title
        : site_title
    },
    lsGet = (lang = cur_lang) => lsFetch(lang),
    searchItemsGet = async () => {
      const list = await lsFetch(cur_lang)
      return list.map(([name, desc]) => [name, desc, '/' + name])
    },
    un_title = $i18n((title) => {
      site_title = title || 'WebC'
      docTitleSync()
    }),
    un_lang = onLang((code) => {
      cur_lang = code
    }),
    un_search = Search(nav_r, searchItemsGet, root, ([name, , href]) =>
      go_fn?.(href || '/' + name)
    ),
    un_i18n = I18n(nav_r, CODE, root)

  const saveScroll = (path) => {
      if (scroll_view) scroll_pos_map.set(path, scroll_view.scrollTop || 0)
    },
    restoreScroll = (path) => {
      if (scroll_view) scroll_view.scrollTop = scroll_pos_map.get(path) || 0
      sync()
    },
    [, un_route] = routeInit((next_route, go) => {
      go_fn = go
      saveScroll(cur_route)
      page_un?.()
      page_un = null
      back_un?.()
      back_un = null
      main.textContent = ''
      cur_route = next_route
      docTitleSync()
      if (next_route) {
        back_un = Back(nav_l, '/', () => go('/'))
      }
      page_un = next_route
        ? demoMount(main, next_route, go, () => restoreScroll(next_route))
        : indexMount(main, go, lsGet, () => restoreScroll(''))
      restoreScroll(next_route)
    })

  return () => {
    un_route()
    back_un?.()
    page_un?.()
    un_search()
    un_i18n()
    un_lang()
    un_title()
    un_nav()
    un_scroll()
    root.parentNode?.removeChild(root)
  }
}

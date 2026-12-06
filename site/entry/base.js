import '../_.styl'
import '../../ui/Bg/_.js'
import '../../ui/Lg/_.js'
import '../../ui/Btn/_.js'
import '../../ui/Card/_.js'
import '../../ui/H1/_.js'
import '../../ui/O/_.js'
import '../../ui/Back/_.js'
import { CODE } from '@i18n.site/lang/CODE.js'
import { FROM_LANG } from '@webc.site/catalog'
import I18n from '../../ui/I18n/_.js'
import { navBind } from '../../ui/Nav/_.js'
import { navMenuHydrate } from '../../ui/NavMenu/_.js'
import Search from '../../ui/Search/_.js'

const ls_cache = new Map(),
  doc_ds = globalThis.document?.documentElement?.dataset || {},
  pageHref = (lang, out, ext = doc_ds.ext || '') => {
    const clean =
        String(out || 'index')
          .replace(/^\/+/, '')
          .replace(/\/+$/, '') || 'index',
      prefix = lang ? '/' + lang : ''
    if (clean === 'index') return prefix + '/'
    if (clean.endsWith('/index')) return prefix + '/' + clean.slice(0, -5)
    return prefix + '/' + clean + ext
  },
  lsFetch = async (lang = FROM_LANG) => {
    if (ls_cache.has(lang)) return ls_cache.get(lang)
    let res = await fetch('/ls/' + encodeURIComponent(lang) + '.json')
    if (!res.ok || !res.headers.get('content-type')?.includes('json')) {
      res = await fetch('/ls/' + encodeURIComponent(FROM_LANG) + '.json')
    }
    const list = res.ok ? await res.json() : []
    ls_cache.set(lang, list)
    return list
  },
  nav_el = document.getElementById('Nav'),
  nav_menu_el = document.getElementById('NavMenu'),
  nav_r = document.getElementById('NavR')

if (nav_el) navBind(nav_el, globalThis.window)
if (nav_menu_el) navMenuHydrate(nav_menu_el, document.body)

if (nav_r) {
  Search(
    nav_r,
    async (lang) =>
      (await lsFetch(lang)).map(([name, desc]) => [
        name,
        desc,
        pageHref(lang, 'ui/' + name)
      ]),
    document.body,
    ([, , href]) => {
      if (href) location.assign(href)
    }
  )

  I18n(nav_r, CODE, document.body, (next_lang) => {
    const target = pageHref(next_lang, doc_ds.out || 'index', doc_ds.ext || '')
    location.assign(target + location.search + location.hash)
  })
}

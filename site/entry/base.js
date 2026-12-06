import '../_.styl'
import '../../ui/Badge/_.js'
import '../../ui/Bg/_.js'
import '../../ui/Lg/_.js'
import '../../ui/Btn/_.js'
import '../../ui/Card/_.js'
import '../../ui/DocGrid/_.js'
import '../../ui/H1/_.js'
import '../../ui/O/_.js'
import '../../ui/Back/_.js'
import { CODE } from '@i18n.site/lang/CODE.js'
import { FROM_LANG } from '@webc.site/catalog'
import { langSet } from '@webc.site/i18n'
import I18n from '../../ui/I18n/_.js'
import { navBind } from '../../ui/Nav/_.js'
import { navMenuHydrate } from '../../ui/NavMenu/_.js'
import { PJAX_MAIN, PJAX_SWAP, pjaxGo, pjaxInit } from '../../ui/pjax/_.js'
import Search from '../../ui/Search/_.js'

const BASE_KEY = Symbol.for('webc.base')

if (!globalThis[BASE_KEY]) {
  globalThis[BASE_KEY] = true

  const ls_cache = new Map(),
    doc_ds = globalThis.document?.documentElement?.dataset || {},
    docLang = () => document.documentElement?.getAttribute('lang') || FROM_LANG,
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
    nav_l = document.getElementById('NavL'),
    nav_r = document.getElementById('NavR')

  let cur_lang = docLang(),
    un_nav_menu = navMenuHydrate(
      document.getElementById('NavMenu'),
      document.body
    )

  if (nav_el) navBind(nav_el, globalThis.window)
  langSet(cur_lang)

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
        if (href) pjaxGo(href)
      }
    )

    I18n(nav_r, CODE, document.body, (next_lang) => {
      const target = pageHref(
        next_lang,
        doc_ds.out || 'index',
        doc_ds.ext || ''
      )
      pjaxGo(target + location.search + location.hash)
    })
  }

  pjaxInit([
    [PJAX_MAIN, 'main.SiteMain'],
    [
      PJAX_SWAP,
      (next_doc) => {
        const next_lang =
          next_doc.documentElement?.getAttribute('lang') || cur_lang
        if (next_lang !== cur_lang) {
          cur_lang = next_lang
          langSet(next_lang)
        }
        un_nav_menu?.()
        un_nav_menu = null
        const next_nav_l = next_doc.getElementById('NavL')
        if (nav_l && next_nav_l) {
          nav_l.replaceChildren(
            ...(next_nav_l.childNodes || next_nav_l.children || [])
          )
          const next_menu = document.getElementById('NavMenu')
          if (next_menu) un_nav_menu = navMenuHydrate(next_menu, document.body)
        }
      }
    ]
  ])
}

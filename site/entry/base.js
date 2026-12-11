import '../_.styl'
import '../../ui/Badge/_.js'
import '../../ui/Bg/_.js'
import '../../ui/Lg/_.js'
import '../../ui/Load/_.js'
import '../../ui/Btn/_.js'
import '../../ui/Card/_.js'
import '../../ui/DocGrid/_.js'
import '../../ui/H1/_.js'
import '../../ui/O/_.js'
import '../../ui/Back/_.js'
import { CODE } from '@i18n.site/lang/CODE.js'
import { FROM_LANG, LANG_LI } from '@webc.site/catalog'
import { langDetect, langSet } from '@webc.site/i18n'
import { hrefOf } from '../../pkg/site/src/url.js'
import { $toggle } from '../../ui/dom/_.js'
import I18n from '../../ui/I18n/_.js'
import { navBind, navEmit, onNav } from '../../ui/Nav/_.js'
import { navMenuHydrate } from '../../ui/NavMenu/_.js'
import { PJAX_MAIN, PJAX_SWAP, pjaxGo, pjaxInit } from '../../ui/pjax/_.js'
import Search from '../../ui/Search/_.js'

const BASE_KEY = Symbol.for('webc.base'),
  detect404Lang = () =>
    langDetect(
      LANG_LI,
      FROM_LANG,
      (globalThis.location?.pathname || '/').split('/').filter(Boolean)[0] || ''
    )

if (!globalThis[BASE_KEY]) {
  globalThis[BASE_KEY] = true

  const ls_cache = new Map(),
    doc_ds = globalThis.document?.documentElement?.dataset || {},
    docLang = () => document.documentElement?.getAttribute('lang') || FROM_LANG,
    pageHref = (lang, out, ext = doc_ds.ext || '') => hrefOf(lang, out, ext),
    lsFetch = (lang = FROM_LANG) => {
      const cached = ls_cache.get(lang)
      if (cached) return cached
      const task = (async () => {
        try {
          let res = await fetch('/ls/' + encodeURIComponent(lang) + '.json')
          if (!res.ok || !res.headers.get('content-type')?.includes('json')) {
            res = await fetch('/ls/' + encodeURIComponent(FROM_LANG) + '.json')
          }
          return res.ok ? await res.json() : []
        } catch (err) {
          ls_cache.delete(lang)
          throw err
        }
      })()
      ls_cache.set(lang, task)
      return task
    },
    nav_el = document.getElementById('Nav'),
    nav_l = document.getElementById('NavL'),
    nav_r = document.getElementById('NavR')

  let cur_lang = doc_ds.out === '404' ? detect404Lang() : docLang(),
    un_nav_menu = navMenuHydrate(
      document.getElementById('NavMenu'),
      document.body
    )

  if (doc_ds.out === '404')
    document.documentElement.setAttribute('lang', cur_lang)

  const onPjaxSwap = (next_doc) => {
    const next_lang = next_doc.documentElement?.getAttribute('lang') || cur_lang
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

  if (nav_el) navBind(nav_el, globalThis.window, navEmit)
  onNav((hide) => $toggle(document.documentElement, 'NavHide', hide))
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
      if ((doc_ds.out || 'index') === '404') {
        cur_lang = next_lang
        document.documentElement.setAttribute('lang', next_lang)
        return
      }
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
    [PJAX_SWAP, onPjaxSwap]
  ])
}

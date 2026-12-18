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
import dataDriver from '@webc.site/data'
import { langDetect, setLang, onLang } from '../../ui/$i18n/_.js'
import {
  FONT_MATH,
  FROM_IDX,
  LANG_LI,
  PFX_FONT,
  PFX_LI,
  ROUTE_LI,
  SITE_EXT,
  SITE_URL
} from '@webc.site/meta'
import { absUrl, hrefOf, outNorm, urlJoin } from '../../pkg/site/src/url.js'
import barStart from '../../ui/Bar/_.js'
import I18n from '../../ui/I18n/_.js'
import { init as initRouter } from '../../ui/router/_.js'
import Search from '../../ui/Search/_.js'
import { langDir } from '../helper.js'
import {
  FLAG_MATH,
  P_DESC,
  P_FLAGS,
  P_TITLE,
  P_VIEW,
  SIDE_UI_LS,
  VIEW_404
} from '../proto.js'
import viewLoad from '../view/load.js'
import contextBind from './context.js'
import navMount from './nav.js'
import viewBind from './view.js'

const FROM_LANG = LANG_LI[FROM_IDX],
  LANG_SET = new Set(LANG_LI),
  ROUTE_SET = new Set(ROUTE_LI),
  outPick = (raw_path, trail_slash) => {
    if (!raw_path) return 'index'
    const base = outNorm(raw_path)
    if (trail_slash && ROUTE_SET.has(base + '/index')) return base + '/index'
    if (ROUTE_SET.has(base)) return base
    if (ROUTE_SET.has(base + '/index')) return base + '/index'
    return trail_slash ? base + '/index' : base
  },
  bootRead = () => {
    const el = document.getElementById('W')
    try {
      return JSON.parse(el.textContent)
    } catch {
      return [-1, -1, VIEW_404, SITE_EXT, 0, '']
    }
  },
  metaSync = (title, desc, lang, out, ext, is_nf) => {
    const head = document.head
    if (title) document.title = title
    document.documentElement.setAttribute('data-out', is_nf ? '404' : out)
    document.documentElement.setAttribute('data-ext', ext)
    const desc_el = head.querySelector('meta[name="description"]')
    if (desc_el) desc_el.setAttribute('content', desc || '')
    const canon_el = head.querySelector('link[rel="canonical"]')
    if (canon_el && !is_nf) {
      canon_el.setAttribute('href', absUrl(SITE_URL, hrefOf(lang, out, ext)))
    }
  },
  mathEnsure = async (flags) => {
    if (!(flags & FLAG_MATH) || !FONT_MATH) return
    if (document.head.querySelector('[data-webc-math]')) return
    const { mathFontEnsure } = await import('../../ui/math/font.js')
    mathFontEnsure(urlJoin(PFX_LI[PFX_FONT], FONT_MATH))
  }

const boot = async (api_url) => {
  if (api_url !== undefined) {
    const { init } = await import('../../ui/api/_.js')
    init(api_url)
  }

  const [pageLoad, sideLoad, langReady, onReady, skip_li, offline] = dataDriver,
    [lang_idx, route_idx, boot_view, ext, flags, extra] = offline
      ? [FROM_IDX, -1, 0, SITE_EXT]
      : bootRead(),
    main = document.querySelector('main.SiteMain'),
    nav_r = document.getElementById('NavR'),
    ctxMake = contextBind(ext),
    navSync = navMount()

  let cur_lang = offline
      ? langDetect(LANG_LI, FROM_LANG)
      : boot_view === VIEW_404
        ? langDetect(LANG_LI, FROM_LANG, location.pathname.split('/')[1])
        : LANG_LI[lang_idx],
    cur_out = boot_view === VIEW_404 ? '404' : ROUTE_LI[route_idx]

  setLang(cur_lang)
  onLang((lang) => {
    document.documentElement.lang = lang
    document.documentElement.dir = langDir(lang)
  })

  const routeParse = (pathname, hash) => {
      const seg_li = pathname.split('/').filter(Boolean),
        trail = pathname.endsWith('/')
      if (LANG_SET.has(seg_li[0])) {
        const lang = seg_li[0],
          out = outPick(seg_li.slice(1).join('/'), trail)
        return [lang, out, hash, pathname]
      }
      const out = outPick(seg_li.join('/'), trail),
        canon = hrefOf(cur_lang, out, ext)
      return [cur_lang, out, hash, canon]
    },
    onSwap = async (page_li, _side_li, [lang, out], is_nf, signal) => {
      setLang(lang)
      await Promise.all([langReady(lang), mathEnsure(page_li[P_FLAGS])])
      if (signal.aborted) return
      cur_lang = lang
      cur_out = is_nf ? '404' : out
      metaSync(page_li[P_TITLE], page_li[P_DESC], lang, cur_out, ext, is_nf)
      navSync(ctxMake(lang, cur_out), page_li[P_FLAGS])
    },
    [initial, swap] = viewBind(main, (to) => go(to)),
    [go, , cacheClear] = initRouter(
      routeParse,
      pageLoad,
      (page_li) => viewLoad(page_li[P_VIEW]),
      (_, mod, page_li, side_li) =>
        swap(mod, page_li, side_li, ctxMake(cur_lang, cur_out))
    )
      .setSkip(skip_li)
      .setKeepScroll(['ui/index'])
      .setHashRoute(offline)
      .setOnStart(() => barStart())
      .setOnSwap(onSwap)
      .setOnError(
        offline ? (_, err) => console.error(err) : (url) => location.assign(url)
      )
      .mount(main)

  onReady?.(() => {
    cacheClear()
    void go(location.pathname + location.search + location.hash, true)
  })

  const [initSearch] = Search(nav_r, document.body, ([, , href]) => go(href))
  initSearch(async (lang, signal) =>
    ((await sideLoad(lang, SIDE_UI_LS, signal)) ?? []).map(([name, desc]) => [
      name,
      desc,
      hrefOf(lang, 'ui/' + name, ext)
    ])
  )

  I18n(nav_r, CODE, document.body, (next_lang) => {
    if (cur_out === '404') {
      cur_lang = next_lang
      return
    }
    const target = hrefOf(next_lang, cur_out, ext)
    go(offline ? target : target + location.search + location.hash)
  })

  if (offline)
    void go(location.hash.slice(1) || hrefOf(cur_lang, 'index'), true)
  else
    void initial(
      [boot_view, '', '', flags, 0, extra],
      ctxMake(cur_lang, cur_out)
    )
}

// The showcase needs no backend. A deployed site passes its full hix URL.
void boot()

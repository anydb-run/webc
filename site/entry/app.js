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
import { COMP_LI } from '@webc.site/catalog'
import dataDriver from '@webc.site/data'
import { $i18n, langDetect, langSet, langWait } from '@webc.site/i18n'
import {
  DOC_COMP_LI,
  FONT_MATH,
  FROM_IDX,
  LANG_LI,
  NAV_LI,
  PFX_FONT,
  PFX_LI,
  ROUTE_LI,
  SITE_AUTHOR,
  SITE_EXT,
  SITE_NAME,
  SITE_URL
} from '@webc.site/meta'
import { absUrl, hrefOf, outNorm } from '../../pkg/site/src/url.js'
import barStart from '../../ui/Bar/_.js'
import { $clear, $toggle } from '../../ui/dom/_.js'
import I18n from '../../ui/I18n/_.js'
import { navBind, navEmit, onNav } from '../../ui/Nav/_.js'
import { navMenuHydrate } from '../../ui/NavMenu/_.js'
import {
  RT_MAIN,
  RT_ON_ERR,
  RT_ON_START,
  RT_ON_SWAP,
  RT_SKIP,
  routeInit
} from '../../ui/router/_.js'
import Search from '../../ui/Search/_.js'
import helper_li from '../helper.js'
import {
  FLAG_MATH,
  FLAG_SUBPAGE,
  P_DESC,
  P_FLAGS,
  P_TITLE,
  P_VIEW,
  SIDE_UI_LS,
  T_KEY_LI,
  VIEW_404,
  VIEW_UI,
  W_EXT,
  W_EXTRA,
  W_FLAGS,
  W_LANG,
  W_ROUTE,
  W_VIEW
} from '../proto.js'
import navLTpl from '../pug/navL.pug'
import viewLoad from '../view/load.js'

const APP_KEY = Symbol.for('webc.app'),
  RELOAD_KEY = Symbol.for('webc.reload'),
  SKIP_LI = ['/_d/', '/_i18n/', '/_site_reload', '/static/', '/c/', '/font/'],
  FROM_LANG = LANG_LI[FROM_IDX] || 'zh',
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
  urlOf = (pfx, key) => {
    if (!key) return ''
    if (
      key.startsWith('http://') ||
      key.startsWith('https://') ||
      key.startsWith('/')
    ) {
      return key
    }
    if (!pfx) return key
    return (pfx.endsWith('/') ? pfx : pfx + '/') + key
  },
  bootRead = () => {
    const el = document.getElementById('W')
    if (!el) return [-1, -1, VIEW_404, SITE_EXT, 0, '']
    try {
      return JSON.parse(el.textContent || '[]')
    } catch {
      return [-1, -1, VIEW_404, SITE_EXT, 0, '']
    }
  },
  metaSync = (title, desc, lang, out, ext, is_nf) => {
    const head = document.head
    if (title) document.title = title
    document.documentElement?.setAttribute('lang', lang)
    document.documentElement?.setAttribute('data-out', is_nf ? '404' : out)
    document.documentElement?.setAttribute('data-ext', ext)
    if (!head) return
    const desc_el = head.querySelector('meta[name="description"]')
    if (desc_el) desc_el.setAttribute('content', desc || '')
    const canon_el = head.querySelector('link[rel="canonical"]')
    if (canon_el && !is_nf) {
      canon_el.setAttribute('href', absUrl(SITE_URL, hrefOf(lang, out, ext)))
    }
  },
  mathEnsure = async (flags) => {
    if (!(flags & FLAG_MATH) || !FONT_MATH) return
    if (document.head?.querySelector('style[data-webc-math]')) return
    const { mathFontEnsure } = await import('../../ui/math/font.js')
    mathFontEnsure(urlOf(PFX_LI[PFX_FONT], FONT_MATH))
  }

if (!globalThis[APP_KEY]) {
  globalThis[APP_KEY] = true

  const [dataPageLoad, sideLoad, dataCacheClear] = dataDriver,
    boot_li = bootRead(),
    boot_lang_idx = boot_li[W_LANG],
    boot_route_idx = boot_li[W_ROUTE],
    boot_view = boot_li[W_VIEW] || VIEW_404,
    ext = boot_li[W_EXT] ?? SITE_EXT,
    boot_extra = boot_li[W_EXTRA] || '',
    main_el = document.querySelector('main.SiteMain'),
    nav_el = document.getElementById('Nav'),
    nav_l = document.getElementById('NavL'),
    nav_r = document.getElementById('NavR'),
    t_li = T_KEY_LI.map(() => ''),
    detect404Lang = () =>
      langDetect(
        LANG_LI,
        FROM_LANG,
        (globalThis.location?.pathname || '/').split('/').filter(Boolean)[0] ||
          ''
      )

  let cur_lang =
      boot_view === VIEW_404
        ? detect404Lang()
        : LANG_LI[boot_lang_idx] ||
          document.documentElement?.getAttribute('lang') ||
          FROM_LANG,
    cur_out =
      boot_view === VIEW_404 ? '404' : ROUTE_LI[boot_route_idx] || 'index',
    cur_menu_el = document.getElementById('NavMenu'),
    un_nav_menu = navMenuHydrate(cur_menu_el, document.body),
    // Compiled navL DOM instance: [patch, unmount] (initialized lazily on first client nav)
    nav_inst = null,
    // SSR initial mount cleanup (unmounted on first client nav, zero SSR hydration)
    un_ssr = null,
    // Active compiled view instance: [view_id, domPatch, mountSync, unmount]
    cur_view = null,
    routerGo = (to) => globalThis.location?.assign?.(to)

  if (boot_view === VIEW_404) {
    document.documentElement?.setAttribute('lang', cur_lang)
  }

  $i18n(
    (
      title,
      brief,
      all,
      install,
      demo,
      doc,
      back_home,
      cat_style,
      cat_js,
      cat_ui,
      cat_doc,
      home,
      nav_doc,
      ui,
      blog,
      about,
      menu,
      toc,
      rss,
      all_tag,
      back_blog
    ) => {
      const next_li = [
        title,
        brief,
        all,
        install,
        demo,
        doc,
        back_home,
        cat_style,
        cat_js,
        cat_ui,
        cat_doc,
        home,
        nav_doc,
        ui,
        blog,
        about,
        menu,
        toc,
        rss,
        all_tag,
        back_blog
      ]
      for (let i = 0; i < next_li.length; ++i) t_li[i] = next_li[i] || ''
    }
  )

  const ctxMake = (lang, out) => [
      lang,
      out,
      ext,
      SITE_NAME,
      SITE_AUTHOR,
      t_li,
      NAV_LI,
      COMP_LI,
      DOC_COMP_LI
    ],
    routeParse = (pathname, hash) => {
      const seg_li = pathname.split('/').filter(Boolean),
        trail = pathname.endsWith('/')
      if (seg_li.length > 0 && LANG_SET.has(seg_li[0])) {
        const lang = seg_li[0],
          out = outPick(seg_li.slice(1).join('/'), trail)
        return [lang, out, hash || '', pathname]
      }
      const out = outPick(seg_li.join('/'), trail),
        canon = hrefOf(cur_lang, out, ext)
      return [cur_lang, out, hash || '', canon]
    },
    langSync = async (lang) => {
      if (lang !== cur_lang) {
        cur_lang = lang
        langSet(lang)
      }
      await langWait(lang, 'site')
      await Promise.resolve()
    },
    pageLoad = async (lang, out, signal) => {
      const [res] = await Promise.all([
        dataPageLoad(lang, out, signal),
        langSync(lang)
      ])
      return res
    },
    // Patch #NavL in place via compiled navL.pug DOM module; re-bind menu only if DOM node changes
    navSync = (lang, out, flags) => {
      if (!nav_l) return
      const is_subpage = Boolean(flags & FLAG_SUBPAGE),
        ctx_li = ctxMake(lang, out)
      if (!nav_inst) {
        un_nav_menu?.()
        un_nav_menu = null
        cur_menu_el = null
        $clear(nav_l)
        const [frag, , patch, un] = navLTpl(
          [is_subpage],
          null,
          ctx_li,
          helper_li
        )
        nav_l.append(frag)
        nav_inst = [patch, un]
      } else {
        nav_inst[0]([is_subpage], null, ctx_li, helper_li)
      }
      const next_menu_el = document.getElementById('NavMenu')
      if (next_menu_el !== cur_menu_el) {
        un_nav_menu?.()
        cur_menu_el = next_menu_el
        un_nav_menu = cur_menu_el
          ? navMenuHydrate(cur_menu_el, document.body)
          : null
      }
    },
    onSwap = async (page_li, _side_li, route_li, is_nf) => {
      const next_lang = route_li[0],
        next_out = is_nf ? '404' : route_li[1],
        flags = page_li[P_FLAGS] || 0
      await langSync(next_lang)
      cur_out = next_out
      await mathEnsure(flags)
      metaSync(
        page_li[P_TITLE],
        page_li[P_DESC],
        next_lang,
        next_out,
        ext,
        is_nf
      )
      navSync(next_lang, next_out, flags)
    },
    // Same view: patch compiled DOM in place; different view or first nav: swap compiled DOM instance
    viewSwap = (el_main, view_mod, page_li, side_li, route_li, is_nf) => {
      const next_view_id = is_nf ? VIEW_404 : page_li[P_VIEW],
        ctx_li = ctxMake(route_li[0], is_nf ? '404' : route_li[1])

      if (un_ssr) {
        un_ssr()
        un_ssr = null
      }

      if (cur_view && cur_view[0] === next_view_id) {
        cur_view[1](page_li, side_li, ctx_li, helper_li)
        cur_view[2](page_li, side_li, ctx_li)
        return
      }

      if (cur_view) {
        cur_view[3]()
        cur_view = null
      }

      $clear(el_main)
      const [tpl, mount] = view_mod,
        [frag, , domPatch, domUn] = tpl(page_li, side_li, ctx_li, helper_li)
      el_main.append(frag)
      const [mountSync, mountUn] = mount(
        el_main,
        page_li,
        side_li,
        ctx_li,
        routerGo
      )
      cur_view = [
        next_view_id,
        domPatch,
        mountSync,
        () => {
          mountUn()
          domUn()
        }
      ]
    }

  if (nav_el) navBind(nav_el, globalThis.window, navEmit)
  onNav((hide) => $toggle(document.documentElement, 'NavHide', hide))
  langSet(cur_lang)

  const [go, , cacheClear] = routeInit(
    routeParse,
    pageLoad,
    (page_li, is_nf) => viewLoad(is_nf ? VIEW_404 : page_li[P_VIEW]),
    viewSwap,
    [
      [RT_MAIN, main_el],
      [RT_SKIP, SKIP_LI],
      [RT_ON_START, barStart],
      [RT_ON_SWAP, onSwap],
      [RT_ON_ERR, (next_url) => globalThis.location?.assign?.(next_url)]
    ]
  )
  routerGo = go

  globalThis[RELOAD_KEY] = () => {
    cacheClear()
    dataCacheClear()
    const loc = globalThis.location
    void go(
      (loc?.pathname || '/') + (loc?.search || '') + (loc?.hash || ''),
      true
    )
  }

  if (nav_r) {
    Search(
      nav_r,
      async (lang) =>
        ((await sideLoad(lang, SIDE_UI_LS)) || []).map(([name, desc]) => [
          name,
          desc,
          hrefOf(lang, 'ui/' + name, ext)
        ]),
      document.body,
      ([, , href]) => {
        if (href) go(href)
      }
    )

    I18n(nav_r, CODE, document.body, (next_lang) => {
      if (cur_out === '404') {
        cur_lang = next_lang
        document.documentElement?.setAttribute('lang', next_lang)
        langSet(next_lang)
        return
      }
      const target = hrefOf(next_lang, cur_out, ext)
      go(target + location.search + location.hash)
    })
  }

  // Initial SSR page: bind interactive hooks directly without template hydration
  if (main_el) {
    const boot_page_li =
      boot_view === VIEW_UI
        ? [VIEW_UI, '', '', boot_li[W_FLAGS] || 0, 0, boot_extra]
        : [boot_view, '', '', boot_li[W_FLAGS] || 0, 0]
    void (async () => {
      const [, mount] = await viewLoad(boot_view),
        [, mountUn] = mount(
          main_el,
          boot_page_li,
          null,
          ctxMake(cur_lang, cur_out),
          go
        )
      un_ssr = mountUn
    })()
  }
}

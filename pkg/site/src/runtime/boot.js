import dataDriver from '@webc.site/data'
import {
  BOOT_LI,
  DEFAULT_IDX,
  LANG_IDX,
  LANG_LI,
  ROUTE_IDX,
  S3,
  SITE_NAME,
  SITE_URL
} from '@webc.site/meta'
import { LANG, langDetect, onLang, setLang } from '@webc.site/ui/$i18n/_.js'
import { headingFocus } from '@webc.site/ui/dom/anchor.js'
import netToast from '@webc.site/ui/Toast/net.js'
import { init as initRouter } from '@webc.site/ui/router/_.js'
import { langDir } from '../helper.js'
import { CTX_T, P_FLAGS, P_TITLE, VIEW_404 } from '../proto.js'
import { hrefOf } from '../url.js'
import { initialRoute, routeParse } from './route.js'
import { mathEnsure, metaSyncMake } from './seo.js'
import viewBind from './view.js'

const OUT_404 = '404'

// Zero-UI-component SPA router, language, SEO and view lifecycle orchestrator
export default (
  viewLoad,
  contextBind,
  { helper, nav, onStart, keep_scroll_li } = {}
) => {
  const default_lang = LANG_LI[DEFAULT_IDX],
    site = { url: SITE_URL, default_lang, name: SITE_NAME },
    [pageLoad, sideLoad, langReady, onReady, skip_li, offline] = dataDriver,
    [boot_out, boot_view, flags, extra] = offline
      ? ['index', 0]
      : initialRoute(
          location.pathname,
          ROUTE_IDX,
          BOOT_LI,
          document.getElementById('Http404Host'),
          document.querySelector('[data-webc-math]')
        ),
    main = document.querySelector('main.SiteMain'),
    metaSync = metaSyncMake(site, LANG_LI, S3)

  let cur_lang = offline
      ? langDetect(LANG_LI, default_lang)
      : boot_view === VIEW_404
        ? langDetect(LANG_LI, default_lang, location.pathname.split('/')[1])
        : document.documentElement.lang,
    cur_out = boot_out,
    ctxMake,
    ready_404 = false

  setLang(cur_lang)
  netToast()
  onLang((lang) => {
    document.documentElement.lang = lang
    document.documentElement.dir = langDir(lang)
    if (cur_out === OUT_404) cur_lang = lang
  })

  const sync404 = (t) => {
    document.title = '404 · ' + (t.title || SITE_NAME)
    nav?.(ctxMake(cur_lang, OUT_404), 0)
  }
  ctxMake = contextBind((t) => {
    if (cur_out !== OUT_404) return
    if (ctxMake) sync404(t)
    else ready_404 = true
  })
  if (ready_404) sync404(ctxMake(cur_lang, OUT_404)[CTX_T])

  const parse = (pathname, hash) =>
      routeParse(LANG_IDX, cur_lang, pathname, hash),
    onSwap = async (page_li, _side_li, [lang, out], is_nf, signal) => {
      const ready = langReady(lang)
      await Promise.all([ready, mathEnsure(page_li[P_FLAGS])])
      if (signal.aborted) return
      if (LANG !== lang) {
        setLang(lang)
        // Context subscribers apply the same cached dictionary asynchronously.
        await ready
        if (signal.aborted) return
      }
      cur_lang = lang
      cur_out = is_nf ? OUT_404 : out
      const ctx_li = ctxMake(lang, cur_out)
      document.title = is_nf
        ? '404 · ' + (ctx_li[CTX_T].title || SITE_NAME)
        : page_li[P_TITLE]
      if (!offline) metaSync(page_li, lang, cur_out)
      nav?.(ctx_li, page_li[P_FLAGS])
    },
    [initial, load, swap] = viewBind(main, viewLoad, (to) => go(to), helper),
    router = initRouter(parse, pageLoad, load, (_, mod, page_li, side_li) => {
      // Patching can leave focus on a reused link far below the new article.
      const paging = document.activeElement?.matches('.Pager > a')
      swap(mod, page_li, side_li, ctxMake(cur_lang, cur_out))
      if (paging) headingFocus(main.querySelector('.DocMain h1'))
    })
      .setSkip(skip_li)
      .setHashRoute(offline)
      .setOnSwap(onSwap)
      .setOnError(
        offline ? (_, err) => console.error(err) : (url) => location.assign(url)
      )

  if (keep_scroll_li?.length) router.setKeepScroll(keep_scroll_li)
  if (onStart) router.setOnStart(onStart)

  const [go, curState, cacheClear] = router.mount(main),
    langSwitch = (next_lang) => {
      if (cur_out === OUT_404) {
        cur_lang = next_lang
        setLang(next_lang)
        nav?.(ctxMake(cur_lang, OUT_404), 0)
        return
      }
      const target = hrefOf(next_lang, cur_out)
      go(offline ? target : target + location.search + location.hash)
    }

  onReady?.(() => {
    cacheClear()
    void go(location.pathname + location.search + location.hash, true)
  })

  if (offline)
    void go(location.hash.slice(1) || hrefOf(cur_lang, 'index'), true)
  else
    // Keep the server-rendered page usable if the first module fails.
    void initial(
      [boot_view, '', '', flags, 0, '', extra],
      ctxMake(cur_lang, cur_out)
    ).catch(console.error)

  return [go, sideLoad, langSwitch, curState, langReady]
}

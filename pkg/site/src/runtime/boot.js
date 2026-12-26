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
import { langDetect, onLang, setLang } from '@webc.site/ui/$i18n/_.js'
import { init as initRouter } from '@webc.site/ui/router/_.js'
import { langDir } from '../helper.js'
import { CTX_T, P_FLAGS, P_TITLE, P_VIEW, VIEW_404 } from '../proto.js'
import { hrefOf } from '../url.js'
import { initialRoute, routeParse } from './route.js'
import { metaSyncMake } from './seo.js'
import viewBind from './view.js'

const OUT_404 = '404'

// Zero-UI-component SPA router, language, SEO and view lifecycle orchestrator
export default (
  viewLoad,
  contextBind,
  { helper, nav, onStart, onMath, keep_scroll_li } = {}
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
      setLang(lang)
      await Promise.all([
        langReady(lang),
        onMath ? onMath(page_li[P_FLAGS]) : null
      ])
      if (signal.aborted) return
      cur_lang = lang
      cur_out = is_nf ? OUT_404 : out
      const ctx_li = ctxMake(lang, cur_out)
      document.title = is_nf
        ? '404 · ' + (ctx_li[CTX_T].title || SITE_NAME)
        : page_li[P_TITLE]
      if (!offline) metaSync(page_li, lang, cur_out)
      nav?.(ctx_li, page_li[P_FLAGS])
    },
    [initial, swap] = viewBind(main, viewLoad, (to) => go(to), helper),
    router = initRouter(
      parse,
      pageLoad,
      (page_li) => viewLoad(page_li[P_VIEW]),
      (_, mod, page_li, side_li) =>
        swap(mod, page_li, side_li, ctxMake(cur_lang, cur_out))
    )
      .setSkip(skip_li)
      .setHashRoute(offline)
      .setOnSwap(onSwap)
      .setOnError(
        offline ? (_, err) => console.error(err) : (url) => location.assign(url)
      )

  if (keep_scroll_li?.length) router.setKeepScroll(keep_scroll_li)
  if (onStart) router.setOnStart(onStart)

  const [go, , cacheClear] = router.mount(main),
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
    void initial(
      [boot_view, '', '', flags, 0, '', extra],
      ctxMake(cur_lang, cur_out)
    )

  return [go, sideLoad, langSwitch]
}

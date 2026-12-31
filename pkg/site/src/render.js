import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import read from '@1-/read'
import { langRead as readDict } from '@webc.site/compile/intl/compile.js'
import cachedLoad from '../../../ui/rx/cache.js'
import svgDataUrl from '@webc.site/compile/svgDataUrl.js'
import { ssrCompileFile } from '@webc.site/pugc/ssr.js'
import default_helper_li from './helper.js'
import {
  FLAG_MATH,
  P_FLAGS,
  P_TITLE,
  P_VIEW,
  SIDE_NONE,
  VIEW_404,
  backIdOf
} from './proto.js'
import { compTuples } from './catalog.js'
import { BOOT_KEY, ERR_SITE_VIEW } from './const.js'
import { pugResolve, pugSearchDirs } from './resolve.js'
import { rssPathOf } from './rss.js'
import { mathLoad } from './ui.js'
import { altHreflangLi } from './url.js'
import { viewPugOf } from './viewSpec.js'
import pageData from './page.js'
import { headHtml, jsonScriptSafe, noIndex } from './seo/head.js'
import contentFile from './seo/content.js'

// The document is build-only. Browser packs contain just the page tuple.
export const PB_PAGE = 0
const PB_DOC = 2,
  rssLiBuild = (conf, dict, lang, page_li) => {
    const site_title = dict.title || conf.name,
      rss_set = new Set()
    for (const page of page_li) {
      if (page.rss && page.source) rss_set.add(page.rss)
    }
    return [...rss_set].map((ch) => [
      site_title + (ch !== 'true' ? ' · ' + ch : '') + ' RSS',
      rssPathOf(lang, ch)
    ])
  },
  helperLoad = async (conf) => {
    const file = join(conf.site_dir, 'helper.js')
    return existsSync(file)
      ? (await import(pathToFileURL(file).href)).default
      : default_helper_li
  }

// Create cached isomorphic Pug renderer shared by SSG build and dev server
export const siteRenderer = async (
  conf,
  route,
  history_map,
  emit,
  lang_map
) => {
  const { lang_li, comp_li, page_li } = route,
    helper_li = await helperLoad(conf),
    comp_tuple_li = compTuples(comp_li),
    pug_cache = new Map(),
    lang_cache = new Map(),
    alt_cache = new WeakMap(),
    pug_dirs = pugSearchDirs(conf.pug_dir),
    pugFn = (rel_pug) => {
      let fn = pug_cache.get(rel_pug)
      if (!fn) {
        fn = ssrCompileFile(
          pugResolve(conf.pug_dir, rel_pug),
          conf.pug_dir,
          undefined,
          pug_dirs
        )
        pug_cache.set(rel_pug, fn)
      }
      return fn
    },
    s3 = conf.mode === 's3',
    wait_svg = s3
      ? svgDataUrl(await read(join(import.meta.dirname, 'svg/wait.svg')))
      : ''
  let math_mod
  const mathGet = () => (math_mod ??= mathLoad(conf.ui_root)),
    alternate = (page) => {
      if (s3) return ''
      if (!alt_cache.has(page))
        alt_cache.set(page, altHreflangLi(conf, lang_li, page.out))
      return alt_cache.get(page)
    },
    langRead = async (lang) => {
      const dict = lang_map
        ? lang_map.get(lang)
        : ((await readDict(join(conf.i18n_dir, lang))) ?? {})
      return [dict, rssLiBuild(conf, dict, lang, page_li)]
    },
    langInfo = (lang) => cachedLoad(lang_cache, lang, langRead),
    data = await pageData(conf, route, history_map, langInfo, emit),
    ctxBuild = (lang, out, t_map) => [
      lang,
      out,
      conf.name,
      conf.author,
      t_map,
      conf.nav_li,
      comp_tuple_li,
      conf.doc_comp
    ],
    contentBuild = async (lang, built_li) => {
      const [dict] = await langInfo(lang),
        docs = []
      for (const built of built_li) if (built[PB_DOC]) docs.push(built[PB_DOC])
      return contentFile(conf, lang, dict, docs)
    },
    assetTpl = pugFn('asset_li.pug'),
    boot_html = s3 ? assetTpl([['/' + BOOT_KEY], [], '', false, wait_svg]) : '',
    importmap =
      !s3 && Object.keys(conf.imports).length
        ? jsonScriptSafe({ imports: conf.imports })
        : '',
    asset_cache = new WeakMap(),
    assetHtml = (pair, view_id = 0) => {
      if (s3) return boot_html
      let by_view = asset_cache.get(pair)
      if (!by_view) {
        by_view = new Map()
        asset_cache.set(pair, by_view)
      }
      if (!by_view.has(view_id)) {
        const [js_li, css_li, view_map] = pair,
          [v_js = [], v_css = []] = view_map?.[view_id] ?? []
        by_view.set(
          view_id,
          assetTpl([
            js_li,
            [...new Set([...conf.css_li, ...css_li, ...v_css])],
            importmap,
            false,
            '',
            v_js
          ])
        )
      }
      return by_view.get(view_id)
    },
    appHtml = async (any_math) =>
      pugFn('_.pug')(
        [
          conf.name,
          '',
          [],
          '',
          any_math
            ? '<style data-webc-math="1">' +
              (await mathGet()).MATH_CSS +
              '</style>'
            : '',
          assetTpl([['./app.js'], [], '', true, '']),
          conf.mode,
          0
        ],
        ['', ''],
        [conf.default_lang, 'index', ''],
        helper_li
      ),
    docHtml = (
      title,
      seo,
      rss_li,
      math,
      assets,
      back,
      main,
      ctx,
      view_id = 0
    ) =>
      pugFn('_.pug')(
        [
          title,
          seo,
          rss_li,
          conf.favicon.theme,
          math,
          assetHtml(assets, view_id),
          conf.mode,
          view_id
        ],
        [pugFn('navL.pug')(back, null, ctx, helper_li), main],
        ctx,
        helper_li
      ),
    // Render full static HTML document from pre-built page_tuple and side_li
    pageHtml = async ([page_tuple, side_li], lang, page, assets) => {
      const [t_li, rss_li] = await langInfo(lang),
        view_id = page_tuple[P_VIEW],
        flags = page_tuple[P_FLAGS],
        view_pug = viewPugOf(view_id)
      if (!view_pug) throw [ERR_SITE_VIEW, view_id]

      let head_math = ''
      if (flags & FLAG_MATH) {
        const { mathHeadHtml } = await mathGet()
        head_math = mathHeadHtml(conf.math_font)
      }

      const { out } = page,
        ctx_li = ctxBuild(lang, out, t_li),
        main_html = pugFn(view_pug)(page_tuple, side_li, ctx_li, helper_li)

      return docHtml(
        page_tuple[P_TITLE],
        headHtml(conf, lang, out, page_tuple, alternate(page)),
        rss_li,
        head_math,
        assets,
        conf.back_li[backIdOf(flags)],
        main_html,
        ctx_li,
        view_id
      )
    },
    // Render static 404.html using isomorphic 404.pug + navL.pug + _.pug
    notFoundPageHtml = async (assets) => {
      const lang = conf.default_lang,
        [t_li, rss_li] = await langInfo(lang),
        site_title = t_li.title || conf.name,
        ctx_li = ctxBuild(lang, '404', t_li),
        page_tuple = [VIEW_404, '404 · ' + site_title, '', 0, SIDE_NONE, ''],
        main_html = pugFn('404.pug')(page_tuple, null, ctx_li, helper_li)

      return docHtml(
        page_tuple[P_TITLE],
        noIndex,
        rss_li,
        '',
        assets,
        conf.back_li[0],
        main_html,
        ctx_li,
        VIEW_404
      )
    }

  return [data, [pageHtml, notFoundPageHtml, contentBuild], appHtml]
}

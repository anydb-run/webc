import { existsSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import read from '@1-/read'
import ntLoad from '@i18n.site/nt/load.js'
import { isDir, isPathIn, posNorm } from '@webc.site/compile/fs.js'
import { ssrCompileFile } from '@webc.site/pugc/ssr.js'
import helper_li from '../../../site/helper.js'
import {
  BACK_NONE,
  BG_POST,
  BP_OUT,
  FLAG_BLOG,
  FLAG_BLOG_IDX,
  FLAG_MATH,
  P_DESC,
  P_FLAGS,
  P_TITLE,
  P_VIEW,
  SB_GROUP,
  SIDE_BLOG,
  SIDE_DOC,
  SIDE_NONE,
  SIDE_UI_LS,
  VIEW_404,
  VIEW_DOC,
  VIEW_HOME,
  VIEW_UI,
  VIEW_UI_LS,
  backIdOf,
  flagsWithBack,
  tDictToLi,
  viewIdOf
} from '../../../site/proto.js'
import { compTuples } from './catalog.js'
import { ERR_SITE_VIEW } from './const.js'
import { faviconHeadHtml } from './favicon.js'
import { rssPathOf } from './rss.js'
import { uiModLoad } from './ui.js'
import { absUrl, altHrefLi, hrefOf } from './url.js'

const VIEW_PUG_LI = [
    '',
    'home.pug',
    'doc.pug',
    'uiLs.pug',
    'ui.pug',
    '404.pug'
  ],
  jsonScriptSafe = (val) => JSON.stringify(val).replaceAll('<', '\\u003c')

// Tuple indices for siteRenderer return: [sideBuild, pageBuild, pageHtml, notFoundPageHtml, clearCache]
export const R_SIDE = 0,
  R_PAGE = 1,
  R_HTML = 2,
  R_404 = 3,
  R_CLEAR = 4,
  // Tuple indices for pageBuild return: [page_li, side_li, extra_li]
  PB_PAGE = 0,
  PB_SIDE = 1,
  PB_EXTRA = 2,
  PE_MD_TITLE = 0,
  PE_BODY = 1,
  PE_MATH = 2,
  PE_HREF = 3,
  PE_CREATED = 4,
  PE_BOOT = 5

const ntDictRead = async (nt_path) => {
    if (!existsSync(nt_path)) return {}
    const raw = ntLoad(await read(nt_path))
    return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {}
  },
  // Count tags across posts, ordered by count desc then first appearance: [[slug, name, count], ...]
  blogTagBuild = (post_li, dict) => {
    const count_map = new Map()
    for (const post of post_li) {
      for (const tag of post[4]) {
        count_map.set(tag, (count_map.get(tag) || 0) + 1)
      }
    }
    return [...count_map.entries()]
      .toSorted((a, b) => b[1] - a[1])
      .map(([tag, count]) => [tag, dict['tag_' + tag] || tag, count])
  },
  // Group posts by year: [[year, [[out, title, date, month_day, tag_li], ...]], ...]
  blogGroupBuild = (post_li) => {
    const sorted_li = post_li.toSorted(
        (a, b) =>
          (b[2] || '').localeCompare(a[2] || '') || b[0].localeCompare(a[0])
      ),
      year_map = new Map()
    for (const item of sorted_li) {
      const yr = (item[2] || '').slice(0, 4)
      let bucket = year_map.get(yr)
      if (!bucket) {
        bucket = []
        year_map.set(yr, bucket)
      }
      bucket.push(item)
    }
    return [...year_map.entries()]
  },
  rssLiBuild = (conf, dict, lang, page_li) => {
    const site_title = dict.title || conf.name,
      rss_set = new Set(page_li.filter((p) => p.rss).map((p) => p.rss))
    return [...rss_set].map((ch) => [
      site_title + (ch !== 'true' ? ' · ' + ch : '') + ' RSS',
      rssPathOf(lang, ch)
    ])
  }

// Create cached isomorphic Pug renderer shared by SSG build and dev server
export const siteRenderer = async (conf) => {
  const pug_cache = new Map(),
    dict_cache = new Map(),
    t_li_cache = new Map(),
    md_cache = new Map(),
    side_cache = new Map(),
    site_idx_cache = new Map(),
    md_mod = await uiModLoad(conf.ui_root, 'markdown/_.js'),
    md_const_mod = await uiModLoad(conf.ui_root, 'markdown/const.js'),
    url_mod = await uiModLoad(conf.ui_root, 'markdown/url.js'),
    pugFn = (rel_pug) => {
      const abs_pug = resolve(conf.pug_dir, rel_pug)
      if (!existsSync(abs_pug)) throw [ERR_SITE_VIEW, abs_pug]
      let fn = pug_cache.get(abs_pug)
      if (!fn) {
        fn = ssrCompileFile(abs_pug, conf.pug_dir)
        pug_cache.set(abs_pug, fn)
      }
      return fn
    }

  let math_mod = null
  const mathGet = async () =>
      (math_mod ??= await uiModLoad(conf.ui_root, 'math/_.js')),
    siteIndexFor = (lang, page_li = [], comp_li = []) => {
      const cached = site_idx_cache.get(lang)
      if (cached) return cached
      const map = new Map()
      for (const p of page_li) {
        if (p.from_file) map.set(p.from_file, p.out)
        const lf = p.langFile?.(lang)
        if (lf) map.set(lf, p.out)
      }
      for (const c of comp_li) {
        map.set(join(conf.ui_root, c.name), 'ui/' + c.name)
      }
      map.set(conf.ui_root, 'ui/index')
      site_idx_cache.set(lang, map)
      return map
    },
    mdHrefResolver = (lang, page, abs_file, page_li, comp_li) => {
      const md_conf = conf.md || {},
        href_base = page?.href_base || md_conf.href_base || '',
        dir_base = page?.dir_base || md_conf.dir_base || href_base,
        img_base = page?.img_base || md_conf.img_base || href_base,
        site_idx = siteIndexFor(lang, page_li, comp_li),
        base_dir = dirname(abs_file)

      return (raw_href, is_img) => {
        if (!raw_href || !url_mod.isRelUrl(raw_href)) return raw_href
        const [rel_path, tail] = url_mod.splitQueryHash(raw_href),
          clean_rel = rel_path.endsWith('/') ? rel_path.slice(0, -1) : rel_path,
          abs_target = resolve(base_dir, clean_rel || '.')

        if (!is_img) {
          if (site_idx.has(abs_target)) {
            return hrefOf(lang, site_idx.get(abs_target), conf.ext) + tail
          }
          const readme_p = join(abs_target, 'README.md')
          if (site_idx.has(readme_p)) {
            return hrefOf(lang, site_idx.get(readme_p), conf.ext) + tail
          }
        }

        const in_cwd = isPathIn(conf.cwd, abs_target)
        if (is_img) {
          if (!img_base) return raw_href
          if (in_cwd) {
            const repo_rel = posNorm(relative(conf.cwd, abs_target))
            return url_mod.urlResolve(img_base, repo_rel + tail)
          }
          return url_mod.urlResolve(img_base, raw_href)
        }

        const is_dir = rel_path.endsWith('/') || isDir(abs_target),
          prefix = is_dir ? dir_base : href_base
        if (!prefix) return raw_href
        if (in_cwd) {
          let repo_rel = posNorm(relative(conf.cwd, abs_target))
          if (is_dir && repo_rel && !repo_rel.endsWith('/')) repo_rel += '/'
          return url_mod.urlResolve(prefix, repo_rel + tail)
        }
        return url_mod.urlResolve(prefix, raw_href)
      }
    },
    langDict = async (lang) => {
      const cached = dict_cache.get(lang)
      if (cached) return cached
      const fb = await ntDictRead(join(conf.i18n_dir, conf.from, '_.nt')),
        cur =
          lang === conf.from
            ? fb
            : await ntDictRead(join(conf.i18n_dir, lang, '_.nt')),
        merged = { ...fb, ...cur }
      dict_cache.set(lang, merged)
      return merged
    },
    langTLi = async (lang) => {
      const cached = t_li_cache.get(lang)
      if (cached) return cached
      const li = tDictToLi(await langDict(lang))
      t_li_cache.set(lang, li)
      return li
    },
    mdParsed = async (
      abs_file,
      strip_h1 = false,
      lang = conf.from,
      page = null,
      page_li = [],
      comp_li = []
    ) => {
      const key =
          lang +
          ':' +
          (strip_h1 ? '1:' : '0:') +
          abs_file +
          ':' +
          (page?.out || ''),
        cached = md_cache.get(key)
      if (cached) return cached

      const raw = await read(abs_file),
        parsed = md_mod.parse(raw),
        ext_blank =
          page?.ext_blank !== undefined
            ? page.ext_blank
            : conf.md?.ext_blank !== false,
        md_conf_li = [
          [md_const_mod.MD_STRIP_H1, strip_h1],
          [md_const_mod.MD_EXT_BLANK, ext_blank],
          [
            md_const_mod.MD_HREF_RESOLVE,
            mdHrefResolver(lang, page, abs_file, page_li, comp_li)
          ]
        ]
      let res
      if (parsed.has_math) {
        const { default: mathml } = await mathGet()
        res = md_mod.toHtml(raw, [
          ...md_conf_li,
          [md_const_mod.MD_MATH_RENDER, mathml]
        ])
      } else {
        res = md_mod.toHtml(raw, md_conf_li)
      }
      // Metadata (tag/date/author/publish) is language-neutral: always read from the source file
      if (page?.from_file && page.from_file !== abs_file) {
        res = {
          ...res,
          meta: md_mod.parse(await read(page.from_file)).meta
        }
      }
      md_cache.set(key, res)
      return res
    },
    // Build cached per-language shared side array for SIDE_DOC / SIDE_BLOG / SIDE_UI_LS
    sideBuild = async (lang, side_id, page_li, comp_li, history_map, ls_li) => {
      if (!side_id) return null
      if (side_id === SIDE_UI_LS) return ls_li || []
      const key = lang + ':' + side_id,
        hit = side_cache.get(key)
      if (hit) return hit

      let data = null
      if (side_id === SIDE_DOC) {
        const src_li = page_li.filter(
          (p) => p.view === 'doc' && p.out.startsWith('doc/')
        )
        data = await Promise.all(
          src_li.map(async (p) => {
            const info = await mdParsed(
              p.fileFor(lang),
              true,
              lang,
              p,
              page_li,
              comp_li
            )
            return [p.out, info.title || p.out.replace(/^doc\//, '')]
          })
        )
      } else if (side_id === SIDE_BLOG) {
        const dict = await langDict(lang),
          rss_li = rssLiBuild(conf, dict, lang, page_li),
          src_li = page_li.filter(
            (p) =>
              p.kind === 'md' && (p.out.startsWith('blog/') || p.rss === 'blog')
          ),
          post_li = await Promise.all(
            src_li.map(async (p) => {
              const info = await mdParsed(
                  p.fileFor(lang),
                  true,
                  lang,
                  p,
                  page_li,
                  comp_li
                ),
                date_raw = String(
                  info.meta?.date || history_map?.get(p.out)?.created || ''
                ),
                date = date_raw.slice(0, 10)
              return [
                p.out,
                info.title || p.out,
                date,
                date.slice(5, 10),
                info.meta.tag_li
              ]
            })
          ),
          tag_li = blogTagBuild(post_li, dict),
          group_li = blogGroupBuild(post_li),
          rss_href =
            rss_li.find((r) => r[1].includes('/blog/'))?.[1] ||
            rss_li[0]?.[1] ||
            ''
        data = [tag_li, group_li, rss_href]
      }

      side_cache.set(key, data)
      return data
    },
    // Build pure array page tuple + side tuple + extra build metadata
    pageBuild = async (
      page,
      lang,
      comp_li,
      page_li_all,
      history_map,
      ls_li
    ) => {
      const dict = await langDict(lang),
        view_id = viewIdOf(page.view) || VIEW_DOC,
        is_blog = page.out.startsWith('blog/') || page.rss === 'blog',
        is_blog_idx = page.out === 'blog/index',
        side_id =
          view_id === VIEW_UI_LS
            ? SIDE_UI_LS
            : is_blog
              ? SIDE_BLOG
              : view_id === VIEW_DOC && page.out.startsWith('doc/')
                ? SIDE_DOC
                : SIDE_NONE,
        side_li = await sideBuild(
          lang,
          side_id,
          page_li_all,
          comp_li,
          history_map,
          ls_li
        )

      let md_res = {
        html: '',
        title: '',
        desc: '',
        toc_li: [],
        meta: {},
        has_math: false
      }
      if (page.kind === 'md') {
        const strip_h1 =
          view_id === VIEW_HOME || view_id === VIEW_DOC || view_id === VIEW_UI
        md_res = await mdParsed(
          page.fileFor(lang),
          strip_h1,
          lang,
          page,
          page_li_all,
          comp_li
        )
      } else if (is_blog_idx && side_li) {
        const latest_out = side_li[SB_GROUP]?.[0]?.[BG_POST]?.[0]?.[BP_OUT],
          src = latest_out && page_li_all.find((p) => p.out === latest_out)
        if (src) {
          md_res = await mdParsed(
            src.fileFor(lang),
            true,
            lang,
            src,
            page_li_all,
            comp_li
          )
        }
      }

      const desc_map = new Map((ls_li || []).map(([n, d]) => [n, d])),
        comp = page.comp_name
          ? comp_li.find((c) => c.name === page.comp_name) || null
          : null,
        site_title = dict.title || conf.name,
        page_title =
          page.out === 'index'
            ? site_title
            : is_blog_idx
              ? (dict.blog || 'Blog') + ' · ' + site_title
              : page.out === 'ui/index'
                ? (dict.all || 'UI') + ' · ' + site_title
                : (comp ? comp.name : md_res.title || page.out) +
                  ' · ' +
                  site_title,
        page_desc =
          md_res.desc ||
          (comp ? desc_map.get(comp.name) : '') ||
          dict.brief ||
          '',
        hist = history_map?.get(page.out) || null,
        flags = flagsWithBack(
          (md_res.has_math ? FLAG_MATH : 0) |
            (is_blog ? FLAG_BLOG : 0) |
            (is_blog_idx ? FLAG_BLOG_IDX : 0),
          page.back_id || 0
        ),
        href = hrefOf(lang, page.out, conf.ext),
        created = hist?.created || String(md_res.meta?.date || '')

      let page_tuple
      if (view_id === VIEW_HOME) {
        page_tuple = [
          VIEW_HOME,
          page_title,
          page_desc,
          flags,
          SIDE_NONE,
          md_res.html
        ]
      } else if (view_id === VIEW_UI_LS) {
        page_tuple = [VIEW_UI_LS, page_title, page_desc, flags, SIDE_UI_LS]
      } else if (view_id === VIEW_UI) {
        const comp_name = comp ? comp.name : page.comp_name || '',
          ui_brief = comp
            ? md_res.title || desc_map.get(comp.name) || ''
            : md_res.desc || ''
        page_tuple = [
          VIEW_UI,
          page_title,
          page_desc,
          flags,
          SIDE_NONE,
          comp_name,
          comp_name,
          ui_brief,
          md_res.html
        ]
      } else {
        const doc_date = (
            md_res.meta?.date
              ? String(md_res.meta.date)
              : hist?.updated || hist?.created
                ? String(hist.updated || hist.created)
                : ''
          ).slice(0, 10),
          doc_author = md_res.meta?.author || conf.author || '',
          toc_tuples = (md_res.toc_li || []).map((item) => [
            item.level,
            item.id,
            item.text
          ])
        page_tuple = [
          VIEW_DOC,
          page_title,
          page_desc,
          flags,
          side_id,
          md_res.title || '',
          doc_date,
          doc_author,
          toc_tuples,
          md_res.html
        ]
      }

      const boot_extra = view_id === VIEW_UI ? page.comp_name || '' : ''
      return [
        page_tuple,
        side_li,
        [
          md_res.title || '',
          md_res.html,
          md_res.has_math,
          href,
          created,
          boot_extra
        ]
      ]
    },
    // Render full static HTML document from pre-built page_tuple and side_li
    // asset_pair: [js_li, css_li]
    pageHtml = async (
      page_tuple,
      side_li,
      extra_li,
      lang,
      lang_idx,
      route_idx,
      out,
      lang_li,
      comp_li,
      page_li_all,
      asset_pair,
      preload_li = [],
      math_font_url = '/font/math.woff2'
    ) => {
      const dict = await langDict(lang),
        t_li = await langTLi(lang),
        view_id = page_tuple[P_VIEW],
        flags = page_tuple[P_FLAGS] || 0,
        view_pug = VIEW_PUG_LI[view_id]
      if (!view_pug) throw [ERR_SITE_VIEW, view_id]

      let head_math = ''
      if (flags & FLAG_MATH) {
        const { mathHeadHtml } = await mathGet()
        head_math = mathHeadHtml(math_font_url || '/font/math.woff2')
      }

      const [js_li = [], css_li = []] = asset_pair || [[], []],
        href = extra_li[PE_HREF],
        canonical = absUrl(conf.url, href),
        alt_li = altHrefLi(conf, lang_li, out).map((a) => [a.lang, a.href]),
        rss_li = rssLiBuild(conf, dict, lang, page_li_all),
        back_entry = conf.back_li?.[backIdOf(flags)] || [BACK_NONE, '', -1],
        ctx_li = [
          lang,
          out,
          conf.ext,
          conf.name,
          conf.author,
          t_li,
          conf.nav_li,
          compTuples(comp_li),
          conf.doc_comp
        ],
        nav_l_html = pugFn('navL.pug')(back_entry, null, ctx_li, helper_li),
        main_html = pugFn(view_pug)(page_tuple, side_li, ctx_li, helper_li),
        head_li = [
          page_tuple[P_TITLE],
          page_tuple[P_DESC],
          canonical,
          alt_li,
          rss_li,
          faviconHeadHtml(conf),
          head_math,
          preload_li,
          [...(conf.css_li || []), ...css_li],
          js_li,
          false
        ],
        boot_li = [
          lang_idx,
          route_idx,
          view_id,
          conf.ext,
          flags,
          extra_li[PE_BOOT] || ''
        ]

      return pugFn('_.pug')(
        head_li,
        [nav_l_html, main_html, jsonScriptSafe(boot_li)],
        ctx_li,
        helper_li
      )
    },
    // Render static 404.html using isomorphic 404.pug + navL.pug + _.pug
    notFoundPageHtml = async (
      lang_li,
      comp_li,
      page_li_all,
      asset_pair,
      preload_li = []
    ) => {
      const [js_li = [], css_li = []] = asset_pair || [[], []],
        lang = conf.from,
        lang_idx = Math.max(0, lang_li.indexOf(lang)),
        dict = await langDict(lang),
        t_li = await langTLi(lang),
        site_title = dict.title || conf.name,
        rss_li = rssLiBuild(conf, dict, lang, page_li_all),
        ctx_li = [
          lang,
          '404',
          conf.ext,
          conf.name,
          conf.author,
          t_li,
          conf.nav_li,
          compTuples(comp_li),
          conf.doc_comp
        ],
        page_tuple = [VIEW_404, '404 · ' + site_title, '', 0, SIDE_NONE],
        nav_l_html = pugFn('navL.pug')(
          [BACK_NONE, '', -1],
          null,
          ctx_li,
          helper_li
        ),
        main_html = pugFn('404.pug')(page_tuple, null, ctx_li, helper_li),
        head_li = [
          '404 · ' + site_title,
          '',
          '',
          [],
          rss_li,
          faviconHeadHtml(conf),
          '',
          preload_li,
          [...(conf.css_li || []), ...css_li],
          js_li,
          true
        ],
        boot_li = [lang_idx, -1, VIEW_404, conf.ext, 0, '']

      return pugFn('_.pug')(
        head_li,
        [nav_l_html, main_html, jsonScriptSafe(boot_li)],
        ctx_li,
        helper_li
      )
    },
    clearCache = () => {
      pug_cache.clear()
      dict_cache.clear()
      t_li_cache.clear()
      md_cache.clear()
      side_cache.clear()
      site_idx_cache.clear()
    }

  return [sideBuild, pageBuild, pageHtml, notFoundPageHtml, clearCache]
}

import { existsSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import read from '@1-/read'
import ntLoad from '@i18n.site/nt/load.js'
import { isDir, isPathIn, posNorm } from '@webc.site/compile/fs.js'
import { isObj } from '@webc.site/compile/type.js'
import { ssrCompileFile } from '@webc.site/pugc/ssr.js'
import helper_li from '../../../site/helper.js'
import {
  BACK_NONE,
  BG_POST,
  BP_DATE,
  BP_OUT,
  BP_TAG,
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
  VIEW_BLOG,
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
import { rssPathOf } from './rss.js'
import { uiModLoad } from './ui.js'
import { absUrl, altHrefLi, hrefOf } from './url.js'

const VIEW_PUG_LI = [
    '',
    'home.pug',
    'doc.pug',
    'blog.pug',
    'uiLs.pug',
    'ui.pug',
    '404.pug'
  ],
  STRIP_H1_SET = new Set([VIEW_HOME, VIEW_DOC, VIEW_BLOG, VIEW_UI]),
  EMPTY_MD = {
    html: '',
    title: '',
    desc: '',
    toc_li: [],
    meta: {},
    has_math: false
  },
  jsonScriptSafe = (val) => JSON.stringify(val).replaceAll('<', '\\u003c')

// Tuple indices for pageBuild return: [page_li, side_li, extra_li]
export const PB_PAGE = 0,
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
    return isObj(raw) ? raw : {}
  },
  tocTuples = (toc_li) =>
    toc_li.map(({ level, id, text }) => [level, id, text]),
  // Resolve YYYY-MM-DD publish date for blog posts from frontmatter or history
  blogDateOf = (meta, hist) =>
    String(meta.date || hist?.created || hist?.updated || '').slice(0, 10),
  sideIdOf = (view_id, out) =>
    view_id === VIEW_UI_LS
      ? SIDE_UI_LS
      : view_id === VIEW_BLOG
        ? SIDE_BLOG
        : view_id === VIEW_DOC && out.startsWith('doc/')
          ? SIDE_DOC
          : SIDE_NONE,
  pageTitleOf = (view_id, is_blog_idx, site_title, dict, title) => {
    if (view_id === VIEW_HOME) return site_title
    if (view_id === VIEW_UI_LS) title = dict.all || dict.ui || 'UI'
    if (is_blog_idx) title = dict.blog || 'Blog'
    return title + ' · ' + site_title
  },
  // Per-view payload builders indexed by VIEW_* ID
  PAYLOAD_LI = [
    null,
    (md_res) => [md_res.html],
    (md_res) => [md_res.title || '', tocTuples(md_res.toc_li), md_res.html],
    (md_res, _page, _comp, _brief, hist, author) => [
      md_res.title || '',
      tocTuples(md_res.toc_li),
      md_res.html,
      blogDateOf(md_res.meta, hist),
      md_res.meta.author || author || ''
    ],
    () => [],
    (md_res, page, comp, brief) => {
      const comp_name = page.comp_name,
        ui_brief = comp ? md_res.title || brief || '' : md_res.desc || ''
      return [comp_name, comp_name, ui_brief, md_res.html]
    }
  ],
  // Count tags across posts, ordered by count desc then first appearance: [[slug, name, count], ...]
  blogTagBuild = (post_li, dict) => {
    const count_map = new Map()
    for (const post of post_li) {
      for (const tag of post[BP_TAG]) {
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
          (b[BP_DATE] || '').localeCompare(a[BP_DATE] || '') ||
          b[BP_OUT].localeCompare(a[BP_OUT])
      ),
      year_map = new Map()
    for (const item of sorted_li) {
      const yr = (item[BP_DATE] || '').slice(0, 4)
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

  const css_base = conf.css_li
  let math_mod = null
  const mathGet = async () =>
      (math_mod ??= await uiModLoad(conf.ui_root, 'math/_.js')),
    siteIndexFor = (lang, page_li, comp_li) => {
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
      const md_conf = conf.md,
        href_base = page.href_base || md_conf.href_base || '',
        dir_base = page.dir_base || md_conf.dir_base || href_base,
        img_base = page.img_base || md_conf.img_base || href_base,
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
    mdParsed = async (page, lang, page_li, comp_li, strip_h1 = true) => {
      const abs_file = page.fileFor(lang),
        key = lang + ':' + (strip_h1 ? '1:' : '0:') + abs_file + ':' + page.out,
        cached = md_cache.get(key)
      if (cached) return cached

      const raw = await read(abs_file),
        options = md_mod
          .mdOptions()
          .setStripH1(strip_h1)
          .setExtBlank(page.ext_blank ?? conf.md.ext_blank)
          .setHrefResolve(
            mdHrefResolver(lang, page, abs_file, page_li, comp_li)
          )
      let res = await md_mod.render(raw, options)
      // Metadata (tag/date/author/publish) is language-neutral: always read from the source file
      if (page.from_file && page.from_file !== abs_file) {
        res = {
          ...res,
          meta: md_mod.parse(await read(page.from_file)).meta
        }
      }
      md_cache.set(key, res)
      return res
    },
    docSideBuild = async (lang, page_li, comp_li) => {
      const src_li = page_li.filter(
        (p) => p.view === 'doc' && p.out.startsWith('doc/')
      )
      return Promise.all(
        src_li.map(async (p) => {
          const info = await mdParsed(p, lang, page_li, comp_li)
          return [p.out, info.title || p.out.replace(/^doc\//, '')]
        })
      )
    },
    blogSideBuild = async (lang, page_li, comp_li, history_map) => {
      const dict = await langDict(lang),
        rss_li = rssLiBuild(conf, dict, lang, page_li),
        src_li = page_li.filter((p) => p.kind === 'md' && p.view === 'blog'),
        post_li = await Promise.all(
          src_li.map(async (p) => {
            const info = await mdParsed(p, lang, page_li, comp_li),
              date = blogDateOf(info.meta, history_map?.get(p.out))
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
      return [tag_li, group_li, rss_href]
    },
    // Build cached per-language shared side array for SIDE_DOC / SIDE_BLOG / SIDE_UI_LS
    sideBuild = async (lang, side_id, page_li, comp_li, history_map, ls_li) => {
      if (!side_id) return null
      if (side_id === SIDE_UI_LS) return ls_li
      const key = lang + ':' + side_id,
        hit = side_cache.get(key)
      if (hit) return hit

      const data =
        side_id === SIDE_DOC
          ? await docSideBuild(lang, page_li, comp_li)
          : side_id === SIDE_BLOG
            ? await blogSideBuild(lang, page_li, comp_li, history_map)
            : null
      side_cache.set(key, data)
      return data
    },
    ctxBuild = (lang, out, t_li, comp_li) => [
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
        is_blog_idx = view_id === VIEW_BLOG && page.kind !== 'md',
        side_id = sideIdOf(view_id, page.out),
        side_li = await sideBuild(
          lang,
          side_id,
          page_li_all,
          comp_li,
          history_map,
          ls_li
        )

      let md_res = EMPTY_MD,
        src_out = page.out
      if (page.kind === 'md') {
        md_res = await mdParsed(
          page,
          lang,
          page_li_all,
          comp_li,
          STRIP_H1_SET.has(view_id)
        )
      } else if (is_blog_idx && side_li) {
        const latest_out = side_li[SB_GROUP]?.[0]?.[BG_POST]?.[0]?.[BP_OUT],
          src = latest_out && page_li_all.find((p) => p.out === latest_out)
        if (src) {
          src_out = src.out
          md_res = await mdParsed(src, lang, page_li_all, comp_li)
        }
      }

      const comp =
          page.comp_name && comp_li.find((c) => c.name === page.comp_name),
        brief = comp && ls_li.find(([name]) => name === comp.name)?.[1],
        site_title = dict.title || conf.name,
        page_title = pageTitleOf(
          view_id,
          is_blog_idx,
          site_title,
          dict,
          comp?.name || md_res.title || page.out
        ),
        page_desc = md_res.desc || brief || dict.brief || '',
        hist = history_map?.get(src_out) || null,
        flags = flagsWithBack(
          (md_res.has_math ? FLAG_MATH : 0) | (is_blog_idx ? FLAG_BLOG_IDX : 0),
          page.back_id || 0
        ),
        href = hrefOf(lang, page.out, conf.ext),
        created = hist?.created || String(md_res.meta.date || ''),
        payloadFn = PAYLOAD_LI[view_id] || PAYLOAD_LI[VIEW_DOC],
        page_tuple = [
          view_id,
          page_title,
          page_desc,
          flags,
          side_id,
          ...payloadFn(md_res, page, comp, brief, hist, conf.author)
        ],
        boot_extra = view_id === VIEW_UI ? page.comp_name || '' : ''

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
    importmap = Object.keys(conf.imports).length
      ? jsonScriptSafe({ imports: conf.imports })
      : '',
    appHtml = async () =>
      pugFn('_.pug')(
        [
          conf.name,
          '',
          '',
          [],
          [],
          '',
          '<style data-webc-math="1">' +
            (await mathGet()).MATH_CSS +
            '</style>',
          [],
          [],
          ['./app.js'],
          false,
          '',
          true
        ],
        ['', '', ''],
        [conf.from, 'index', ''],
        helper_li
      ),
    // Render full static HTML document from pre-built page_tuple and side_li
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
      [js_li, css_li],
      preload_li = [],
      math_font_url = conf.math_font
    ) => {
      const dict = await langDict(lang),
        t_li = await langTLi(lang),
        view_id = page_tuple[P_VIEW],
        flags = page_tuple[P_FLAGS],
        view_pug = VIEW_PUG_LI[view_id]
      if (!view_pug) throw [ERR_SITE_VIEW, view_id]

      let head_math = ''
      if (flags & FLAG_MATH) {
        const { mathHeadHtml } = await mathGet()
        head_math = mathHeadHtml(math_font_url || conf.math_font)
      }

      const href = extra_li[PE_HREF],
        canonical = absUrl(conf.url, href),
        alt_li = altHrefLi(conf, lang_li, out).map((a) => [a.lang, a.href]),
        rss_li = rssLiBuild(conf, dict, lang, page_li_all),
        back_entry = conf.back_li?.[backIdOf(flags)] || [BACK_NONE, '', -1],
        ctx_li = ctxBuild(lang, out, t_li, comp_li),
        nav_l_html = pugFn('navL.pug')(back_entry, null, ctx_li, helper_li),
        main_html = pugFn(view_pug)(page_tuple, side_li, ctx_li, helper_li),
        head_li = [
          page_tuple[P_TITLE],
          page_tuple[P_DESC],
          canonical,
          alt_li,
          rss_li,
          conf.favicon.theme,
          head_math,
          preload_li,
          [...css_base, ...css_li],
          js_li,
          false,
          importmap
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
      [js_li, css_li],
      preload_li = []
    ) => {
      const lang = conf.from,
        lang_idx = Math.max(0, lang_li.indexOf(lang)),
        dict = await langDict(lang),
        t_li = await langTLi(lang),
        site_title = dict.title || conf.name,
        rss_li = rssLiBuild(conf, dict, lang, page_li_all),
        ctx_li = ctxBuild(lang, '404', t_li, comp_li),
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
          conf.favicon.theme,
          '',
          preload_li,
          [...css_base, ...css_li],
          js_li,
          true,
          importmap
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

  return [sideBuild, pageBuild, pageHtml, notFoundPageHtml, clearCache, appHtml]
}

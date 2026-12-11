import { existsSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import pug from 'pug'
import read from '@1-/read'
import ntLoad from '@i18n.site/nt/load.js'
import { isDir, isPathIn, posNorm } from '@webc.site/compile/fs.js'
import { DEFAULT_DOC_COMP_LI, ERR_SITE_PUG } from './const.js'
import { faviconHeadHtml } from './favicon.js'
import { rssPathOf } from './rss.js'
import { uiModLoad } from './ui.js'
import { altHrefLi, absUrl, hrefOf } from './url.js'

const groupComps = (comp_li, desc_map, doc_comp_set) => {
    const style_li = [],
      ui_li = [],
      doc_li = [],
      js_li = []
    for (const c of comp_li) {
      const item = { ...c, brief: desc_map.get(c.name) || '' }
      if (c.kind === 'style') style_li.push(item)
      else if (c.kind === 'js') js_li.push(item)
      else if (doc_comp_set.has(c.name)) doc_li.push(item)
      else ui_li.push(item)
    }
    return [
      ['cat_style', style_li],
      ['cat_ui', ui_li],
      ['cat_doc', doc_li],
      ['cat_js', js_li]
    ]
  },
  ntDictRead = async (nt_path) => {
    if (!existsSync(nt_path)) return {}
    const raw = ntLoad(await read(nt_path))
    return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {}
  },
  matchNavActive = (nav, out) => {
    if (nav.match) return out.startsWith(nav.match)
    const raw_out = nav.href.replace(/^\/+/, '').replace(/\/+$/, '') || 'index'
    if (raw_out === 'index') return out === 'index'
    const base_seg = raw_out.split('/')[0]
    return out === raw_out || out.startsWith(base_seg + '/')
  },
  navBuild = (conf, t, lang, out) =>
    conf.nav_li.map((nav) => {
      const clean = nav.href.replace(/^\/+/, ''),
        nav_out = !clean
          ? 'index'
          : clean.endsWith('/')
            ? clean + 'index'
            : clean
      return {
        key: nav.key,
        out: nav_out,
        label: t[nav.key] || nav.key,
        href: hrefOf(lang, nav_out, conf.ext),
        active: matchNavActive(nav, out)
      }
    }),
  // Count tags across posts, ordered by count desc then first appearance: [[slug, name, count], ...]
  blogTagBuild = (post_li, t = {}) => {
    const count_map = new Map()
    for (const { tag_li } of post_li)
      for (const tag of tag_li)
        count_map.set(tag, (count_map.get(tag) || 0) + 1)
    return [...count_map.entries()]
      .toSorted((a, b) => b[1] - a[1])
      .map(([tag, count]) => [tag, t['tag_' + tag] || tag, count])
  },
  blogGroupBuild = (post_li) => {
    const sorted_li = post_li.toSorted(
        (a, b) =>
          (b.date || '').localeCompare(a.date || '') ||
          b.out.localeCompare(a.out)
      ),
      year_map = new Map()
    for (const item of sorted_li) {
      const yr = item.year || ''
      let bucket = year_map.get(yr)
      if (!bucket) {
        bucket = []
        year_map.set(yr, bucket)
      }
      bucket.push(item)
    }
    return [...year_map.entries()].map(([year, items]) => ({ year, items }))
  }

// Create cached Pug + Markdown + i18n renderer shared across build and dev
export const siteRenderer = async (conf) => {
  const doc_comp_set = new Set(conf.doc_comp || DEFAULT_DOC_COMP_LI),
    pug_cache = new Map(),
    dict_cache = new Map(),
    md_cache = new Map(),
    site_idx_cache = new Map(),
    md_mod = await uiModLoad(conf.ui_root, 'markdown/_.js'),
    md_const_mod = await uiModLoad(conf.ui_root, 'markdown/const.js'),
    url_mod = await uiModLoad(conf.ui_root, 'markdown/url.js')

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
    pugFn = (pug_rel) => {
      const abs_pug = resolve(conf.pug_dir, pug_rel)
      if (!existsSync(abs_pug)) throw [ERR_SITE_PUG, abs_pug]
      let compiled = pug_cache.get(abs_pug)
      if (!compiled) {
        compiled = pug.compileFile(abs_pug, {
          basedir: conf.pug_dir,
          pretty: false
        })
        pug_cache.set(abs_pug, compiled)
      }
      return compiled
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
      if (page?.from_file && page.from_file !== abs_file)
        res = {
          ...res,
          meta: md_mod.parse(await read(page.from_file)).meta
        }
      md_cache.set(key, res)
      return res
    },
    docNavBuild = (page_li, page, lang, comp_li) => {
      const src_li = page_li.filter(
        (p) => p.pug === 'doc.pug' && p.out.startsWith('doc/')
      )
      return Promise.all(
        src_li.map(async (p) => {
          const info = await mdParsed(
            p.fileFor(lang),
            true,
            lang,
            p,
            page_li,
            comp_li
          )
          return {
            out: p.out,
            label: info.title || p.out.replace(/^doc\//, ''),
            href: hrefOf(lang, p.out, conf.ext),
            active: p.out === page.out
          }
        })
      )
    },
    blogDataBuild = async (
      page_li,
      page,
      lang,
      comp_li,
      history_map,
      rss_li,
      t
    ) => {
      const src_li = page_li.filter(
          (p) =>
            p.kind === 'md' && (p.out.startsWith('blog/') || p.rss === 'blog')
        ),
        blog_post_li = await Promise.all(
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
            return {
              out: p.out,
              title: info.title || p.out,
              desc: info.desc || '',
              date,
              year: date.slice(0, 4),
              month_day: date.slice(5, 10),
              tag_li: info.meta.tag_li,
              href: hrefOf(lang, p.out, conf.ext),
              active: p.out === page.out
            }
          })
        )
      return {
        blog_post_li,
        blog_tag_li: blogTagBuild(blog_post_li, t),
        blog_group_li: blogGroupBuild(blog_post_li),
        blog_rss_href:
          rss_li.find((r) => r.href.includes('/blog/'))?.href ||
          rss_li[0]?.href ||
          ''
      }
    },
    clearCache = () => {
      pug_cache.clear()
      dict_cache.clear()
      md_cache.clear()
      site_idx_cache.clear()
    },
    renderPage = async ({
      page,
      lang,
      lang_li,
      comp_li,
      page_li,
      history_map,
      assets,
      ls_li,
      dev_reload = ''
    }) => {
      const t = await langDict(lang),
        href = hrefOf(lang, page.out, conf.ext),
        canonical = absUrl(conf.url, href),
        alt_li = altHrefLi(conf, lang_li, page.out),
        rss_set = new Set(page_li.filter((p) => p.rss).map((p) => p.rss)),
        rss_li = [...rss_set].map((ch) => ({
          title:
            (t.title || conf.name) + (ch !== 'true' ? ' · ' + ch : '') + ' RSS',
          href: rssPathOf(lang, ch)
        })),
        nav_li = navBuild(conf, t, lang, page.out)

      let md_res = {
        html: '',
        title: '',
        desc: '',
        toc_li: [],
        meta: {},
        has_math: false
      }
      if (page.kind === 'md') {
        const md_file = page.fileFor(lang),
          strip_h1 =
            page.pug === 'home.pug' ||
            page.pug === 'doc.pug' ||
            page.pug === 'ui.pug'
        md_res = await mdParsed(md_file, strip_h1, lang, page, page_li, comp_li)
      } else if (page.out === 'blog/index') {
        // Wide screens show list + article, so the index carries the newest post's article (CSS hides it on narrow screens)
        const { blog_group_li } = await blogDataBuild(
            page_li,
            page,
            lang,
            comp_li,
            history_map,
            rss_li,
            t
          ),
          latest = blog_group_li[0]?.items[0],
          src = latest && page_li.find((p) => p.out === latest.out)
        if (src)
          md_res = await mdParsed(
            src.fileFor(lang),
            true,
            lang,
            src,
            page_li,
            comp_li
          )
      }

      let head_math = ''
      if (md_res.has_math) {
        const { mathHeadHtml } = await mathGet()
        head_math = mathHeadHtml(conf.math_font || '/font/math.woff2')
      }

      const desc_map = new Map(ls_li.map(([n, d]) => [n, d])),
        comp = page.comp_name
          ? comp_li.find((c) => c.name === page.comp_name) || null
          : null,
        group_li =
          page.pug === 'uiLs.pug'
            ? groupComps(comp_li, desc_map, doc_comp_set).map(([k, items]) => ({
                key: k,
                label: t[k] || k,
                items: items.map((it) => ({
                  ...it,
                  href: hrefOf(lang, 'ui/' + it.name, conf.ext)
                }))
              }))
            : [],
        is_blog = page.out.startsWith('blog/') || page.rss === 'blog',
        doc_nav_li =
          !is_blog && page.out.startsWith('doc/')
            ? await docNavBuild(page_li, page, lang, comp_li)
            : [],
        { blog_post_li, blog_tag_li, blog_group_li, blog_rss_href } = is_blog
          ? await blogDataBuild(
              page_li,
              page,
              lang,
              comp_li,
              history_map,
              rss_li,
              t
            )
          : {
              blog_post_li: [],
              blog_tag_li: [],
              blog_group_li: [],
              blog_rss_href: ''
            },
        site_title = t.title || conf.name,
        page_title =
          page.out === 'index'
            ? site_title
            : page.out === 'blog/index'
              ? (t.blog || 'Blog') + ' · ' + site_title
              : page.out === 'ui/index'
                ? (t.all || 'UI') + ' · ' + site_title
                : (comp ? comp.name : md_res.title || page.out) +
                  ' · ' +
                  site_title,
        page_desc =
          md_res.desc || (comp ? desc_map.get(comp.name) : '') || t.brief || '',
        is_subpage = page.pug === 'ui.pug',
        blog_index_href = hrefOf(lang, 'blog/index', conf.ext),
        back_href = is_subpage ? hrefOf(lang, 'ui/index', conf.ext) : '',
        hist = history_map?.get(page.out) || null,
        html = pugFn(page.pug)({
          conf,
          lang,
          lang_li,
          t,
          title: page_title,
          desc: page_desc,
          md_title: comp ? comp.name : md_res.title || '',
          md_brief: comp
            ? md_res.title || desc_map.get(comp.name) || ''
            : md_res.desc || '',
          body: md_res.html,
          toc_li: md_res.toc_li,
          meta: md_res.meta,
          out: page.out,
          href,
          canonical,
          alt_li,
          nav_li,
          rss_li,
          css_li: [...(conf.css_li || []), ...(assets.css_li || [])],
          js_li: assets.js_li || [],
          head_favicon: faviconHeadHtml(conf),
          head_math,
          comp_li,
          comp,
          group_li,
          doc_nav_li,
          is_blog,
          blog_group_li,
          blog_post_li,
          blog_tag_li,
          blog_rss_href,
          blog_index_href,
          is_subpage,
          back_href,
          history: hist,
          dev_reload
        })

      return {
        html,
        title: page_title,
        md_title: md_res.title,
        body_html: md_res.html,
        has_math: md_res.has_math,
        href,
        created: hist?.created || String(md_res.meta?.date || '')
      }
    },
    renderNotFound = async ({
      lang_li,
      comp_li,
      page_li,
      assets,
      dev_reload = ''
    }) => {
      const lang = conf.from,
        t = await langDict(lang),
        site_title = t.title || conf.name,
        href = hrefOf(lang, 'index', conf.ext),
        nav_li = navBuild(conf, t, lang, '404'),
        rss_set = new Set(page_li.filter((p) => p.rss).map((p) => p.rss)),
        rss_li = [...rss_set].map((ch) => ({
          title: site_title + (ch !== 'true' ? ' · ' + ch : '') + ' RSS',
          href: rssPathOf(lang, ch)
        }))
      return pugFn(conf.not_found.pug)({
        conf,
        lang,
        lang_li,
        t,
        title: '404 · ' + site_title,
        desc: '',
        out: '404',
        href,
        canonical: '',
        alt_li: [],
        nav_li,
        rss_li,
        css_li: [...(conf.css_li || []), ...(assets.css_li || [])],
        js_li: assets.js_li || [],
        head_favicon: faviconHeadHtml(conf),
        head_math: '',
        comp_li,
        comp: null,
        group_li: [],
        doc_nav_li: [],
        is_blog: false,
        blog_group_li: [],
        blog_post_li: [],
        blog_tag_li: [],
        blog_rss_href: '',
        is_subpage: false,
        back_href: '',
        history: null,
        dev_reload
      })
    }

  return { renderPage, renderNotFound, clearCache }
}

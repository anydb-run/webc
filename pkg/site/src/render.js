import { existsSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import pug from 'pug'
import read from '@1-/read'
import ntLoad from '@i18n.site/nt/load.js'
import { isDir, posNorm } from '@webc.site/compile/fs.js'
import { ERR_SITE_PUG } from './const.js'
import { faviconHeadHtml } from './favicon.js'
import { rssPathOf } from './rss.js'
import { absUrl, hrefOf } from './url.js'

const DOC_COMP_SET = new Set(['Code', 'H1', 'Md', 'O']),
  groupComps = (comp_li, desc_map) => {
    const style_li = [],
      ui_li = [],
      doc_li = [],
      js_li = []
    for (const c of comp_li) {
      const item = { ...c, brief: desc_map.get(c.name) || '' }
      if (c.kind === 'style') style_li.push(item)
      else if (c.kind === 'js') js_li.push(item)
      else if (DOC_COMP_SET.has(c.name)) doc_li.push(item)
      else ui_li.push(item)
    }
    return [
      ['cat_style', style_li],
      ['cat_ui', ui_li],
      ['cat_doc', doc_li],
      ['cat_js', js_li]
    ]
  },
  loadUiMod = async (ui_root, sub) => {
    const local_p = join(ui_root, sub),
      target = existsSync(local_p)
        ? local_p
        : resolve(import.meta.dirname, '../../../ui', sub)
    return import(pathToFileURL(target).href)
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
  blogGroupBuild = (post_li) => {
    const sorted_li = [...post_li].sort(
        (a, b) =>
          (b.date || '').localeCompare(a.date || '') ||
          b.out.localeCompare(a.out)
      ),
      year_map = new Map()
    for (const item of sorted_li) {
      const yr = item.year || ''
      if (!year_map.has(yr)) year_map.set(yr, [])
      year_map.get(yr).push(item)
    }
    return [...year_map.entries()].map(([year, items]) => ({ year, items }))
  }

// Create cached Pug + Markdown + i18n renderer shared across build and dev
export const siteRenderer = async (conf) => {
  const pug_cache = new Map(),
    dict_cache = new Map(),
    md_cache = new Map(),
    site_idx_cache = new Map(),
    md_mod = await loadUiMod(conf.ui_root, 'markdown/_.js'),
    md_const_mod = await loadUiMod(conf.ui_root, 'markdown/const.js'),
    url_mod = await loadUiMod(conf.ui_root, 'markdown/url.js'),
    math_url_path = join(conf.ui_root, 'math', '_.js')

  let math_mod = null
  const mathGet = async () => {
      if (!math_mod) {
        const target = existsSync(math_url_path)
          ? math_url_path
          : resolve(import.meta.dirname, '../../../ui/math/_.js')
        math_mod = await import(pathToFileURL(target).href)
      }
      return math_mod
    },
    siteIndexFor = (lang, page_li = [], comp_li = []) => {
      if (site_idx_cache.has(lang)) return site_idx_cache.get(lang)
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

        const in_cwd =
          abs_target === conf.cwd || abs_target.startsWith(conf.cwd + '/')
        if (is_img) {
          if (!img_base) return raw_href
          if (in_cwd) {
            const repo_rel = posNorm(relative(conf.cwd, abs_target))
            return url_mod.urlResolve(img_base, repo_rel + tail)
          }
          return url_mod.urlResolve(img_base, raw_href)
        }

        const is_dir =
            rel_path.endsWith('/') ||
            (existsSync(abs_target) && isDir(abs_target)),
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
      if (dict_cache.has(lang)) return dict_cache.get(lang)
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
      if (!pug_cache.has(abs_pug)) {
        pug_cache.set(
          abs_pug,
          pug.compileFile(abs_pug, { basedir: conf.pug_dir, pretty: false })
        )
      }
      return pug_cache.get(abs_pug)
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
        (page?.out || '')
      if (md_cache.has(key)) return md_cache.get(key)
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
          [md_const_mod.MD_MATH_RENDER, (tex, block) => mathml(tex, block)]
        ])
      } else {
        res = md_mod.toHtml(raw, md_conf_li)
      }
      md_cache.set(key, res)
      return res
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
        alt_li = [
          ...lang_li.map((l) => ({
            lang: l,
            href: absUrl(conf.url, hrefOf(l, page.out, conf.ext))
          })),
          {
            lang: 'x-default',
            href: absUrl(conf.url, hrefOf(conf.from, page.out, conf.ext))
          }
        ],
        rss_set = new Set(page_li.filter((p) => p.rss).map((p) => p.rss)),
        rss_li = [...rss_set].map((ch) => ({
          title:
            (t.title || conf.name) + (ch !== 'true' ? ' · ' + ch : '') + ' RSS',
          href: rssPathOf(lang, ch)
        })),
        nav_li = conf.nav_li.map((nav) => {
          const clean = nav.href.replace(/^\/+/, ''),
            nav_out = !clean
              ? 'index'
              : clean.endsWith('/')
                ? clean + 'index'
                : clean
          return {
            key: nav.key,
            label: t[nav.key] || nav.key,
            href: hrefOf(lang, nav_out, conf.ext),
            active: matchNavActive(nav, page.out)
          }
        })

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
          is_comp_or_doc = page.pug === 'doc.pug' || page.pug === 'ui.pug'
        md_res = await mdParsed(
          md_file,
          is_comp_or_doc,
          lang,
          page,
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
            ? groupComps(comp_li, desc_map).map(([k, items]) => ({
                key: k,
                label: t[k] || k,
                items: items.map((it) => ({
                  ...it,
                  href: hrefOf(lang, 'ui/' + it.name, conf.ext)
                }))
              }))
            : [],
        is_blog = page.out.startsWith('blog/') || page.rss === 'blog',
        doc_nav_scope =
          !is_blog && page.out.startsWith('doc/')
            ? page_li.filter(
                (p) => p.pug === 'doc.pug' && p.out.startsWith('doc/')
              )
            : [],
        doc_nav_li = await Promise.all(
          doc_nav_scope.map(async (p) => {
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
        ),
        blog_scope = is_blog
          ? page_li.filter((p) => p.out.startsWith('blog/') || p.rss === 'blog')
          : [],
        blog_post_li = await Promise.all(
          blog_scope.map(async (p) => {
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
              href: hrefOf(lang, p.out, conf.ext),
              active: p.out === page.out
            }
          })
        ),
        blog_group_li = is_blog ? blogGroupBuild(blog_post_li) : [],
        blog_rss_href = is_blog
          ? rss_li.find((r) => r.href.includes('/blog/'))?.href ||
            rss_li[0]?.href ||
            ''
          : '',
        site_title = t.title || conf.name,
        page_title =
          page.out === 'index'
            ? site_title
            : page.out === 'ui/index'
              ? (t.all || 'UI') + ' · ' + site_title
              : (comp ? comp.name : md_res.title || page.out) +
                ' · ' +
                site_title,
        page_desc =
          md_res.desc || (comp ? desc_map.get(comp.name) : '') || t.brief || '',
        is_subpage = page.pug === 'ui.pug',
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
          css_li: assets.css_li || [],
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
          blog_rss_href,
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
    }

  return { renderPage, clearCache }
}

import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import pug from 'pug'
import read from '@1-/read'
import ntLoad from '@i18n.site/nt/load.js'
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
    md_mod = await loadUiMod(conf.ui_root, 'markdown/_.js'),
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
    mdParsed = async (abs_file, strip_h1 = false) => {
      const key = (strip_h1 ? '1:' : '0:') + abs_file
      if (md_cache.has(key)) return md_cache.get(key)
      const raw = await read(abs_file),
        parsed = md_mod.parse(raw)
      let res
      if (parsed.has_math) {
        const { default: mathml } = await mathGet()
        res = md_mod.toHtml(raw, {
          strip_h1,
          mathRender: (tex, block) => mathml(tex, block)
        })
      } else {
        res = md_mod.toHtml(raw, { strip_h1 })
      }
      md_cache.set(key, res)
      return res
    },
    clearCache = () => {
      pug_cache.clear()
      dict_cache.clear()
      md_cache.clear()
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
        md_res = await mdParsed(md_file, is_comp_or_doc)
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
            const info = await mdParsed(p.fileFor(lang), true)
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
            const info = await mdParsed(p.fileFor(lang), true),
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

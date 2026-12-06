import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import read from '@1-/read'
import { isDir } from '@webc.site/compile/fs.js'

const LS_PREFIX = '/ls/',
  DOC_PREFIX = '/doc/',
  DEFAULT_FROM = 'zh',
  DEFAULT_UI = 'ui',
  safeSeg = (seg) =>
    Boolean(seg) &&
    !seg.includes('..') &&
    !seg.includes('/') &&
    !seg.includes('\\')

export const DEFAULT_SITE = 'site',
  // Scan component subdirectories under ui root
  siteCompScan = (ui_root) => {
    const abs_root = resolve(ui_root)
    if (!isDir(abs_root)) return []
    const name_li = readdirSync(abs_root, { withFileTypes: true })
      .filter(
        (d) =>
          d.isDirectory() &&
          !d.name.startsWith('.') &&
          !d.name.startsWith('_') &&
          existsSync(join(abs_root, d.name, '_.js'))
      )
      .map((d) => d.name)
      .sort()
    return name_li.map((name) => {
      const dir = join(abs_root, name),
        demo_file = join(dir, 'demo', '_.js'),
        entry_file = join(dir, '_.js'),
        has_demo = existsSync(demo_file),
        has_styl = existsSync(join(dir, '_.styl')),
        entry_src = readFileSync(entry_file, 'utf8'),
        has_default = /\bexport\s+default\b/.test(entry_src),
        kind = !has_styl
          ? 'js'
          : !entry_src.includes('@webc.site/web')
            ? 'style'
            : 'ui'
      return {
        name,
        dir,
        demo_file: has_demo ? demo_file : '',
        kind,
        has_demo,
        has_styl,
        has_default,
        has_i18n: isDir(join(dir, 'i18n'))
      }
    })
  },
  // Collect sorted locale directory names from components and site root
  siteLangScan = (ui_root, site_root, from_lang = DEFAULT_FROM) => {
    const lang_set = new Set([from_lang]),
      collectDir = (i18n_dir) => {
        if (!isDir(i18n_dir)) return
        for (const entry of readdirSync(i18n_dir, { withFileTypes: true })) {
          if (entry.isDirectory() && !entry.name.startsWith('.')) {
            lang_set.add(entry.name)
          }
        }
      }
    for (const comp of siteCompScan(ui_root)) {
      collectDir(join(comp.dir, 'i18n'))
    }
    if (site_root) collectDir(join(resolve(site_root), 'i18n'))
    return [...lang_set].sort()
  },
  // Read localized component README.md with fallback to default language
  docRead = async (comp_dir, lang, from_lang = DEFAULT_FROM) => {
    const primary = join(comp_dir, 'i18n', lang, 'README.md')
    if (existsSync(primary)) return read(primary)
    const fallback = join(comp_dir, 'i18n', from_lang, 'README.md')
    if (existsSync(fallback)) return read(fallback)
    return ''
  },
  // Extract first H1 heading line from markdown as component brief
  briefFromMd = (md, fallback = '') => {
    if (!md) return fallback
    const line = md.split('\n').find((l) => l.trim().startsWith('# '))
    return line?.trim().slice(2).trim() || fallback
  },
  // Build catalog index [[name, brief, has_demo], ...] for a language
  lsBuild = async (ui_root, lang, from_lang = DEFAULT_FROM) => {
    const comp_li = siteCompScan(ui_root),
      out_li = []
    for (const comp of comp_li) {
      const md = await docRead(comp.dir, lang, from_lang)
      out_li.push([comp.name, briefFromMd(md, ''), comp.has_demo ? 1 : 0])
    }
    return out_li
  },
  // Generate @webc.site/catalog module exposing COMP_LI, DEMO_MAP, LANG_LI, FROM_LANG, PKG_NAME, PKG_VER
  catalogCodeGen = (
    ui_root,
    site_root,
    from_lang = DEFAULT_FROM,
    pkg_name = '@webc.site/ui',
    pkg_ver = '0.1.0'
  ) => {
    const comp_li = siteCompScan(ui_root),
      lang_li = siteLangScan(ui_root, site_root, from_lang),
      meta_li = comp_li.map(
        ({ name, kind, has_demo, has_styl, has_default, has_i18n }) => ({
          name,
          kind,
          has_demo,
          has_styl,
          has_default,
          has_i18n
        })
      ),
      demo_entries = comp_li
        .filter((c) => c.has_demo)
        .map(
          ({ name, demo_file }) =>
            '  ' +
            JSON.stringify(name) +
            ': () => import(' +
            JSON.stringify(demo_file) +
            ')'
        )
        .join(',\n')

    return (
      'export const COMP_LI = ' +
      JSON.stringify(meta_li, null, 2) +
      ',\n' +
      '  LANG_LI = ' +
      JSON.stringify(lang_li) +
      ',\n' +
      '  FROM_LANG = ' +
      JSON.stringify(from_lang) +
      ',\n' +
      '  PKG_NAME = ' +
      JSON.stringify(pkg_name) +
      ',\n' +
      '  PKG_VER = ' +
      JSON.stringify(pkg_ver) +
      ',\n' +
      '  DEMO_MAP = {\n' +
      demo_entries +
      '\n}\n'
    )
  },
  // Rsbuild dev middleware serving /ls/<lang>.json and /doc/<Comp>/<lang>.md
  pluginSite = ({
    cwd = process.cwd(),
    ui_dir = DEFAULT_UI,
    from_lang = DEFAULT_FROM
  } = {}) => {
    const ui_root = resolve(cwd, ui_dir)
    return {
      name: 'webc:site-dev',
      setup(api) {
        api.onBeforeStartDevServer(({ server }) => {
          server.middlewares.use(async (req, res, next) => {
            const url_str = req.url || '',
              [pathname] = url_str.split('?')

            if (pathname.startsWith(LS_PREFIX) && pathname.endsWith('.json')) {
              const lang = pathname.slice(LS_PREFIX.length, -5)
              if (!safeSeg(lang)) {
                res.statusCode = 400
                res.end('[]')
                return
              }
              const list = await lsBuild(ui_root, lang, from_lang)
              res.setHeader('Content-Type', 'application/json; charset=utf-8')
              res.end(JSON.stringify(list))
              return
            }

            if (pathname.startsWith(DOC_PREFIX) && pathname.endsWith('.md')) {
              const body = pathname.slice(DOC_PREFIX.length, -3),
                slash = body.lastIndexOf('/')
              if (slash <= 0) {
                next()
                return
              }
              const comp = body.slice(0, slash),
                lang = body.slice(slash + 1)
              if (!safeSeg(comp) || !safeSeg(lang)) {
                res.statusCode = 400
                res.end('')
                return
              }
              const comp_dir = join(ui_root, comp)
              if (!isDir(comp_dir)) {
                res.statusCode = 404
                res.end('')
                return
              }
              const md = await docRead(comp_dir, lang, from_lang)
              if (!md) {
                res.statusCode = 404
                res.end('')
                return
              }
              res.setHeader('Content-Type', 'text/markdown; charset=utf-8')
              res.end(md)
              return
            }

            next()
          })
        })
      }
    }
  }

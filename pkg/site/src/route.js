import { existsSync, readFileSync } from 'node:fs'
import { basename, dirname, relative, resolve } from 'node:path'
import { siteComponents, sourceRead } from './component.js'
import { docOrderLoad, isNameDoc } from './docNav.js'
import { isDir, posNorm } from '@webc.site/compile/fs.js'
import { langScan, walkFiles } from '@webc.site/compile/scan.js'
import {
  FLAG_BLOG_IDX,
  VIEW_BLOG,
  VIEW_DOC,
  VIEW_UI,
  flagsWithBack,
  viewIdOf
} from './proto.js'
import { frontParse } from '../../../ui/markdown/front.js'
import { langRoot, sourcePattern } from './routeSource.js'
import { outNorm } from './url.js'

const substVars = (tpl, vars) => {
    let out = tpl
    for (const [k, v] of Object.entries(vars)) {
      out = out.replaceAll('{' + k + '}', v)
    }
    return out
  },
  isIgnored = (abs_file, rel_from_site, ignore_li) => {
    const base = basename(abs_file)
    return ignore_li.includes(base) || ignore_li.includes(rel_from_site)
  },
  // Cache misses as well as hits until the next dev scan. Releases preflight
  // every page, while optional directory labels fall back to the source.
  textBind = (
    { source, langFile, out },
    lang_set,
    cwd,
    missing_li,
    missing
  ) => {
    const cache = new Map(),
      read = (lang) => {
        if (!lang_set.has(lang)) return
        const file = langFile(lang)
        if (file === source.abs_file) return source.content
        if (existsSync(file)) {
          const raw = readFileSync(file, 'utf8'),
            { body, meta } = frontParse(raw)
          if (body.trim() && (!missing_li || meta.publish)) return raw
        }
        if (missing) {
          source.fallback ??= new Set()
          source.fallback.add(lang)
          missing(out, lang)
          return source.content
        }
        missing_li?.push(
          '[' + lang + '] ' + out + ' → ' + posNorm(relative(cwd, file))
        )
      }
    source.text = (lang) => cache.getOrInsertComputed(lang, read)
  },
  scanRuleFiles = (conf, rule, dev, docs) => {
    const [scan_root, pattern, match] = sourcePattern(
      conf.site_dir,
      rule.src,
      conf.from
    )
    if (!existsSync(scan_root)) return []

    const cand_li =
        scan_root === conf.ui_root &&
        pattern === '{name}/i18n/' + conf.from + '/README.md'
          ? [...docs.keys()]
          : isDir(scan_root)
            ? walkFiles(scan_root)
            : [scan_root],
      out_li = []

    for (const abs_file of cand_li.sort()) {
      const rel = posNorm(relative(conf.site_dir, abs_file))
      if (isIgnored(abs_file, rel, rule.ignore)) continue
      const vars = match(rel)
      if (!vars) continue
      const source = docs.get(abs_file) ?? sourceRead(abs_file),
        draft = !source.meta.publish
      if (draft && !dev) continue

      const raw_out = outNorm(substVars(rule.out, vars)),
        out =
          pattern && raw_out.endsWith('/README')
            ? outNorm(raw_out.slice(0, -7))
            : raw_out,
        tpl = resolve(conf.site_dir, substVars(rule.src, vars))
      out_li.push({
        ...rule,
        out,
        comp_name: vars.name || '',
        draft,
        source,
        langFile: (lang) => tpl.replaceAll('{lang}', lang)
      })
    }
    return out_li
  }

const routeBoot = ({ view, source, back_id, comp_name }) => {
  const id = viewIdOf(view) || VIEW_DOC,
    flags = flagsWithBack(
      id === VIEW_BLOG && !source ? FLAG_BLOG_IDX : 0,
      back_id
    )
  return id === VIEW_UI ? [id, flags, comp_name] : [id, flags]
}

// Discover languages, components, and deterministically sorted canonical pages from site.nt rules
export const routeScan = (conf, missing) => {
  const dev = !conf.mode,
    { use_ui } = conf,
    doc_order = docOrderLoad(conf),
    [comp_li, docs, dict_dir_li] = siteComponents(conf),
    comp_map = new Map(comp_li.map((c) => [c.name, c])),
    lang_dir_set = new Set([conf.i18n_dir, resolve(conf.site_dir, '../i18n')])
  for (const rule of conf.route_li) {
    const dir = langRoot(conf.site_dir, rule.src)
    if (dir) lang_dir_set.add(dir)
  }
  const lang_li = langScan(
      use_ui ? conf.ui_root : '',
      lang_dir_set,
      conf.from,
      comp_li
    ),
    lang_set = new Set(lang_li)
  if (!lang_set.has(conf.default_lang))
    throw new Error(
      'site.nt lang.default is not available: ' + conf.default_lang
    )
  const missing_li = [],
    doc_groups = new Map(),
    page_map = new Map()
  for (const rule of conf.route_li) {
    if (!rule.src) {
      if (!page_map.has(rule.out)) {
        // A component can expose installation and a demo before its guide is published.
        const comp_name = rule.view === 'ui' ? basename(rule.out) : ''
        if (comp_name && !comp_map.has(comp_name)) continue
        page_map.set(rule.out, { ...rule, comp_name, source: null })
      }
      continue
    }

    for (const item of scanRuleFiles(conf, rule, dev, docs)) {
      if (
        item.out.startsWith('doc/') &&
        isNameDoc(item.source.abs_file, item.source.content)
      ) {
        const group_dir = posNorm(dirname(item.out))
        if (!doc_groups.has(group_dir)) {
          textBind(item, lang_set)
          doc_groups.set(group_dir, item)
        }
        continue
      }
      if (page_map.has(item.out)) continue
      if (item.view === 'ui' && item.comp_name) {
        const comp = comp_map.get(item.comp_name)
        if (!comp) continue
        comp.source = item.source
        comp.draft = item.draft
      }
      textBind(item, lang_set, conf.cwd, dev ? undefined : missing_li, missing)
      if (!dev) lang_li.forEach(item.source.text)
      page_map.set(item.out, item)
    }
  }

  if (!dev && missing_li.length)
    throw new Error(
      'Miss Translation (' + missing_li.length + '):\n' + missing_li.join('\n')
    )
  // Keep diagnostics alphabetical. Assign the same indices to routes and packs.
  const { lang_order } = conf,
    rank = (lang) => lang_order.get(lang) ?? lang_order.size,
    page_li = [...page_map.values()].sort((a, b) => a.out.localeCompare(b.out))
  lang_li.sort((a, b) => rank(a) - rank(b))
  for (const page of page_li) page.boot = routeBoot(page)
  return {
    use_ui,
    dict_dir_li,
    lang_li,
    comp_li,
    page_li,
    doc_groups,
    doc_order
  }
}

import { existsSync, readFileSync } from 'node:fs'
import { basename, dirname, relative, resolve } from 'node:path'
import { siteComponents, sourceRead } from './component.js'
import { docOrderLoad, isNameDoc } from './docNav.js'
import { isDir, posNorm } from '@webc.site/compile/fs.js'
import { dirSubList, langScan, walkFiles } from '@webc.site/compile/scan.js'
import {
  FLAG_BLOG_IDX,
  VIEW_BLOG,
  VIEW_DOC,
  VIEW_UI,
  flagsWithBack,
  viewIdOf
} from './proto.js'
import { frontParse } from '../../../ui/markdown/front.js'
import { outNorm } from './url.js'

const substVars = (tpl, vars) => {
    let out = tpl
    for (const [k, v] of Object.entries(vars)) {
      out = out.replaceAll('{' + k + '}', v)
    }
    return out
  },
  matchSegs = (pat_li, real_li, vars) => {
    if (pat_li.length === 0 && real_li.length === 0) return true
    if (pat_li.length === 0) return false
    const pat = pat_li[0]

    if (pat.includes('{path}')) {
      const open = pat.indexOf('{path}'),
        prefix = pat.slice(0, open),
        suffix = pat.slice(open + 6),
        rest_min = pat_li.length - 1
      for (let take = 1; take <= real_li.length - rest_min; ++take) {
        const first = real_li[0],
          last = real_li[take - 1]
        if (prefix && !first.startsWith(prefix)) continue
        if (suffix && !last.endsWith(suffix)) continue
        const seg_li = real_li.slice(0, take).map((s, idx) => {
            let part = s
            if (idx === 0 && prefix) part = part.slice(prefix.length)
            if (idx === take - 1 && suffix) part = part.slice(0, -suffix.length)
            return part
          }),
          joined = seg_li.join('/')
        if (!joined) continue
        vars.path = joined
        if (matchSegs(pat_li.slice(1), real_li.slice(take), vars)) return true
      }
      return false
    }

    if (real_li.length === 0) return false
    const seg = real_li[0]
    if (pat.includes('{name}')) {
      const open = pat.indexOf('{name}'),
        prefix = pat.slice(0, open),
        suffix = pat.slice(open + 6)
      if (prefix && !seg.startsWith(prefix)) return false
      if (suffix && !seg.endsWith(suffix)) return false
      const name = seg.slice(prefix.length, suffix ? -suffix.length : undefined)
      if (!name) return false
      vars.name = name
      return matchSegs(pat_li.slice(1), real_li.slice(1), vars)
    }

    if (pat !== seg) return false
    return matchSegs(pat_li.slice(1), real_li.slice(1), vars)
  },
  isIgnored = (abs_file, rel_from_site, ignore_li) => {
    const base = basename(abs_file)
    return ignore_li.includes(base) || ignore_li.includes(rel_from_site)
  },
  // Validate the entire release before any previous output is removed.
  // In dev mode, load available translations without failing on missing ones.
  sourceLoad = (conf, page, lang_li, missing_li, dev) => {
    const { source, langFile, out } = page
    for (const lang of lang_li) {
      const file = langFile(lang)
      if (file === source.abs_file) {
        source.text.set(lang, source.content)
        continue
      }
      const raw = existsSync(file) ? readFileSync(file, 'utf8') : '',
        { body, meta } = frontParse(raw)
      if (dev) {
        if (body.trim()) source.text.set(lang, raw)
        continue
      }
      if (!body.trim() || !meta.publish) {
        missing_li.push(
          '[' + lang + '] ' + out + ' → ' + posNorm(relative(conf.cwd, file))
        )
        continue
      }
      source.text.set(lang, raw)
    }
  },
  // Load available translations for group label files without failing on missing locales
  groupLoad = (item, lang_li) => {
    const { source, langFile } = item
    for (const lang of lang_li) {
      const file = langFile(lang)
      if (file === source.abs_file) {
        source.text.set(lang, source.content)
        continue
      }
      if (!existsSync(file)) continue
      const raw = readFileSync(file, 'utf8'),
        { body } = frontParse(raw)
      if (body.trim()) source.text.set(lang, raw)
    }
  },
  scanRuleFiles = (conf, rule, dev, docs) => {
    const src_tpl = rule.src.replaceAll('{lang}', conf.from),
      seg_li = posNorm(src_tpl).split('/').filter(Boolean),
      dyn_idx = seg_li.findIndex(
        (s) => s.includes('{name}') || s.includes('{path}')
      ),
      static_li = dyn_idx === -1 ? seg_li : seg_li.slice(0, dyn_idx),
      scan_root = resolve(conf.site_dir, ...static_li)

    if (!existsSync(scan_root)) return []

    const cand_li =
        scan_root === conf.ui_root &&
        seg_li.slice(dyn_idx).join('/') ===
          '{name}/i18n/' + conf.from + '/README.md'
          ? [...docs.keys()]
          : isDir(scan_root)
            ? walkFiles(scan_root)
            : [scan_root],
      out_li = []

    for (const abs_file of cand_li.sort()) {
      const rel = posNorm(relative(conf.site_dir, abs_file))
      if (isIgnored(abs_file, rel, rule.ignore)) continue
      const real_li = rel.split('/').filter(Boolean),
        vars = {}
      if (!matchSegs(seg_li, real_li, vars)) continue
      const source = docs.get(abs_file) ?? sourceRead(abs_file),
        draft = !source.meta.publish
      if (draft && !dev) continue

      const raw_out = outNorm(substVars(rule.out, vars)),
        out =
          dyn_idx !== -1 && raw_out.endsWith('/README')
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
  },
  langScanDocDir = (conf, lang_set) => {
    for (const rule of conf.route_li) {
      if (!rule.src.includes('{lang}')) continue
      const seg_li = posNorm(rule.src).split('/'),
        lang_idx = seg_li.indexOf('{lang}')
      if (lang_idx <= 0) continue
      const parent = resolve(conf.site_dir, ...seg_li.slice(0, lang_idx))
      for (const lang of dirSubList(parent)) lang_set.add(lang)
    }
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
export const routeScan = (conf) => {
  const dev = !conf.mode,
    { use_ui } = conf,
    [comp_li, docs, dict_dir_li] = siteComponents(conf),
    scanned_li = conf.route_li.map((rule) =>
      rule.src ? scanRuleFiles(conf, rule, dev, docs) : null
    ),
    comp_map = new Map(comp_li.map((c) => [c.name, c])),
    extra_i18n_li = [conf.i18n_dir, resolve(conf.site_dir, '../i18n')].filter(
      (dir) => existsSync(dir)
    ),
    lang_set = new Set(
      langScan(use_ui ? conf.ui_root : '', extra_i18n_li, conf.from, comp_li)
    )
  langScanDocDir(conf, lang_set)

  if (!lang_set.has(conf.default_lang))
    throw new Error(
      'site.nt lang.default is not available: ' + conf.default_lang
    )
  const lang_li = [...lang_set].sort(),
    missing_li = [],
    doc_groups = new Map(),
    page_map = new Map()
  for (let i = 0; i < conf.route_li.length; ++i) {
    const rule = conf.route_li[i],
      item_li = scanned_li[i]
    if (!item_li) {
      if (!page_map.has(rule.out)) {
        // A component can expose installation and a demo before its guide is published.
        const comp_name = rule.view === 'ui' ? basename(rule.out) : ''
        if (comp_name && !comp_map.has(comp_name)) continue
        page_map.set(rule.out, { ...rule, comp_name, source: null })
      }
      continue
    }

    for (const item of item_li) {
      if (
        item.out.startsWith('doc/') &&
        isNameDoc(item.source.abs_file, item.source.content)
      ) {
        const group_dir = posNorm(dirname(item.out))
        if (!doc_groups.has(group_dir)) {
          groupLoad(item, lang_li)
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
      sourceLoad(conf, item, lang_li, missing_li, dev)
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
  const doc_order = docOrderLoad(conf)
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

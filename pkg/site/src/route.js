import { existsSync, readFileSync } from 'node:fs'
import { basename, relative, resolve } from 'node:path'
import { isDir, posNorm } from '@webc.site/compile/fs.js'
import {
  compScan,
  dirSubList,
  langScan,
  walkFiles
} from '@webc.site/compile/scan.js'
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
  // Pages whose frontmatter sets `publish: false` are skipped entirely
  isDraft = (abs_file) =>
    !frontParse(readFileSync(abs_file, 'utf8')).meta.publish,
  scanRuleFiles = (conf, rule) => {
    const src_tpl = rule.src.replaceAll('{lang}', conf.from),
      seg_li = posNorm(src_tpl).split('/').filter(Boolean),
      dyn_idx = seg_li.findIndex(
        (s) => s.includes('{name}') || s.includes('{path}')
      ),
      static_li = dyn_idx === -1 ? seg_li : seg_li.slice(0, dyn_idx),
      scan_root = resolve(conf.site_dir, ...static_li)

    if (!existsSync(scan_root)) return []

    const cand_li = isDir(scan_root) ? walkFiles(scan_root) : [scan_root],
      out_li = []

    for (const abs_file of cand_li.sort()) {
      const rel = posNorm(relative(conf.site_dir, abs_file))
      if (isIgnored(abs_file, rel, rule.ignore)) continue
      const real_li = rel.split('/').filter(Boolean),
        vars = {}
      if (!matchSegs(seg_li, real_li, vars)) continue
      if (isDraft(abs_file)) continue
      const out = outNorm(substVars(rule.out, vars)),
        langFile = (lang) =>
          resolve(conf.site_dir, substVars(rule.src, { ...vars, lang }))
      out_li.push({
        kind: 'md',
        out,
        view: rule.view,
        rss: rule.rss,
        back_id: rule.back_id || 0,
        src_tpl: rule.src,
        vars,
        from_file: abs_file,
        comp_name: vars.name || '',
        href_base: rule.href_base || '',
        dir_base: rule.dir_base || '',
        img_base: rule.img_base || '',
        ext_blank: rule.ext_blank,
        langFile,
        fileFor: (lang) => {
          const loc = langFile(lang)
          return existsSync(loc) ? loc : abs_file
        }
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

// Discover languages, components, and deterministically sorted canonical pages from site.nt rules
export const routeScan = (conf) => {
  const comp_li = compScan(conf.ui_root),
    comp_map = new Map(comp_li.map((c) => [c.name, c])),
    lang_set = new Set(
      langScan(
        conf.ui_root,
        [conf.i18n_dir, resolve(conf.site_dir, '../i18n')],
        conf.from,
        comp_li
      )
    )
  langScanDocDir(conf, lang_set)

  const page_map = new Map()
  for (const rule of conf.route_li) {
    if (!rule.src) {
      const out = outNorm(rule.out)
      if (!page_map.has(out)) {
        page_map.set(out, {
          kind: 'virtual',
          out,
          view: rule.view,
          rss: rule.rss,
          back_id: rule.back_id || 0,
          src_tpl: '',
          vars: {},
          from_file: '',
          comp_name: '',
          href_base: rule.href_base || '',
          dir_base: rule.dir_base || '',
          img_base: rule.img_base || '',
          ext_blank: rule.ext_blank,
          langFile: () => '',
          fileFor: () => ''
        })
      }
      continue
    }

    for (const item of scanRuleFiles(conf, rule)) {
      if (
        rule.src.includes('../ui/') &&
        item.comp_name &&
        !comp_map.has(item.comp_name)
      ) {
        continue
      }
      if (!page_map.has(item.out)) page_map.set(item.out, item)
    }
  }

  return {
    lang_li: [...lang_set].sort(),
    comp_li,
    comp_map,
    page_li: [...page_map.values()].sort((a, b) => a.out.localeCompare(b.out))
  }
}

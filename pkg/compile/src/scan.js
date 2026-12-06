import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { isDir } from './fs.js'

const DEFAULT_FROM = 'zh'

// Return sorted subdirectory names under dir ignoring dot-prefixed entries
export const dirSubList = (dir) => {
    const abs = resolve(dir)
    if (!isDir(abs)) return []
    return readdirSync(abs, { withFileTypes: true })
      .filter((d) => d.isDirectory() && !d.name.startsWith('.'))
      .map((d) => d.name)
      .sort()
  },
  // Walk all files under dir recursively, optionally skipping a top-level name
  walkFiles = (dir, skip_name = '') => {
    const abs = resolve(dir)
    if (!isDir(abs)) return []
    const out_li = []
    for (const entry of readdirSync(abs, { withFileTypes: true })) {
      if (skip_name && entry.name === skip_name) continue
      const full = join(abs, entry.name)
      if (entry.isDirectory()) out_li.push(...walkFiles(full))
      else out_li.push(full)
    }
    return out_li
  },
  // Scan component subdirectories under ui root containing _.js
  compScan = (ui_root) => {
    const abs_root = resolve(ui_root),
      name_li = dirSubList(abs_root).filter(
        (name) =>
          !name.startsWith('_') && existsSync(join(abs_root, name, '_.js'))
      )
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
  // Collect sorted locale codes from components under ui_root and any extra roots
  langScan = (ui_root, extra_dir_li = [], from_lang = DEFAULT_FROM) => {
    const lang_set = new Set([from_lang]),
      collectI18n = (i18n_dir) => {
        for (const lang of dirSubList(i18n_dir)) lang_set.add(lang)
      }
    if (ui_root) {
      for (const comp of compScan(ui_root)) collectI18n(join(comp.dir, 'i18n'))
    }
    for (const dir of extra_dir_li) {
      if (!dir) continue
      const abs = resolve(dir)
      collectI18n(isDir(join(abs, 'i18n')) ? join(abs, 'i18n') : abs)
    }
    return [...lang_set].sort()
  }

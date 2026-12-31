import { existsSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { specScan } from './source.js'
import { isDir } from './fs.js'
import { DEFAULT_FROM } from './const.js'

// Return sorted subdirectory names under dir ignoring dot-prefixed entries
export const dirSubList = (dir, links = false) => {
    const abs = resolve(dir)
    if (!isDir(abs)) return []
    return readdirSync(abs, { withFileTypes: true })
      .filter(
        (d) =>
          !d.name.startsWith('.') &&
          (d.isDirectory() ||
            (links && d.isSymbolicLink() && isDir(join(abs, d.name))))
      )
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
  // Checks and locale discovery only need the files, not the module contents.
  compEntries = (ui_root, names = dirSubList(ui_root, true)) => {
    const comp_li = []
    for (const name of names) {
      if (name.startsWith('_')) continue
      const dir = resolve(ui_root, name),
        has_js = existsSync(join(dir, '_.js')),
        has_styl = existsSync(join(dir, '_.styl'))
      if (has_js || has_styl) comp_li.push({ name, dir, has_js, has_styl })
    }
    return comp_li
  },
  compScan = (ui_root, names, scan = specScan) =>
    compEntries(ui_root, names).map((entry) => {
      const { dir, has_js, has_styl } = entry,
        demo_file = join(dir, 'demo', '_.js'),
        has_demo = existsSync(demo_file)
      let has_export = false,
        has_default = false
      if (has_js) [, , has_export, has_default] = scan(join(dir, '_.js'))
      return {
        ...entry,
        demo_file: has_demo ? demo_file : '',
        kind: !has_styl ? 'js' : !has_export ? 'style' : 'ui',
        has_demo,
        has_export,
        has_default
      }
    }),
  // Collect sorted locale codes from components under ui_root and any extra roots
  langScan = (
    ui_root,
    extra_dir_li = [],
    from_lang = DEFAULT_FROM,
    comp_li = null
  ) => {
    const lang_set = new Set([from_lang]),
      collectI18n = (i18n_dir) => {
        for (const lang of dirSubList(i18n_dir)) lang_set.add(lang)
      }
    if (ui_root) {
      for (const comp of comp_li ?? compEntries(ui_root)) {
        collectI18n(join(comp.dir, 'i18n'))
      }
    }
    for (const dir of extra_dir_li) {
      if (!dir) continue
      const abs = resolve(dir)
      collectI18n(isDir(join(abs, 'i18n')) ? join(abs, 'i18n') : abs)
    }
    return [...lang_set].sort()
  }

import { existsSync, readdirSync } from 'node:fs'
import { basename, join, relative, resolve } from 'node:path'
import read from '@1-/read'
import { ESC_INLINE } from '@i18n.site/bfmt/esc.js'
import { varLi } from '@i18n.site/bfmt/parse.js'
import { toJs } from '@i18n.site/bfmt/toJs.js'
import ntLoad from '@i18n.site/nt/load.js'
import {
  ERR_NT_EMPTY,
  ERR_NT_KEY,
  ERR_NT_MULTI,
  ERR_NT_NESTED,
  IDENT_RE,
  MODE_DEV,
  MODE_PROD
} from './const.js'
import { isDir, posNorm, realDir, sha } from './fs.js'
import { dirSubList } from './scan.js'

const SKIP_DIR = new Set(['node_modules', '.git', 'dist', '.cache', 'target']),
  COMP_FILE = '_.nt',
  DEFAULT_FROM = 'zh',
  DEFAULT_SUFFIX = '.js',
  ntDirScan = (root_dir, include_demo = false, demo_only = false) => {
    const out_li = [],
      walk = (dir, in_demo = false) => {
        if (isDir(join(dir, 'i18n')) && (!demo_only || in_demo)) {
          out_li.push(dir)
        }
        for (const entry of readdirSync(dir, { withFileTypes: true })) {
          if (!entry.isDirectory()) continue
          const { name } = entry
          if (name.startsWith('.') || SKIP_DIR.has(name)) continue
          if (!include_demo && !demo_only && name === 'demo') continue
          walk(join(dir, name), in_demo || name === 'demo')
        }
      }
    if (isDir(root_dir)) walk(root_dir, basename(root_dir) === 'demo')
    return out_li
  },
  // Collect unique component directories across dir_li normalized relative to base_dir
  ntDirCollect = (dir_li, base_dir, include_demo, demo_only = false) => {
    const comp_set = new Set()
    for (const dir of dir_li) {
      const abs_dir = realDir(resolve(base_dir, dir))
      for (const comp_dir of ntDirScan(
        abs_dir,
        include_demo || String(dir).endsWith('/demo'),
        demo_only
      )) {
        comp_set.add(realDir(comp_dir))
      }
    }
    return [...comp_set].sort((a, b) =>
      posNorm(relative(base_dir, a)).localeCompare(
        posNorm(relative(base_dir, b))
      )
    )
  },
  // Read single-level key/value pairs from <lang_dir>/_.nt and reject nested dicts
  langRead = async (lang_dir) => {
    for (const file of readdirSync(lang_dir)) {
      if (file.endsWith('.nt') && file !== COMP_FILE) {
        throw [ERR_NT_MULTI, lang_dir, file]
      }
    }
    const nt_path = join(lang_dir, COMP_FILE)
    if (!existsSync(nt_path)) return null
    const raw = ntLoad(await read(nt_path))
    if (raw === null) return {}
    if (typeof raw !== 'object' || Array.isArray(raw)) {
      throw [ERR_NT_NESTED, nt_path, 'root']
    }
    for (const [key, val] of Object.entries(raw)) {
      if (!IDENT_RE.test(key)) throw [ERR_NT_KEY, nt_path, key]
      if (typeof val === 'string') continue
      if (Array.isArray(val) && val.every((item) => typeof item === 'string')) {
        continue
      }
      throw [ERR_NT_NESTED, nt_path, key]
    }
    return raw
  },
  // Parse fallback language entries into ordered slot metadata
  fbBuild = (fb_dict) =>
    Object.entries(fb_dict).map(([key, raw_val]) => {
      if (Array.isArray(raw_val)) {
        const var_set = new Set()
        for (const item of raw_val) {
          for (const v of varLi(item)) var_set.add(v)
        }
        return { key, raw_val, var_li: [...var_set] }
      }
      return { key, raw_val, var_li: varLi(raw_val) }
    }),
  compileEntry = (val, var_li) => {
    if (Array.isArray(val)) {
      let has_esc = false
      const out_li = val.map((item) => {
        const [compiled, esc] = toJs(item, var_li)
        if (esc) has_esc = true
        return compiled
      })
      return ['[' + out_li.join(',') + ']', has_esc]
    }
    return toJs(val, var_li)
  },
  compileCompLang = (fb_li, lang_dict, lang, comp_key, diag_li) => {
    const out_li = []
    let has_esc = false
    for (const fb_meta of fb_li) {
      const has_key = lang_dict && Object.hasOwn(lang_dict, fb_meta.key),
        raw_val = has_key ? lang_dict[fb_meta.key] : fb_meta.raw_val
      if (!has_key) {
        diag_li.push(
          lang +
            ': ' +
            comp_key +
            '.' +
            fb_meta.key +
            ' missing, filled from fallback'
        )
      }
      const [compiled, esc] = compileEntry(raw_val, fb_meta.var_li)
      if (esc) has_esc = true
      out_li.push(compiled)
    }
    return ['[' + out_li.join(',') + ']', has_esc]
  },
  wrapWebModule = (body, has_esc) =>
    (has_esc ? ESC_INLINE + ';' : '') + 'export default ' + body

// Scan component i18n/<lang>/_.nt dictionaries and compile Web ESM language bundles
export const compileNt = async ({
    dir_li,
    cwd = process.cwd(),
    from_lang = DEFAULT_FROM,
    mode = MODE_PROD,
    suffix = DEFAULT_SUFFIX,
    include_demo = false,
    demo_only = false,
    allow_empty = false
  }) => {
    const base_dir = realDir(cwd),
      comp_dir_li = ntDirCollect(dir_li, base_dir, include_demo, demo_only),
      manifest = {},
      diag_li = [],
      lang_set = new Set([from_lang]),
      comp_meta_li = []

    for (const comp_dir of comp_dir_li) {
      const i18n_dir = join(comp_dir, 'i18n'),
        from_dir = join(i18n_dir, from_lang)
      if (!isDir(from_dir)) continue
      const fb_dict = await langRead(from_dir)
      if (!fb_dict) continue

      const comp_key = posNorm(relative(base_dir, comp_dir)),
        fb_li = fbBuild(fb_dict),
        keys = {}
      fb_li.forEach(({ key }, k) => (keys[key] = k))

      const lang_map = new Map()
      for (const lang of dirSubList(i18n_dir)) {
        const dict = await langRead(join(i18n_dir, lang))
        if (!dict) continue
        lang_set.add(lang)
        lang_map.set(lang, dict)
      }

      manifest[comp_key] = {
        id: comp_meta_li.length,
        keys,
        lang_li: [...lang_map.keys()].sort()
      }
      comp_meta_li.push({ comp_key, fb_li, lang_map })
    }

    if (comp_meta_li.length === 0) {
      if (allow_empty) return { manifest, asset_li: [], diag_li }
      throw [ERR_NT_EMPTY, dir_li]
    }

    const lang_li = [...lang_set].sort(),
      asset_li = []

    if (mode === MODE_DEV) {
      for (const { comp_key, fb_li, lang_map } of comp_meta_li) {
        const iter_li = demo_only ? [...lang_map.keys()].sort() : lang_li
        for (const lang of iter_li) {
          const [compiled, has_esc] = compileCompLang(
              fb_li,
              lang_map.get(lang),
              lang,
              comp_key,
              diag_li
            ),
            code = wrapWebModule(compiled, has_esc)
          asset_li.push({
            lang,
            comp_key,
            filename: comp_key + '/' + lang + '.js',
            code
          })
        }
      }
      return { manifest, asset_li, diag_li }
    }

    for (const lang of lang_li) {
      let has_esc = false
      const bucket_li = comp_meta_li.map(({ comp_key, fb_li, lang_map }) => {
          const [compiled, esc] = compileCompLang(
            fb_li,
            lang_map.get(lang),
            lang,
            comp_key,
            diag_li
          )
          if (esc) has_esc = true
          return compiled
        }),
        code = wrapWebModule('[' + bucket_li.join(',') + ']', has_esc),
        hash = sha(code)
      asset_li.push({ lang, filename: hash + suffix, code })
    }

    return { manifest, asset_li, diag_li }
  },
  // Validate single-level _.nt and bfmt slot syntax before translation
  checkNt = async ({
    dir_li = ['ui'],
    cwd = process.cwd(),
    from_lang = '',
    include_demo = true
  } = {}) => {
    const base = realDir(cwd),
      comp_dir_li = ntDirCollect(dir_li, base, include_demo, false)

    for (const comp_dir of comp_dir_li) {
      const i18n_dir = join(comp_dir, 'i18n')
      if (from_lang) {
        const lang_dir = join(i18n_dir, from_lang)
        if (!isDir(lang_dir)) continue
        const dict = await langRead(lang_dir)
        if (dict) fbBuild(dict)
        continue
      }
      for (const lang of dirSubList(i18n_dir)) {
        const dict = await langRead(join(i18n_dir, lang))
        if (dict) fbBuild(dict)
      }
    }
  }

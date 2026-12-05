import { createHash } from 'node:crypto'
import { existsSync, readdirSync, realpathSync, statSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import read from '@1-/read'
import { ESC_INLINE } from '@i18n.site/bfmt/esc.js'
import { varLi } from '@i18n.site/bfmt/parse.js'
import { toJs, toLynx } from '@i18n.site/bfmt/toJs.js'
import ntLoad from '@i18n.site/nt/load.js'
import {
  ERR_NT_EMPTY,
  ERR_NT_KEY,
  ERR_NT_MULTI,
  ERR_NT_NESTED,
  IDENT_RE,
  MODE_DEV,
  MODE_PROD,
  TARGET_LYNX,
  TARGET_WEB
} from './const.js'

const SKIP_DIR = new Set(['node_modules', '.git', 'dist', '.cache', 'target']),
  COMP_FILE = '_.nt',
  DEFAULT_FROM = 'zh',
  DEFAULT_SUFFIX = '.js',
  HASH_LEN = 12,
  posNorm = (path_str) => path_str.replaceAll('\\', '/') || '.',
  // Canonicalize symlinked directories (e.g. /var -> /private/var on macOS)
  realDir = (path_str) => {
    const abs = resolve(path_str)
    try {
      return realpathSync(abs)
    } catch {
      return abs
    }
  },
  isDir = (path_str) =>
    existsSync(path_str) && statSync(path_str).isDirectory(),
  compScan = (root_dir, include_demo = false) => {
    const out_li = [],
      walk = (dir) => {
        if (isDir(join(dir, 'i18n'))) out_li.push(dir)
        for (const entry of readdirSync(dir, { withFileTypes: true })) {
          if (!entry.isDirectory()) continue
          const { name } = entry
          if (name.startsWith('.') || SKIP_DIR.has(name)) continue
          if (!include_demo && name === 'demo') continue
          walk(join(dir, name))
        }
      }
    if (isDir(root_dir)) walk(root_dir)
    return out_li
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
        const var_li = []
        for (const item of raw_val) {
          for (const v of varLi(item)) {
            if (!var_li.includes(v)) var_li.push(v)
          }
        }
        return { key, raw_val, var_li }
      }
      return { key, raw_val, var_li: varLi(raw_val) }
    }),
  compileEntry = (val, var_li, target) => {
    const compileItem = (item) =>
      target === TARGET_LYNX ? toLynx(item, var_li) : toJs(item, var_li)
    if (Array.isArray(val)) {
      let has_esc = false
      const out_li = val.map((item) => {
        const [compiled, esc] = compileItem(item)
        if (esc) has_esc = true
        return compiled
      })
      return [
        target === TARGET_LYNX ? out_li : '[' + out_li.join(',') + ']',
        has_esc
      ]
    }
    const [compiled, has_esc] = compileItem(val)
    return [compiled, has_esc]
  },
  compileCompLang = (fb_li, lang_dict, lang, comp_key, target, diag_li) => {
    const out_li = []
    let has_esc = false
    for (let i = 0; i < fb_li.length; ++i) {
      const fb_meta = fb_li[i],
        has_key = lang_dict && Object.hasOwn(lang_dict, fb_meta.key),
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
      const [compiled, esc] = compileEntry(raw_val, fb_meta.var_li, target)
      if (esc) has_esc = true
      out_li.push(compiled)
    }
    return [
      target === TARGET_LYNX ? out_li : '[' + out_li.join(',') + ']',
      has_esc
    ]
  },
  wrapWebModule = (body, has_esc) =>
    (has_esc ? ESC_INLINE + ';' : '') + 'export default ' + body

// Scan component i18n/<lang>/_.nt dictionaries and compile Web ESM or Lynx JSON bundles
export const compileNt = async ({
  dir_li,
  cwd = process.cwd(),
  from_lang = DEFAULT_FROM,
  target = TARGET_WEB,
  mode = MODE_PROD,
  suffix = DEFAULT_SUFFIX,
  include_demo = false
}) => {
  const base_dir = realDir(cwd),
    comp_set = new Set()

  for (const dir of dir_li) {
    const abs_dir = realDir(resolve(base_dir, dir))
    for (const comp_dir of compScan(
      abs_dir,
      include_demo || dir.endsWith('/demo')
    )) {
      comp_set.add(comp_dir)
    }
  }

  const comp_dir_li = [...comp_set].sort((a, b) =>
      posNorm(relative(base_dir, a)).localeCompare(
        posNorm(relative(base_dir, b))
      )
    ),
    manifest = {},
    diag_li = [],
    lang_set = new Set([from_lang]),
    comp_meta_li = []

  for (let i = 0; i < comp_dir_li.length; ++i) {
    const comp_dir = comp_dir_li[i],
      i18n_dir = join(comp_dir, 'i18n'),
      from_dir = join(i18n_dir, from_lang)
    if (!isDir(from_dir)) continue
    const fb_dict = await langRead(from_dir)
    if (!fb_dict) continue

    const comp_key = posNorm(relative(base_dir, comp_dir)),
      fb_li = fbBuild(fb_dict),
      keys = {}
    for (let k = 0; k < fb_li.length; ++k) keys[fb_li[k].key] = k

    const lang_map = new Map()
    for (const entry of readdirSync(i18n_dir, { withFileTypes: true })) {
      if (!entry.isDirectory() || entry.name.startsWith('.')) continue
      const dict = await langRead(join(i18n_dir, entry.name))
      if (!dict) continue
      lang_set.add(entry.name)
      lang_map.set(entry.name, dict)
    }

    manifest[comp_key] = { id: comp_meta_li.length, keys }
    comp_meta_li.push({ comp_key, fb_li, lang_map })
  }

  if (comp_meta_li.length === 0) throw [ERR_NT_EMPTY, dir_li]

  const lang_li = [...lang_set].sort(),
    asset_li = []

  if (mode === MODE_DEV) {
    for (const { comp_key, fb_li, lang_map } of comp_meta_li) {
      for (const lang of lang_li) {
        const [compiled, has_esc] = compileCompLang(
            fb_li,
            lang_map.get(lang),
            lang,
            comp_key,
            target,
            diag_li
          ),
          code =
            target === TARGET_LYNX
              ? JSON.stringify(compiled)
              : wrapWebModule(compiled, has_esc)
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
          target,
          diag_li
        )
        if (esc) has_esc = true
        return compiled
      }),
      code =
        target === TARGET_LYNX
          ? JSON.stringify(bucket_li)
          : wrapWebModule('[' + bucket_li.join(',') + ']', has_esc),
      hash = createHash('sha256')
        .update(code)
        .digest('base64url')
        .slice(0, HASH_LEN)
    asset_li.push({ lang, filename: hash + suffix, code })
  }

  return { manifest, asset_li, diag_li }
}

// Validate single-level _.nt and bfmt slot syntax before translation
export const checkNt = async ({
  dir_li = ['ui'],
  cwd = process.cwd(),
  from_lang = '',
  include_demo = true
} = {}) => {
  const base = resolve(cwd),
    seen = new Set()

  for (let i = 0; i < dir_li.length; ++i) {
    const root = resolve(base, dir_li[i]),
      cand_li = compScan(root, include_demo)
    for (let j = 0; j < cand_li.length; ++j) {
      const comp_dir = realDir(cand_li[j])
      if (seen.has(comp_dir)) continue
      seen.add(comp_dir)

      const i18n_dir = join(comp_dir, 'i18n')
      if (from_lang) {
        const lang_dir = join(i18n_dir, from_lang)
        if (!isDir(lang_dir)) continue
        const dict = await langRead(lang_dir)
        if (dict) fbBuild(dict)
        continue
      }
      for (const entry of readdirSync(i18n_dir, { withFileTypes: true })) {
        if (!entry.isDirectory() || entry.name.startsWith('.')) continue
        const dict = await langRead(join(i18n_dir, entry.name))
        if (dict) fbBuild(dict)
      }
    }
  }
}

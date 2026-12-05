import { createHash } from 'node:crypto'
import { existsSync, readdirSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join, relative, resolve } from 'node:path'
import read from '@1-/read'
import ntLoad from '@i18n.site/nt/load.js'
import { tplAlign, tplJs, tplLynx, tplScan } from './bfmt.js'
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
  nativeNtLoad = () => {
    const req = createRequire(import.meta.url),
      target = process.env.WEBC_NT_NAPI || '@i18n.site/nt-js'
    try {
      const mod = req(target)
      return typeof mod?.compileNt === 'function' ? mod.compileNt : null
    } catch {
      return null
    }
  },
  posNorm = (path_str) => path_str.replaceAll('\\', '/') || '.',
  hashOf = (text) =>
    createHash('sha256').update(text).digest('base64url').slice(0, HASH_LEN),
  isDir = (path_str) =>
    existsSync(path_str) && statSync(path_str).isDirectory(),
  compScan = (root_dir, include_demo = false) => {
    const out_li = [],
      walk = (dir) => {
        const i18n_dir = join(dir, 'i18n')
        if (isDir(i18n_dir)) out_li.push(dir)
        for (const entry of readdirSync(dir, { withFileTypes: true })) {
          if (!entry.isDirectory()) continue
          const name = entry.name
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
    const file_li = readdirSync(lang_dir).filter((f) => f.endsWith('.nt'))
    for (const file of file_li) {
      if (file !== COMP_FILE) throw [ERR_NT_MULTI, lang_dir, file]
    }
    const nt_path = join(lang_dir, COMP_FILE)
    if (!existsSync(nt_path)) return null
    const raw = ntLoad(await read(nt_path))
    if (raw === null) return {}
    if (typeof raw !== 'object' || Array.isArray(raw)) {
      throw [ERR_NT_NESTED, nt_path, 'root']
    }
    const entries = Object.entries(raw)
    for (const [key, val] of entries) {
      if (!IDENT_RE.test(key)) throw [ERR_NT_KEY, nt_path, key]
      if (typeof val === 'string') continue
      if (Array.isArray(val) && val.every((item) => typeof item === 'string')) {
        continue
      }
      throw [ERR_NT_NESTED, nt_path, key]
    }
    return raw
  },
  compileEntry = (val, fb_meta, target) => {
    if (Array.isArray(val)) {
      const code_li = val.map((item) => {
        const { seg_li } = tplAlign(item, fb_meta.var_li)
        return target === TARGET_LYNX
          ? tplLynx(seg_li, fb_meta.var_li)
          : tplJs(seg_li, fb_meta.var_li)
      })
      return target === TARGET_LYNX ? code_li : '[' + code_li.join(',') + ']'
    }
    const { seg_li } = tplAlign(val, fb_meta.var_li)
    return target === TARGET_LYNX
      ? tplLynx(seg_li, fb_meta.var_li)
      : tplJs(seg_li, fb_meta.var_li)
  },
  compileCompLang = (fb_li, lang_dict, lang, comp_key, target, diag_li) => {
    const out_li = []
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
      out_li.push(compileEntry(raw_val, fb_meta, target))
    }
    return target === TARGET_LYNX ? out_li : '[' + out_li.join(',') + ']'
  },
  // Parse fallback language entries into ordered slot metadata
  fbBuild = (fb_dict) =>
    Object.entries(fb_dict).map(([key, raw_val]) => {
      if (Array.isArray(raw_val)) {
        const var_li = []
        for (const item of raw_val) {
          const scanned = tplScan(item)
          for (const v of scanned.var_li) {
            if (!var_li.includes(v)) var_li.push(v)
          }
        }
        return { key, raw_val, var_li }
      }
      const { var_li } = tplScan(raw_val)
      return { key, raw_val, var_li }
    })

export const compileNtJs = async ({
    dir_li,
    cwd = process.cwd(),
    from_lang = DEFAULT_FROM,
    target = TARGET_WEB,
    mode = MODE_PROD,
    suffix = DEFAULT_SUFFIX,
    include_demo = false
  }) => {
    const base_dir = resolve(cwd),
      comp_set = new Set()

    for (const dir of dir_li) {
      const abs_dir = resolve(base_dir, dir)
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

      const comp_id = comp_meta_li.length
      manifest[comp_key] = { id: comp_id, keys }
      comp_meta_li.push({ comp_id, comp_key, fb_li, lang_map })
    }

    if (comp_meta_li.length === 0) throw [ERR_NT_EMPTY, dir_li]

    const lang_li = [...lang_set].sort(),
      asset_li = []

    if (mode === MODE_DEV) {
      for (const { comp_key, fb_li, lang_map } of comp_meta_li) {
        for (const lang of lang_li) {
          const dict = lang_map.get(lang),
            compiled = compileCompLang(
              fb_li,
              dict,
              lang,
              comp_key,
              target,
              diag_li
            ),
            code =
              target === TARGET_LYNX
                ? JSON.stringify(compiled)
                : 'export default ' + compiled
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
      const bucket_li = comp_meta_li.map(({ comp_key, fb_li, lang_map }) =>
          compileCompLang(
            fb_li,
            lang_map.get(lang),
            lang,
            comp_key,
            target,
            diag_li
          )
        ),
        code =
          target === TARGET_LYNX
            ? JSON.stringify(bucket_li)
            : 'export default [' + bucket_li.join(',') + ']',
        filename = hashOf(code) + suffix
      asset_li.push({ lang, filename, code })
    }

    return { manifest, asset_li, diag_li }
  },
  compileNt = async (opt) => {
    if (!opt?.js_only) {
      const nativeCompile = nativeNtLoad()
      if (nativeCompile) {
        const res = nativeCompile({
          dirLi: opt.dir_li,
          cwd: opt.cwd ?? process.cwd(),
          fromLang: opt.from_lang ?? DEFAULT_FROM,
          target: opt.target ?? TARGET_WEB,
          mode: opt.mode ?? MODE_PROD,
          suffix: opt.suffix ?? DEFAULT_SUFFIX,
          includeDemo: Boolean(opt.include_demo)
        })
        return {
          manifest: res.manifest,
          asset_li: res.assetLi.map((a) => ({
            lang: a.lang,
            comp_key: a.compKey ?? undefined,
            filename: a.filename,
            code: a.code
          })),
          diag_li: res.diagLi
        }
      }
    }
    return compileNtJs(opt)
  }

import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import read from '@1-/read'
import { ESC_INLINE } from '@i18n.site/bfmt/esc.js'
import { varLi } from '@i18n.site/bfmt/parse.js'
import { isArr, isObj, isStr } from '../type.js'
import { toJs } from '@i18n.site/bfmt/toJs.js'
import ntLoad from '@i18n.site/nt/load.js'
import {
  ERR_NT_EMPTY,
  ERR_NT_KEY,
  ERR_NT_MULTI,
  ERR_NT_NESTED,
  IDENT_RE
} from '../const.js'
import { isDir } from '../fs.js'
import { dirSubList } from '../scan.js'

const COMP_FILE = '_.nt',
  // Read single-level key/value pairs from <lang_dir>/_.nt and reject nested dicts
  langRead = async (lang_dir) => {
    if (!isDir(lang_dir)) return null
    const files = readdirSync(lang_dir)
    for (const file of files) {
      if (file.endsWith('.nt') && file !== COMP_FILE) {
        throw [ERR_NT_MULTI, lang_dir, file]
      }
    }
    if (!files.includes(COMP_FILE)) return null
    const nt_path = join(lang_dir, COMP_FILE),
      raw = ntLoad(await read(nt_path))
    if (raw === null) return {}
    if (!isObj(raw)) {
      throw [ERR_NT_NESTED, nt_path, 'root']
    }
    for (const [key, val] of Object.entries(raw)) {
      if (!IDENT_RE.test(key)) throw [ERR_NT_KEY, nt_path, key]
      if (!isStr(val) && !(isArr(val) && val.every(isStr)))
        throw [ERR_NT_NESTED, nt_path, key]
    }
    return raw
  },
  // All translations use the source language's argument order.
  fbBuild = (dict) =>
    Object.entries(dict).map(([key, raw_val]) => ({
      key,
      raw_val,
      var_li: isArr(raw_val)
        ? [...new Set(raw_val.flatMap((item) => varLi(item)))]
        : varLi(raw_val)
    })),
  // Nested lists, dictionaries and site bundles need at most one escape helper.
  listCode = (items, compile, named = false) => {
    let has_esc = false
    const body = items
      .map((item) => {
        const [code, esc] = compile(item)
        if (esc) has_esc = true
        return code
      })
      .join(',')
    return [named ? '{' + body + '}' : '[' + body + ']', has_esc]
  },
  compileCompLang = (fb_li, dict, named, missing) =>
    listCode(
      fb_li,
      ({ key, raw_val, var_li }) => {
        const found = dict && Object.hasOwn(dict, key)
        if (!found) missing?.(key)
        const val = found ? dict[key] : raw_val,
          [code, esc] = isArr(val)
            ? listCode(val, (item) => toJs(item, var_li))
            : toJs(val, var_li)
        return [named ? '[' + JSON.stringify(key) + ']:' + code : code, esc]
      },
      named
    ),
  wrapWebModule = (body, has_esc) =>
    (has_esc ? ESC_INLINE + ';' : '') + 'export default ' + body,
  sourceRead = async (comp_dir, from_lang) => {
    const dir = join(comp_dir, 'i18n', from_lang),
      dict = await langRead(dir)
    if (!dict) throw [ERR_NT_EMPTY, dir]
    return dict
  }

// Dev requests never scan unrelated components or languages.
export const devLangCode = async (comp_dir, from_lang, lang) => {
  const source = await sourceRead(comp_dir, from_lang),
    dict =
      lang === from_lang ? source : await langRead(join(comp_dir, 'i18n', lang))
  return wrapWebModule(...compileCompLang(fbBuild(source), dict, true))
}

export const compRead = async (dir, from_lang) => {
  const root = join(dir, 'i18n'),
    source = await langRead(join(root, from_lang))
  if (!source) return
  const fb_li = fbBuild(source),
    keys = Object.fromEntries(fb_li.map(({ key }, idx) => [key, idx])),
    lang_li = dirSubList(root),
    dict_li = await Promise.all(
      lang_li.map((lang) =>
        lang === from_lang ? source : langRead(join(root, lang))
      )
    ),
    lang_map = new Map()
  for (const [idx, dict] of dict_li.entries())
    if (dict) lang_map.set(lang_li[idx], dict)
  return { keys, lang_li: [...lang_map.keys()], fb_li, lang_map }
}

export {
  sourceRead,
  langRead,
  fbBuild,
  compileCompLang,
  listCode,
  wrapWebModule
}

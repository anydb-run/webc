import { join } from 'node:path'
import { DEFAULT_FROM, ERR_NT_EMPTY, MODE_PROD } from './const.js'
import { realDir } from './fs.js'
import { dirSubList } from './scan.js'
import { compRead, fbBuild, langRead } from './intl/compile.js'
import { packBuild } from './intl/pack.js'
import { ntDirCollect } from './intl/scan.js'

export const compileNt = async (
    dir_li,
    {
      cwd = process.cwd(),
      from_lang = DEFAULT_FROM,
      mode = MODE_PROD,
      suffix = '.js',
      dict_map,
      include_demo = false,
      demo_only = false,
      accept,
      missing,
      lang_li
    } = {}
  ) => {
    const base_dir = realDir(cwd),
      comp_dir_li = ntDirCollect(
        dir_li,
        base_dir,
        include_demo,
        demo_only,
        accept
      ),
      manifest = {},
      diag_li = [],
      comp_meta_li = []

    for (const [comp_key, dir] of comp_dir_li) {
      const comp = await compRead(dir, from_lang)
      if (!comp) continue
      dict_map?.set(dir, comp)
      manifest[comp_key] = {
        id: comp_meta_li.length,
        keys: comp.keys,
        lang_li: comp.lang_li
      }
      comp_meta_li.push({ comp_key, ...comp })
    }
    // A site without dictionaries still needs one empty module per requested language.
    if (
      !comp_meta_li.length &&
      !demo_only &&
      !(mode === MODE_PROD && lang_li?.length && !comp_dir_li.length)
    )
      throw [ERR_NT_EMPTY, dir_li]
    const asset_li = packBuild(
      comp_meta_li,
      mode,
      demo_only,
      suffix,
      diag_li,
      lang_li,
      missing
    )
    return { manifest, asset_li, diag_li }
  },
  // Validate single-level _.nt and bfmt slot syntax before translation
  checkNt = async (dir_li, cwd = process.cwd(), from_lang = '') => {
    const base = realDir(cwd),
      comp_dir_li = ntDirCollect(dir_li, base, true)

    for (const [, comp_dir] of comp_dir_li) {
      const i18n_dir = join(comp_dir, 'i18n')
      for (const lang of from_lang ? [from_lang] : dirSubList(i18n_dir)) {
        const dict = await langRead(join(i18n_dir, lang))
        if (dict) fbBuild(dict)
      }
    }
  }

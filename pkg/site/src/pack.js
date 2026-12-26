import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { MODE_COMP } from '@webc.site/compile/const.js'
import { realDir } from '@webc.site/compile/fs.js'
import { ntDirCollect } from '@webc.site/compile/intl/scan.js'
import { compileNt } from '@webc.site/compile/nt.js'
import { ASSET_JS, ASSET_JSON } from './asset.js'
import { PFX_I18N } from './const.js'

// Site releases require complete dictionaries, even when the compiler can supply defaults.
const check = ({ diag_li }) => {
    if (diag_li.length)
      throw new Error('Missing dictionary entries:\n' + diag_li.join('\n'))
  },
  EMPTY_DEMO = { asset_li: [], manifest: {}, diag_li: [] }

export const langCompile = async (conf, lang_li, draft_comp_li = []) => {
    const app = conf.mode === 'app',
      options = { cwd: conf.cwd, from_lang: conf.from },
      skip_dir_set = draft_comp_li.length
        ? new Set(
            draft_comp_li.map((name) =>
              realDir(join(conf.ui_root, name, 'demo'))
            )
          )
        : null,
      dir_li = [conf.ui_dir, conf.ext_dir, conf.site_dir].filter(
        (dir) => dir && existsSync(resolve(conf.cwd, dir))
      )
    if (!ntDirCollect(dir_li, conf.cwd, app, false, skip_dir_set).length) {
      const empty_li = lang_li.map((lang) => ({
        lang,
        code: 'export default []'
      }))
      return app ? [{}, empty_li] : [{}, empty_li, EMPTY_DEMO]
    }
    const pack = await compileNt(dir_li, {
        ...options,
        include_demo: app,
        lang_li,
        skip_dir_set
      }),
      by_lang = new Map(pack.asset_li.map((asset) => [asset.lang, asset])),
      missing_li = lang_li.filter((lang) => !by_lang.has(lang))
    if (missing_li.length)
      throw new Error('Missing language packs: ' + missing_li.join(', '))
    check(pack)
    const asset_li = lang_li.map((lang) => by_lang.get(lang))
    if (app) return [pack.manifest, asset_li]
    const has_ui = existsSync(conf.ui_root),
      demo = has_ui
        ? await compileNt([conf.ui_dir], {
            ...options,
            mode: MODE_COMP,
            demo_only: true,
            skip_dir_set
          })
        : EMPTY_DEMO
    check(demo)
    return [pack.manifest, asset_li, demo]
  },
  // Online demos have their own lazy dictionaries. Offline demos share the global table.
  langEmit = async (conf, packs, demo, emit) => {
    const { asset_li, manifest } = demo,
      hashes = await Promise.all(packs.map(({ code }) => emit(code, ASSET_JS))),
      by_comp = Map.groupBy(asset_li, (asset) => asset.comp_key),
      demo_manifest = {}
    for (const [comp_key, { keys, lang_li }] of Object.entries(manifest)) {
      // compAssets emits in the same language order as the manifest.
      const hash_li = await Promise.all(
        by_comp.get(comp_key).map(({ code }) => emit(code, ASSET_JS))
      )
      demo_manifest[comp_key] = {
        keys,
        lang_li,
        prefix: conf.cdn_pfx_li[PFX_I18N],
        hash_li
      }
    }
    return [hashes, demo_manifest]
  },
  // A pack references the final keys of every side and page for one language.
  packEmit = async (side_li, page_li, emit) => {
    const jsonEmit = (data) =>
        data ? emit(JSON.stringify(data), ASSET_JSON) : '',
      pair = await Promise.all(
        [side_li, page_li].map((li) => Promise.all(li.map(jsonEmit)))
      )
    return emit('export default ' + JSON.stringify(pair), ASSET_JS)
  }

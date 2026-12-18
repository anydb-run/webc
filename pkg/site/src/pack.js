import { MODE_COMP } from '@webc.site/compile/const.js'
import { compileNt } from '@webc.site/compile/nt.js'
import { ASSET_JS, ASSET_JSON } from './asset.js'
import { PFX_I18N } from './const.js'

// Online demos have their own lazy dictionaries. Offline demos share the global table.
const demoEmit = async (conf, emit) => {
  const { asset_li, manifest } = await compileNt([conf.ui_dir], {
      cwd: conf.cwd,
      from_lang: conf.from,
      mode: MODE_COMP,
      demo_only: true
    }),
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
  return demo_manifest
}

export const langCompile = async (conf, lang_li, emit) => {
    const app = conf.mode === 'app',
      { manifest, asset_li } = await compileNt([conf.ui_dir, conf.site_dir], {
        cwd: conf.cwd,
        from_lang: conf.from,
        include_demo: app
      })
    if (app) return { manifest, asset_li, demo_manifest: {}, hash_li: [] }

    const by_lang = new Map(asset_li.map(({ lang, code }) => [lang, code])),
      hash_li = await Promise.all(
        lang_li.map((lang) =>
          emit(by_lang.get(lang) ?? by_lang.get(conf.from), ASSET_JS)
        )
      ),
      demo_manifest = await demoEmit(conf, emit)
    return { manifest, demo_manifest, hash_li }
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

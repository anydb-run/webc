import { join } from 'node:path'
import { MODE_COMP } from '@webc.site/compile/const.js'
import { compileNt } from '@webc.site/compile/nt.js'
import { ASSET_JS, ASSET_JSON } from './asset.js'

// Site releases require complete dictionaries, even when the compiler can supply defaults.
const check = ({ diag_li }) => {
    if (diag_li.length)
      throw new Error(
        'Missing dictionary entries:\n' + diag_li.sort().join('\n')
      )
  },
  EMPTY_DEMO = { asset_li: [], manifest: {}, diag_li: [] }

export const langCompile = async (
    conf,
    { lang_li, comp_li, dict_dir_li },
    dict_map
  ) => {
    const app = conf.mode === 'app',
      options = { cwd: conf.cwd, from_lang: conf.from },
      demo_dir_li = comp_li
        .filter((c) => c.has_demo)
        .map((c) => join(c.dir, 'demo')),
      dir_li = app ? [...dict_dir_li, ...demo_dir_li] : dict_dir_li
    const pack = await compileNt(dir_li, {
      ...options,
      lang_li,
      dict_map,
      suffix: null
    })
    check(pack)
    if (app) return [pack.manifest, pack.asset_li]
    const demo = demo_dir_li.length
      ? await compileNt(demo_dir_li, {
          ...options,
          mode: MODE_COMP,
          demo_only: true
        })
      : EMPTY_DEMO
    check(demo)
    return [pack.manifest, pack.asset_li, demo]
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
        prefix: conf.cdn_prefix,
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

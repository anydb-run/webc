import { join } from 'node:path'
import { MODE_COMP } from '@webc.site/compile/const.js'
import { compileNt } from '@webc.site/compile/nt.js'
import { ASSET_JS, ASSET_JSON } from './asset.js'
import { SIDE_DOC } from './proto.js'

// Strict builds report every missing key. Releases group diagnostics by dictionary.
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
    dict_map,
    missing
  ) => {
    const app = conf.mode === 'app',
      options = {
        cwd: conf.cwd,
        from_lang: conf.from,
        missing: missing && ((comp, lang) => missing(comp + '/i18n/_.nt', lang))
      },
      demo_dir_li = comp_li
        .filter((c) => c.has_demo)
        .map((c) => join(c.dir, 'demo')),
      dir_li = app ? [...dict_dir_li, ...demo_dir_li] : dict_dir_li,
      [pack, demo] = await Promise.all([
        compileNt(dir_li, {
          ...options,
          lang_li,
          dict_map,
          suffix: null
        }),
        !app && demo_dir_li.length
          ? compileNt(demo_dir_li, {
              ...options,
              mode: MODE_COMP,
              demo_only: true
            })
          : EMPTY_DEMO
      ])
    if (missing) {
      // Match server-rendered labels to the browser dictionary fallback.
      const map = dict_map.get(conf.site_dir)?.lang_map
      if (map) {
        const base = map.get(conf.from)
        for (const lang of lang_li)
          if (lang !== conf.from) map.set(lang, { ...base, ...map.get(lang) })
      }
    }
    check(pack)
    if (app) return [pack.manifest, pack.asset_li]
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
  // Inline SIDE_DOC into the language pack (shared by doc nav and global search)
  // while keeping larger lazy side collections as separate content-addressed JSON.
  packEmit = async (side_li, page_li, emit, title_li) => {
    const jsonEmit = (data) =>
        data ? emit(JSON.stringify(data), ASSET_JSON) : '',
      [sides, pages] = await Promise.all([
        Promise.all(
          side_li.map((data, id) =>
            id === SIDE_DOC ? data || null : jsonEmit(data)
          )
        ),
        Promise.all(page_li.map(jsonEmit))
      ]),
      pack = [sides, pages, title_li]
    return emit('export default ' + JSON.stringify(pack), ASSET_JS)
  }

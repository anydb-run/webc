import { join } from 'node:path'
import write from '@3-/write'
import { pkgVerRead } from '@webc.site/compile/fs.js'
import { i18nBootCode, langImport } from '@webc.site/rsbuild/boot.js'
import { catalogCodeGen } from './catalog.js'
import { DEFAULT_PKG_NAME, DEV_PFX_LI, GEN_HEADER, PFX_I18N } from './const.js'
import metaCode from './meta.js'

const LANG_EXPR =
    'document.getElementById("Http404Host") ? undefined : document.documentElement.lang',
  LANG_META =
    'import { LANG_LI, LANG_IDX, DEFAULT_IDX } from "@webc.site/meta"',
  dataDriverOf = (mode) => join(import.meta.dirname, 'data', mode + '.js'),
  entryWrite = async (conf, route, dir, mode, meta, boot, save = write) => {
    const version = await pkgVerRead(conf.cwd),
      catalog = join(dir, 'catalog.js'),
      meta_file = join(dir, 'meta.js'),
      start = mode + '-boot.js',
      app = join(dir, 'entry-' + mode + '-app.js'),
      header = GEN_HEADER + '\n'
    save(
      catalog,
      header + catalogCodeGen(route.comp_li, DEFAULT_PKG_NAME, version)
    )
    save(meta_file, header + meta)
    save(join(dir, start), header + boot + '\n')
    // The language prelude runs first; site style_li runs after app.js so theme variables win.
    save(
      app,
      header +
        'import "./' +
        start +
        '"\nimport ' +
        JSON.stringify(join(conf.entry_dir, 'app.js')) +
        '\n' +
        conf.style_li
          .map((path) => 'import ' + JSON.stringify(path) + '\n')
          .join('')
    )
    return [catalog, meta_file, dataDriverOf(mode), { app }, version]
  }

export const devMeta = (conf, route) =>
    metaCode(conf, route, DEV_PFX_LI, [], conf.math_font),
  devEntryPrep = (conf, route, dir) =>
    entryWrite(
      conf,
      route,
      dir,
      'dev',
      devMeta(conf, route),
      conf.has_i18n
        ? [
            langImport(conf.webc_ui_root, ['init as initLang']),
            LANG_META,
            'initLang(LANG_LI, LANG_LI[DEFAULT_IDX], ' + LANG_EXPR + ')'
          ].join('\n')
        : ''
    ),
  appEntryPrep = (conf, route, dir, asset_li, data_li) => {
    const import_li = asset_li.map(({ code }, idx) => {
        const name = 'lang-' + idx + '.js'
        write(join(dir, name), code)
        return 'import lang' + idx + ' from "./' + name + '"'
      }),
      pack_li = asset_li.map((_, idx) => 'lang' + idx),
      boot = conf.has_i18n
        ? [
            langImport(conf.webc_ui_root, ['init as initLang', 'setProdLoad']),
            LANG_META,
            ...import_li,
            'const pack_li = [' + pack_li.join(',') + ']',
            'setProdLoad(async lang => pack_li[LANG_IDX.get(lang)])',
            'initLang(LANG_LI, LANG_LI[DEFAULT_IDX])'
          ].join('\n')
        : ''
    write(join(dir, 'data.js'), 'export default ' + JSON.stringify(data_li))
    return entryWrite(
      conf,
      route,
      dir,
      'app',
      metaCode(conf, route, conf.cdn_pfx_li, [], ''),
      boot
    )
  },
  prodEntryPrep = (conf, route, dir, hash_li, pack_li, font_math, save) => {
    const prefix_li = conf.cdn_pfx_li,
      boot =
        (conf.has_i18n
          ? i18nBootCode({
              ui_root: conf.webc_ui_root,
              lang_li: route.lang_li,
              from_lang: conf.default_lang,
              lang_expr: LANG_EXPR,
              lang_hash_li: hash_li,
              lang_base: prefix_li[PFX_I18N]
            })
          : '') +
        (conf.worker_file
          ? 'navigator.serviceWorker?.register("/S.js").catch(console.error)\n'
          : '')
    return entryWrite(
      conf,
      route,
      dir,
      'prod',
      metaCode(conf, route, prefix_li, pack_li, font_math),
      boot,
      save
    )
  }

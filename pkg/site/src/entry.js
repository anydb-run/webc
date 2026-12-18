import { join } from 'node:path'
import write from '@3-/write'
import { pkgVerRead } from '@webc.site/compile/fs.js'
import { i18nBootCode, langImport } from '@webc.site/rsbuild/boot.js'
import { catalogCodeGen } from './catalog.js'
import { DEFAULT_PKG_NAME, DEV_PFX_LI, PFX_I18N } from './const.js'
import { metaCodeGen } from './meta.js'

const sharedFilesWrite = async (
    conf,
    lang_li,
    comp_li,
    route_li,
    cache_dir,
    pfx_li,
    lang_hash_li,
    font_math,
    pkg_name
  ) => {
    const pkg_ver = await pkgVerRead(conf.cwd),
      catalog_file = join(cache_dir, 'catalog.js'),
      meta_file = join(cache_dir, 'meta.js')

    write(
      catalog_file,
      catalogCodeGen(
        conf.ui_root,
        conf.site_dir,
        conf.from,
        pkg_name,
        pkg_ver,
        comp_li,
        lang_li
      )
    )
    write(
      meta_file,
      metaCodeGen(conf, lang_li, route_li, pfx_li, lang_hash_li, font_math)
    )
    return [catalog_file, meta_file, pkg_ver]
  },
  appWrapWrite = (cache_dir, prefix, boot_name, app_src) => {
    const wrap_path = join(cache_dir, 'entry-' + prefix + 'app.js')
    write(
      wrap_path,
      'import ' +
        JSON.stringify(boot_name) +
        '\nimport ' +
        JSON.stringify(app_src) +
        '\n'
    )
    return wrap_path
  }

// Write shared catalog/meta files, boot prelude, app wrapper, and return the entry tuple
const entryPrep = async (
    conf,
    lang_li,
    comp_li,
    page_li,
    cache_dir,
    pfx_li,
    lang_hash_li,
    font_math,
    pkg_name,
    mode,
    boot_code
  ) => {
    const route_li = page_li.map((p) => p.out),
      [catalog_file, meta_file, pkg_ver] = await sharedFilesWrite(
        conf,
        lang_li,
        comp_li,
        route_li,
        cache_dir,
        pfx_li,
        lang_hash_li,
        font_math,
        pkg_name
      ),
      boot_name = './' + mode + '-boot.js',
      boot_file = join(cache_dir, mode + '-boot.js')

    write(boot_file, boot_code)

    const app_entry = appWrapWrite(
      cache_dir,
      mode + '-',
      boot_name,
      join(conf.entry_dir, 'app.js')
    )
    return [
      catalog_file,
      meta_file,
      join(conf.site_dir, 'data', mode + '.js'),
      { app: app_entry },
      pkg_ver
    ]
  },
  bootOpt = (conf, lang_li) => ({
    ui_root: conf.ui_root,
    lang_li,
    from_lang: conf.from,
    lang_expr: 'document.documentElement.lang || ' + JSON.stringify(conf.from)
  })

// Prepare single dev entry wired to site/data/dev.js and SSE in-place reload
export const devEntryPrep = (
    conf,
    lang_li,
    comp_li,
    page_li,
    cache_dir,
    pkg_name = DEFAULT_PKG_NAME
  ) =>
    entryPrep(
      conf,
      lang_li,
      comp_li,
      page_li,
      cache_dir,
      DEV_PFX_LI,
      [],
      conf.math_font,
      pkg_name,
      'dev',
      i18nBootCode(bootOpt(conf, lang_li))
    ),
  // Bundle language functions as modules so the offline runtime never evaluates code strings.
  appEntryPrep = (
    conf,
    lang_li,
    comp_li,
    page_li,
    cache_dir,
    asset_li,
    data_li
  ) => {
    const import_li = asset_li.map(({ code }, idx) => {
        const name = 'lang-' + idx + '.js'
        write(join(cache_dir, name), code)
        return 'import lang' + idx + ' from "./' + name + '"'
      }),
      by_lang = new Map(asset_li.map(({ lang }, idx) => [lang, 'lang' + idx])),
      pack_li = lang_li.map(
        (lang) => by_lang.get(lang) || by_lang.get(conf.from)
      ),
      code = [
        langImport(conf.ui_root, ['init as initLang', 'setProdLoad']),
        ...import_li,
        'const pack_li = [' + pack_li.join(',') + '],',
        'lang_li = ' + JSON.stringify(lang_li),
        'setProdLoad(async lang => pack_li[lang_li.indexOf(lang)])',
        'initLang(lang_li, ' + JSON.stringify(conf.from) + ')'
      ].join('\n')
    write(
      join(cache_dir, 'data.js'),
      'export default ' + JSON.stringify(data_li)
    )
    return entryPrep(
      conf,
      lang_li,
      comp_li,
      page_li,
      cache_dir,
      conf.cdn_pfx_li,
      [],
      '',
      DEFAULT_PKG_NAME,
      'app',
      code
    )
  },
  // Prepare single prod entry wired to site/data/prod.js and content-hashed arrays
  prodEntryPrep = (
    conf,
    lang_li,
    comp_li,
    page_li,
    cache_dir,
    pfx_li,
    lang_hash_li,
    font_math = '',
    pkg_name = DEFAULT_PKG_NAME
  ) =>
    entryPrep(
      conf,
      lang_li,
      comp_li,
      page_li,
      cache_dir,
      pfx_li,
      lang_hash_li,
      font_math,
      pkg_name,
      'prod',
      i18nBootCode({
        ...bootOpt(conf, lang_li),
        lang_hash_li: lang_hash_li.map((pair) => pair[0]),
        lang_base: pfx_li[PFX_I18N]
      }) +
        (conf.worker_file
          ? 'navigator.serviceWorker?.register("/S.js").catch(console.error)\n'
          : '')
    )

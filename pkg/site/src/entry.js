import { join } from 'node:path'
import write from '@3-/write'
import { pkgVerRead } from '@webc.site/compile/fs.js'
import { i18nBootCode } from '@webc.site/rsbuild/boot.js'
import { catalogCodeGen } from './catalog.js'
import { DEFAULT_PKG_NAME, PFX_I18N } from './const.js'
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
    data_name,
    boot_opt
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

    write(boot_file, i18nBootCode(boot_opt))

    const app_entry = appWrapWrite(
      cache_dir,
      mode + '-',
      boot_name,
      join(conf.entry_dir, 'app.js')
    )
    return [
      catalog_file,
      meta_file,
      join(conf.site_dir, 'data', data_name),
      { app: app_entry },
      pkg_ver
    ]
  },
  bootOpt = (conf, lang_li) => ({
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
      ['/', '/_d/', '/_i18n/', '/font/'],
      [],
      'math.woff2',
      pkg_name,
      'dev',
      'dev.js',
      { ...bootOpt(conf, lang_li), dev_watch: true }
    ),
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
      'prod.js',
      {
        ...bootOpt(conf, lang_li),
        lang_hash_li: lang_hash_li.map((pair) => pair[0]),
        lang_base: pfx_li[PFX_I18N],
        dev_watch: false
      }
    )

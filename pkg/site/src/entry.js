import { join } from 'node:path'
import write from '@3-/write'
import { pkgVerRead } from '@webc.site/compile/fs.js'
import { i18nBootCode } from '@webc.site/rsbuild/boot.js'
import { catalogCodeGen } from './catalog.js'
import { DEFAULT_PKG_NAME, PFX_I18N, SITE_RELOAD_PATH } from './const.js'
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

// Prepare single dev entry wired to site/data/dev.js and SSE in-place reload
export const devEntryPrep = async (
    conf,
    lang_li,
    comp_li,
    page_li,
    cache_dir,
    pkg_name = DEFAULT_PKG_NAME
  ) => {
    const route_li = page_li.map((p) => p.out),
      pfx_li = ['/', '/_d/', '/_i18n/', '/font/'],
      [catalog_file, meta_file, pkg_ver] = await sharedFilesWrite(
        conf,
        lang_li,
        comp_li,
        route_li,
        cache_dir,
        pfx_li,
        [],
        'math.woff2',
        pkg_name
      ),
      boot_name = './dev-boot.js',
      boot_file = join(cache_dir, 'dev-boot.js'),
      sse_code =
        "if (typeof globalThis.EventSource === 'function') {\n" +
        '  new globalThis.EventSource(' +
        JSON.stringify(SITE_RELOAD_PATH) +
        ').onmessage = ({ data }) => {\n' +
        "    if (data !== 'reload') return\n" +
        "    const fn = globalThis[Symbol.for('webc.reload')]\n" +
        '    if (fn) fn()\n' +
        '    else location.reload()\n' +
        '  }\n' +
        '}\n'

    write(
      boot_file,
      i18nBootCode({
        lang_li,
        from_lang: conf.from,
        lang_expr:
          'document.documentElement.lang || ' + JSON.stringify(conf.from),
        dev_watch: true
      }) + sse_code
    )

    const app_entry = appWrapWrite(
      cache_dir,
      'dev-',
      boot_name,
      join(conf.entry_dir, 'app.js')
    )
    return [
      catalog_file,
      meta_file,
      join(conf.site_dir, 'data', 'dev.js'),
      { app: app_entry },
      pkg_ver
    ]
  },
  // Prepare single prod entry wired to site/data/prod.js and content-hashed arrays
  prodEntryPrep = async (
    conf,
    lang_li,
    comp_li,
    page_li,
    cache_dir,
    pfx_li,
    lang_hash_li,
    font_math = '',
    pkg_name = DEFAULT_PKG_NAME
  ) => {
    const route_li = page_li.map((p) => p.out),
      i18n_hash_li = lang_hash_li.map((pair) => pair[0]),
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
      boot_name = './prod-boot.js',
      boot_file = join(cache_dir, 'prod-boot.js')

    write(
      boot_file,
      i18nBootCode({
        lang_li,
        from_lang: conf.from,
        lang_expr:
          'document.documentElement.lang || ' + JSON.stringify(conf.from),
        lang_hash_li: i18n_hash_li,
        lang_base: pfx_li[PFX_I18N],
        dev_watch: false
      })
    )

    const app_entry = appWrapWrite(
      cache_dir,
      'prod-',
      boot_name,
      join(conf.entry_dir, 'app.js')
    )
    return [
      catalog_file,
      meta_file,
      join(conf.site_dir, 'data', 'prod.js'),
      { app: app_entry },
      pkg_ver
    ]
  }

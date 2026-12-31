import { join } from 'node:path'
import write from '@3-/write'
import { pkgVerRead } from '@webc.site/compile/fs.js'
import { i18nBootCode, langImport } from '@webc.site/rsbuild/boot.js'
import { catalogCodeGen } from './catalog.js'
import { DEFAULT_PKG_NAME, GEN_HEADER } from './const.js'
import { dataDriver, pugAliasMap, pugSearchDirs } from './resolve.js'
import metaCode from './meta.js'

const LANG_EXPR =
    'document.getElementById("Http404Host") ? undefined : document.documentElement.lang',
  LANG_META =
    'import { LANG_LI, LANG_IDX, DEFAULT_IDX } from "@webc.site/meta"',
  // Run the language prelude first and site styles last so theme variables win.
  bootFile = (mode) => mode + '-boot.js',
  appCode = (conf, mode) =>
    GEN_HEADER +
    '\nimport "./' +
    bootFile(mode) +
    '"\nimport ' +
    JSON.stringify(join(conf.entry_dir, 'app.js')) +
    '\n' +
    conf.style_li
      .map((path) => 'import ' + JSON.stringify(path) + '\n')
      .join(''),
  entryWrite = async (conf, route, dir, mode, meta, boot, save) => {
    const version = route.use_ui ? await pkgVerRead(conf.cwd) : '',
      catalog = join(dir, 'catalog.js'),
      meta_file = join(dir, 'meta.js'),
      app = join(dir, 'entry-' + mode + '-app.js'),
      header = GEN_HEADER + '\n'
    if (route.use_ui)
      save(
        catalog,
        header + catalogCodeGen(route.comp_li, DEFAULT_PKG_NAME, version)
      )
    save(meta_file, header + meta)
    save(join(dir, bootFile(mode)), header + boot + '\n')
    save(app, appCode(conf, mode))
    const config = {
      cwd: conf.cwd,
      entry: { app },
      from_lang: conf.from,
      ext_dir: conf.ext_dir,
      disable_html: true,
      pug_dirs: pugSearchDirs(conf.pug_dir),
      extra_alias: {
        '@webc.site/site': import.meta.dirname,
        '@webc.site/ui': conf.webc_ui_root,
        ...pugAliasMap(conf.pug_dir),
        ...(route.use_ui && { '@webc.site/catalog': catalog }),
        '@webc.site/meta': meta_file,
        '@webc.site/data': dataDriver(mode)
      }
    }
    return [config, version]
  }

const devMeta = (conf, route) => metaCode(conf, route, [], conf.math_font)

export const devEntryPrep = async (conf, route, dir) => {
    const written = new Map(),
      save = (file, code) => {
        if (written.get(file) === code) return false
        write(file, code)
        written.set(file, code)
        return true
      },
      [entry, version] = await entryWrite(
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
          : '',
        save
      ),
      { '@webc.site/catalog': catalog, '@webc.site/meta': meta } =
        entry.extra_alias,
      refresh = (next, routes, ui_changed) => {
        const app_changed = save(entry.entry.app, appCode(next, 'dev')),
          changed =
            save(meta, GEN_HEADER + '\n' + devMeta(next, routes)) || app_changed
        if (ui_changed && catalog)
          return (
            save(
              catalog,
              GEN_HEADER +
                '\n' +
                catalogCodeGen(routes.comp_li, DEFAULT_PKG_NAME, version)
            ) || changed
          )
        return changed
      }
    return [entry, refresh]
  },
  appEntryPrep = (conf, route, dir, asset_li, save) => {
    const import_li = asset_li.map(({ code }, idx) => {
        const name = 'lang-' + idx + '.js'
        save(join(dir, name), code)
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
    return entryWrite(
      conf,
      route,
      dir,
      'app',
      metaCode(conf, route, [], ''),
      boot,
      save
    )
  },
  prodEntryPrep = (conf, route, dir, hash_li, pack_li, font_math, save) => {
    const boot =
      (conf.has_i18n
        ? i18nBootCode({
            ui_root: conf.webc_ui_root,
            lang_li: route.lang_li,
            from_lang: conf.default_lang,
            lang_expr: LANG_EXPR,
            lang_hash_li: hash_li,
            lang_base: conf.cdn_prefix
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
      metaCode(conf, route, pack_li, font_math),
      boot,
      save
    )
  }

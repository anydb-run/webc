import { existsSync } from 'node:fs'
import { join } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { catalogCodeGen } from './catalog.js'

const pkgVerRead = async (cwd) => {
    const pkg_path = join(cwd, 'package.json')
    if (!existsSync(pkg_path)) return '0.1.0'
    return JSON.parse(await read(pkg_path)).version || '0.1.0'
  },
  bootCode = ({ lang_li, from_lang, lang_map, lang_base, dev_watch }) => {
    const imports = dev_watch ? 'i18nDevDrop, langConf' : 'langConf',
      conf_li = [
        'lang_li: ' + JSON.stringify(lang_li),
        'lang: document.documentElement.lang || ' + JSON.stringify(from_lang),
        ...(lang_map
          ? [
              'lang_map: ' + JSON.stringify(lang_map),
              'base: ' + JSON.stringify(lang_base)
            ]
          : [])
      ].join(', ')

    return (
      'import { ' +
      imports +
      " } from '@webc.site/i18n'\n" +
      (dev_watch
        ? "if (typeof globalThis.EventSource === 'function') {\n" +
          "  new globalThis.EventSource('/_i18n_watch').onmessage = ({ data }) => {\n" +
          '    if (data) i18nDevDrop(data)\n' +
          '  }\n' +
          '}\n'
        : '') +
      'langConf({ ' +
      conf_li +
      ' })\n'
    )
  }

// Prepare @webc.site/catalog and multi-entry island wrappers evaluating i18n boot before each entry
export const siteEntriesPrep = async ({
  conf,
  lang_li,
  cache_dir,
  lang_map = null,
  lang_base = '/',
  dev_watch = false,
  pkg_name = '@webc.site/ui'
}) => {
  const pkg_ver = await pkgVerRead(conf.cwd),
    catalog_file = join(cache_dir, 'catalog.js'),
    prefix = dev_watch ? 'dev-' : 'prod-',
    boot_name = './' + prefix + 'boot.js',
    boot_file = join(cache_dir, prefix + 'boot.js')

  write(
    catalog_file,
    catalogCodeGen(conf.ui_root, conf.site_dir, conf.from, pkg_name, pkg_ver)
  )
  write(
    boot_file,
    bootCode({
      lang_li,
      from_lang: conf.from,
      lang_map,
      lang_base,
      dev_watch
    })
  )

  const entry_name_set = new Set(['base'])
  for (const r of conf.route_li) {
    if (r.js) entry_name_set.add(r.js)
  }

  const entry_map = {}
  for (const name of [...entry_name_set].sort()) {
    const candidate = join(conf.entry_dir, name + '.js'),
      entry_src = existsSync(candidate) ? candidate : '',
      wrap_path = join(cache_dir, 'entry-' + prefix + name + '.js')
    write(
      wrap_path,
      'import ' +
        JSON.stringify(boot_name) +
        '\n' +
        (entry_src ? 'import ' + JSON.stringify(entry_src) + '\n' : '')
    )
    entry_map[name] = wrap_path
  }

  return { catalog_file, entry_map, pkg_ver }
}

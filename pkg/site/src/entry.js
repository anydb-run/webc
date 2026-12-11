import { existsSync } from 'node:fs'
import { join } from 'node:path'
import write from '@3-/write'
import { pkgVerRead } from '@webc.site/compile/fs.js'
import { i18nBootCode } from '@webc.site/rsbuild/boot.js'
import { catalogCodeGen } from './catalog.js'
import { DEFAULT_PKG_NAME } from './const.js'

// Prepare @webc.site/catalog and multi-entry island wrappers evaluating i18n boot before each entry
export const siteEntriesPrep = async ({
  conf,
  lang_li,
  comp_li = null,
  cache_dir,
  lang_map = null,
  lang_base = '/',
  dev_watch = false,
  pkg_name = DEFAULT_PKG_NAME
}) => {
  const pkg_ver = await pkgVerRead(conf.cwd),
    catalog_file = join(cache_dir, 'catalog.js'),
    prefix = dev_watch ? 'dev-' : 'prod-',
    boot_name = './' + prefix + 'boot.js',
    boot_file = join(cache_dir, prefix + 'boot.js')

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
    boot_file,
    i18nBootCode({
      lang_li,
      lang_expr:
        'document.documentElement.lang || ' + JSON.stringify(conf.from),
      lang_map,
      lang_base,
      dev_watch
    })
  )

  const entry_name_set = new Set(['base'])
  if (conf.not_found?.js) entry_name_set.add(conf.not_found.js)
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

import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import read from '@1-/read'
import { compScan, langScan } from '@webc.site/compile/scan.js'

const mdBriefLoad = async (ui_root) => {
  const local_md = join(ui_root, 'markdown', '_.js'),
    target = existsSync(local_md)
      ? local_md
      : resolve(import.meta.dirname, '../../../ui/markdown/_.js'),
    mod = await import(pathToFileURL(target).href)
  return mod.mdBrief
}
// Read localized component README.md with fallback to default language
export const docRead = async (comp_dir, lang, from_lang = 'zh') => {
    const primary = join(comp_dir, 'i18n', lang, 'README.md')
    if (existsSync(primary)) return read(primary)
    const fallback = join(comp_dir, 'i18n', from_lang, 'README.md')
    if (existsSync(fallback)) return read(fallback)
    return ''
  },
  // Build component index [[name, brief, has_demo], ...] for Search and catalog pages
  lsBuild = async (ui_root, lang, from_lang = 'zh') => {
    const comp_li = compScan(ui_root),
      mdBrief = await mdBriefLoad(ui_root),
      out_li = []
    for (const comp of comp_li) {
      const md = await docRead(comp.dir, lang, from_lang),
        [brief] = mdBrief(md)
      out_li.push([comp.name, brief || '', comp.has_demo ? 1 : 0])
    }
    return out_li
  },
  // Generate @webc.site/catalog module exposing component metadata and dynamic demo loaders
  catalogCodeGen = (
    ui_root,
    site_root,
    from_lang = 'zh',
    pkg_name = '@webc.site/ui',
    pkg_ver = '0.1.0'
  ) => {
    const comp_li = compScan(ui_root),
      lang_li = langScan(ui_root, site_root ? [site_root] : [], from_lang),
      meta_li = comp_li.map(
        ({ name, kind, has_demo, has_styl, has_default, has_i18n }) => ({
          name,
          kind,
          has_demo,
          has_styl,
          has_default,
          has_i18n
        })
      ),
      demo_entries = comp_li
        .filter((c) => c.has_demo)
        .map(
          ({ name, demo_file }) =>
            '  ' +
            JSON.stringify(name) +
            ': () => import(' +
            JSON.stringify(demo_file) +
            ')'
        )
        .join(',\n')

    return (
      'export const COMP_LI = ' +
      JSON.stringify(meta_li, null, 2) +
      ',\n' +
      '  LANG_LI = ' +
      JSON.stringify(lang_li) +
      ',\n' +
      '  FROM_LANG = ' +
      JSON.stringify(from_lang) +
      ',\n' +
      '  PKG_NAME = ' +
      JSON.stringify(pkg_name) +
      ',\n' +
      '  PKG_VER = ' +
      JSON.stringify(pkg_ver) +
      ',\n' +
      '  DEMO_MAP = {\n' +
      demo_entries +
      '\n}\n'
    )
  }

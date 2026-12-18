import { existsSync } from 'node:fs'
import { join } from 'node:path'
import read from '@1-/read'
import { compScan, langScan } from '@webc.site/compile/scan.js'
import { compKindId } from '../../../site/proto.js'
import { DEFAULT_FROM, DEFAULT_PKG_NAME } from './const.js'
import { uiModLoad } from './ui.js'

// Read localized component README.md with fallback to default language
export const docRead = async (comp_dir, lang, from_lang = DEFAULT_FROM) => {
    const primary = join(comp_dir, 'i18n', lang, 'README.md')
    if (existsSync(primary)) return read(primary)
    const fallback = join(comp_dir, 'i18n', from_lang, 'README.md')
    if (existsSync(fallback)) return read(fallback)
    return ''
  },
  // Build component index [[name, brief, has_demo], ...] for Search and catalog pages
  lsBuild = async (
    ui_root,
    lang,
    from_lang = DEFAULT_FROM,
    scanned_li = null
  ) => {
    const comp_li = scanned_li ?? compScan(ui_root),
      { mdBrief } = await uiModLoad(ui_root, 'markdown/_.js'),
      out_li = []
    for (const comp of comp_li) {
      const md = await docRead(comp.dir, lang, from_lang),
        [brief] = mdBrief(md)
      out_li.push([comp.name, brief || '', comp.has_demo ? 1 : 0])
    }
    return out_li
  },
  // Convert scanned component metadata to flat array tuples: [[name, kind_id, has_demo, has_export, has_default], ...]
  compTuples = (comp_li) =>
    comp_li.map((c) => [
      c.name,
      compKindId(c.kind),
      c.has_demo ? 1 : 0,
      c.has_export ? 1 : 0,
      c.has_default ? 1 : 0
    ]),
  // Generate @webc.site/catalog module exposing array-based component metadata and dynamic demo loaders
  catalogCodeGen = (
    ui_root,
    site_root,
    from_lang = DEFAULT_FROM,
    pkg_name = DEFAULT_PKG_NAME,
    pkg_ver = '0.1.0',
    scanned_li = null,
    scanned_lang_li = null
  ) => {
    const comp_li = scanned_li ?? compScan(ui_root),
      lang_li =
        scanned_lang_li ??
        langScan(ui_root, site_root ? [site_root] : [], from_lang, comp_li),
      meta_li = compTuples(comp_li),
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
      JSON.stringify(meta_li) +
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

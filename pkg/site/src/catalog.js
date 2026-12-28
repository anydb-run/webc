import { compKindId } from './proto.js'
import { DEFAULT_PKG_NAME } from './const.js'
import { markdownLoad } from './ui.js'

// Search and the catalog use the same validated text as the detail page.
export const lsBuild = async (ui_root, lang, comp_li) => {
    const { mdBrief } = await markdownLoad(ui_root)
    return comp_li.map(({ name, source, draft }) => {
      const raw = source?.text.get(lang),
        [brief] = raw ? mdBrief(raw) : ['']
      return draft ? [name, brief, 1] : [name, brief]
    })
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
    comp_li,
    pkg_name = DEFAULT_PKG_NAME,
    pkg_ver = '0.1.0'
  ) => {
    const meta_li = compTuples(comp_li),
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

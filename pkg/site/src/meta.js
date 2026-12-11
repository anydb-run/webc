import { PFX_ASSET, PFX_DATA, PFX_FONT, PFX_I18N } from './const.js'

// Generate @webc.site/meta virtual module exposing flat arrays and numeric indices
export const metaCodeGen = (
  conf,
  lang_li,
  route_li,
  pfx_li,
  lang_hash_li,
  font_math = ''
) => {
  const from_idx = Math.max(0, lang_li.indexOf(conf.from))
  return (
    'export const PFX_ASSET = ' +
    PFX_ASSET +
    ',\n' +
    '  PFX_DATA = ' +
    PFX_DATA +
    ',\n' +
    '  PFX_I18N = ' +
    PFX_I18N +
    ',\n' +
    '  PFX_FONT = ' +
    PFX_FONT +
    ',\n' +
    '  LH_I18N = 0,\n' +
    '  LH_PACK = 1,\n' +
    '  LANG_LI = ' +
    JSON.stringify(lang_li) +
    ',\n' +
    '  FROM_IDX = ' +
    from_idx +
    ',\n' +
    '  ROUTE_LI = ' +
    JSON.stringify(route_li) +
    ',\n' +
    '  PFX_LI = ' +
    JSON.stringify(pfx_li) +
    ',\n' +
    '  LANG_HASH_LI = ' +
    JSON.stringify(lang_hash_li) +
    ',\n' +
    '  FONT_MATH = ' +
    JSON.stringify(font_math) +
    ',\n' +
    '  NAV_LI = ' +
    JSON.stringify(conf.nav_li) +
    ',\n' +
    '  BACK_LI = ' +
    JSON.stringify(conf.back_li || [[0, '', -1]]) +
    ',\n' +
    '  DOC_COMP_LI = ' +
    JSON.stringify(conf.doc_comp) +
    ',\n' +
    '  SITE_NAME = ' +
    JSON.stringify(conf.name) +
    ',\n' +
    '  SITE_AUTHOR = ' +
    JSON.stringify(conf.author) +
    ',\n' +
    '  SITE_EXT = ' +
    JSON.stringify(conf.ext) +
    ',\n' +
    '  SITE_URL = ' +
    JSON.stringify(conf.url) +
    '\n'
  )
}

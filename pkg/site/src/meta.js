import { PFX_DATA, PFX_FONT } from './const.js'
import { urlJoin } from './url.js'

// The language loader owns dictionary hashes. The data driver needs only page packs.
export default (conf, { lang_li, page_li }, pfx_li, pack_li, font_math) => {
  const code = [
      'const index = li => new Map(li.map((key, idx) => [key, idx]))'
    ],
    define = (name, value) =>
      code.push('export const ' + name + ' = ' + JSON.stringify(value))
  define('LANG_LI', lang_li)
  define('DEFAULT_IDX', lang_li.indexOf(conf.default_lang))
  code.push(
    'export const LANG_IDX = /*#__PURE__*/ index(LANG_LI)',
    'export const ROUTE_IDX = /*#__PURE__*/ index(' +
      JSON.stringify(page_li.map(({ out }) => out)) +
      ')'
  )
  define(
    'BOOT_LI',
    page_li.map(({ boot }) => boot)
  )
  define('S3', conf.mode === 's3')
  define('DATA_BASE', pfx_li[PFX_DATA])
  define('PACK_LI', pack_li)
  define('FONT_MATH', urlJoin(pfx_li[PFX_FONT], font_math))
  define('NAV_LI', conf.nav_li)
  define('LINK_LI', conf.link_li)
  define('BACK_LI', conf.back_li)
  define('DOC_COMP_LI', conf.doc_comp)
  define('SITE_NAME', conf.name)
  define('SITE_AUTHOR', conf.author)
  define('SITE_URL', conf.url)
  return code.join('\n') + '\n'
}

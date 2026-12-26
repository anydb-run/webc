import { confLoad } from '@webc.site/site/conf.js'
import { siteGen } from '@webc.site/site/gen.js'
import { routeScan } from '@webc.site/site/route.js'
import { DEFAULT_SITE_DIR } from '../const.js'

// Regenerate site/.gen/{context,viewLoad}.js from site.nt and site/i18n/<from>/_.nt
export default async ({
  cwd = process.cwd(),
  conf: conf_opt = '',
  site_dir = DEFAULT_SITE_DIR,
  ui_dir = '',
  from_lang = ''
} = {}) => {
  const conf = await confLoad({
      cwd,
      conf: conf_opt,
      site_dir,
      ui_dir,
      from_lang
    }),
    route = routeScan(conf)
  return siteGen(conf, route)
}

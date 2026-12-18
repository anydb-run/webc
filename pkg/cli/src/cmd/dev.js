import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import GREEN from '@3-/log/GREEN.js'
import write from '@3-/write'
import { createRsbuild } from '@rsbuild/core'
import { langScan } from '@webc.site/compile/scan.js'
import { rsbuildConf } from '@webc.site/rsbuild'
import { confLoad } from '@webc.site/site/conf.js'
import {
  DEFAULT_CSS_LI,
  DEFAULT_FROM,
  DEFAULT_UI_DIR,
  ERR_COMP_NOT_FOUND
} from '../const.js'
import { htmlTpl, webWrapCode } from '../lib/tpl.js'
import siteDev from '@webc.site/site/dev.js'

export default async ({
  comp = '',
  cwd = process.cwd(),
  ui_dir = DEFAULT_UI_DIR,
  site_dir = 'site',
  conf = '',
  from_lang = DEFAULT_FROM,
  ext = undefined,
  cache_dir: cache_opt = '',
  port = 3000,
  host = '127.0.0.1'
} = {}) => {
  if (!comp) {
    return siteDev({
      cwd,
      ui_dir,
      site_dir,
      conf,
      from_lang,
      ext,
      cache_dir: cache_opt,
      port,
      host
    })
  }
  const base_dir = resolve(cwd),
    comp_dir = resolve(base_dir, ui_dir, comp),
    demo_js = join(comp_dir, 'demo', '_.js'),
    entry_file = existsSync(demo_js) ? demo_js : join(comp_dir, '_.js')

  if (!existsSync(entry_file)) throw [ERR_COMP_NOT_FOUND, comp_dir]

  const lang_li = langScan(join(base_dir, ui_dir), [], from_lang),
    cache_dir = cache_opt
      ? resolve(base_dir, cache_opt)
      : resolve(base_dir, '.cache', 'webc-dev', comp),
    html_file = join(cache_dir, 'index.html'),
    entry_wrap = join(cache_dir, 'entry.js'),
    i18n_file = resolve(base_dir, ui_dir, 'I18n', '_.js'),
    bg_file = resolve(base_dir, ui_dir, 'Bg', '_.js'),
    mount_i18n = comp !== 'I18n' && existsSync(i18n_file),
    mount_bg = existsSync(bg_file)
  let css_li = DEFAULT_CSS_LI
  try {
    css_li = (await confLoad({ cwd: base_dir, site_dir, conf })).css_li
  } catch {}
  const entry_code = webWrapCode({
    ui_root: resolve(base_dir, ui_dir),
    entry_src: entry_file,
    lang_li,
    from_lang,
    dev_watch: true,
    bg_file: mount_bg ? bg_file : '',
    i18n_file: mount_i18n ? i18n_file : '',
    body_pad: true
  })

  write(html_file, htmlTpl(comp, css_li))
  write(entry_wrap, entry_code)

  const web_conf = rsbuildConf({
    cwd: base_dir,
    entry: { index: entry_wrap },
    html_template: html_file,
    from_lang,
    is_prod: false
  })
  web_conf.server = { port, host, printUrls: false }

  const web_rsbuild = await createRsbuild({ rsbuildConfig: web_conf }),
    web_srv = await web_rsbuild.startDevServer(),
    web_url = web_srv.urls[0] ?? 'http://' + host + ':' + web_srv.port + '/'
  GREEN(web_url)
  return { web: web_srv, url: web_url }
}

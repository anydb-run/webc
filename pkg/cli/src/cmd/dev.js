import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import GREEN from '@3-/log/GREEN.js'
import write from '@3-/write'
import { createRsbuild } from '@rsbuild/core'
import { langScan } from '@webc.site/compile/scan.js'
import { devServer, rsbuildConf } from '@webc.site/rsbuild'
import { confLoad, confPath } from '@webc.site/site/conf.js'
import { DEFAULT_FROM } from '@webc.site/compile/const.js'
import { DEFAULT_UI_DIR } from '@webc.site/site/const.js'
import {
  DEFAULT_CSS_LI,
  DEFAULT_SITE_DIR,
  ERR_COMP_NOT_FOUND
} from '../const.js'
import { htmlTpl, webWrapCode } from '../lib/tpl.js'
import siteDev from '@webc.site/site/dev.js'

export default async ({
  comp = '',
  cwd = process.cwd(),
  ui_dir = DEFAULT_UI_DIR,
  site_dir = DEFAULT_SITE_DIR,
  conf = '',
  from_lang,
  cache_dir: cache_opt = '',
  proxy = '',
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
      cache_dir: cache_opt,
      proxy,
      port,
      host
    })
  }
  const base_dir = resolve(cwd),
    ui_root = resolve(base_dir, ui_dir),
    comp_dir = join(ui_root, comp),
    demo_js = join(comp_dir, 'demo', '_.js'),
    entry_file = existsSync(demo_js) ? demo_js : join(comp_dir, '_.js')

  if (!existsSync(entry_file)) throw [ERR_COMP_NOT_FOUND, comp_dir]

  const conf_file = confPath(base_dir, conf, site_dir),
    config =
      conf || existsSync(conf_file)
        ? await confLoad({ cwd: base_dir, conf: conf_file, ui_dir, from_lang })
        : null,
    alias_root = config?.webc_ui_root ?? ui_root,
    from = config?.from ?? from_lang ?? DEFAULT_FROM,
    lang_li = langScan(ui_root, [], from),
    cache_dir = cache_opt
      ? resolve(base_dir, cache_opt)
      : resolve(base_dir, '.cache', 'webc-dev', comp),
    html_file = join(cache_dir, 'index.html'),
    entry_wrap = join(cache_dir, 'entry.js'),
    css_li = config?.css_li ?? DEFAULT_CSS_LI

  write(html_file, htmlTpl(comp, css_li))
  write(entry_wrap, webWrapCode(alias_root, entry_file, lang_li, from, comp))

  const web_conf = rsbuildConf({
    cwd: base_dir,
    entry: { index: entry_wrap },
    html_template: html_file,
    from_lang: from,
    ext_dir: config?.ext_dir,
    extra_alias: { '@webc.site/ui': alias_root }
  })
  web_conf.server = devServer(base_dir, port, host)

  const web_rsbuild = await createRsbuild({ rsbuildConfig: web_conf }),
    web_srv = await web_rsbuild.startDevServer(),
    web_url = web_srv.urls[0] ?? 'http://' + host + ':' + web_srv.port + '/'
  GREEN(web_url)
  return { web: web_srv, url: web_url }
}

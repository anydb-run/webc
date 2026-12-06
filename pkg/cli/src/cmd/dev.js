import { spawn } from 'node:child_process'
import { existsSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import GREEN from '@3-/log/GREEN.js'
import write from '@3-/write'
import { createRsbuild } from '@rsbuild/core'
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { DEFAULT_FROM, DEFAULT_UI_DIR, ERR_COMP_NOT_FOUND } from '../const.js'
import { htmlTpl, lynxWrapCode } from '../lib/tpl.js'
import { siteDev } from './site.js'

const langListOf = (comp_dir, from_lang) => {
  const i18n_dir = join(comp_dir, 'i18n')
  if (!existsSync(i18n_dir)) return [from_lang]
  const li = readdirSync(i18n_dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('.'))
    .map((d) => d.name)
    .sort()
  return li.length > 0 ? li : [from_lang]
}

export default async ({
  comp = '',
  cwd = process.cwd(),
  ui_dir = DEFAULT_UI_DIR,
  from_lang = DEFAULT_FROM,
  cache_dir: cache_opt = '',
  port = 3000,
  host = '127.0.0.1',
  lynx = false,
  desktop = false
} = {}) => {
  if (!comp) {
    return siteDev({
      cwd,
      ui_dir,
      from_lang,
      cache_dir: cache_opt,
      port,
      host
    })
  }
  const use_lynx = lynx || desktop,
    base_dir = resolve(cwd),
    comp_dir = resolve(base_dir, ui_dir, comp),
    demo_js = join(comp_dir, 'demo', '_.js'),
    entry_file = existsSync(demo_js) ? demo_js : join(comp_dir, '_.js')

  if (!existsSync(entry_file)) throw [ERR_COMP_NOT_FOUND, comp_dir]

  const lang_li = langListOf(comp_dir, from_lang),
    cache_dir = cache_opt
      ? resolve(base_dir, cache_opt)
      : resolve(base_dir, '.cache', 'webc-dev', comp),
    html_file = join(cache_dir, 'index.html'),
    entry_wrap = join(cache_dir, 'entry.js'),
    i18n_file = resolve(base_dir, ui_dir, 'I18n', '_.js'),
    bg_file = resolve(base_dir, ui_dir, 'Bg', '_.js'),
    mount_i18n = !use_lynx && comp !== 'I18n' && existsSync(i18n_file),
    mount_bg = !use_lynx && existsSync(bg_file),
    entry_code =
      "import { i18nDevDrop, langConf } from '@webc.site/i18n'\n" +
      (mount_bg ? 'import ' + JSON.stringify(bg_file) + '\n' : '') +
      (mount_i18n
        ? 'import I18n from ' + JSON.stringify(i18n_file) + '\n'
        : '') +
      'import mount from ' +
      JSON.stringify(entry_file) +
      '\n\n' +
      'langConf({ lang_li: ' +
      JSON.stringify(lang_li) +
      ', lang: ' +
      JSON.stringify(from_lang) +
      ' })\n' +
      "if (typeof globalThis.EventSource === 'function') {\n" +
      "  new globalThis.EventSource('/_i18n_watch').onmessage = ({ data }) => {\n" +
      '    if (data) i18nDevDrop(data)\n' +
      '  }\n' +
      '}\n' +
      "Object.assign(document.body.style, { padding: '24px', minHeight: '100vh', boxSizing: 'border-box' })\n" +
      (mount_i18n
        ? "const i18n_bar = document.createElement('div')\n" +
          "Object.assign(i18n_bar.style, { position: 'fixed', top: '16px', right: '16px', zIndex: '1000' })\n" +
          'document.body.append(i18n_bar)\n' +
          'I18n(i18n_bar, ' +
          JSON.stringify(lang_li) +
          ', document.body)\n'
        : '') +
      'mount(document.body)\n'

  write(html_file, htmlTpl(comp))
  write(entry_wrap, entry_code)

  const web_conf = await rsbuildConf({
    cwd: base_dir,
    target: 'web',
    entry: { main: entry_wrap },
    html_template: html_file,
    from_lang,
    is_prod: false
  })
  web_conf.server = { port, host, printUrls: false }

  const web_rsbuild = await createRsbuild({ rsbuildConfig: web_conf }),
    web_srv = await web_rsbuild.startDevServer(),
    web_url = web_srv.urls[0] ?? 'http://' + host + ':' + web_srv.port + '/'
  GREEN(web_url)

  if (!use_lynx) return { web: web_srv, url: web_url }

  const lynx_wrap = join(cache_dir, 'entry-lynx.js'),
    dev_origin = 'http://' + host + ':' + (port + 1)
  write(
    lynx_wrap,
    lynxWrapCode(entry_file, lang_li, from_lang, null, dev_origin)
  )

  const lynx_conf = await rsbuildConf({
    cwd: base_dir,
    target: 'lynx',
    entry: { main: lynx_wrap },
    from_lang,
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })
  lynx_conf.server = { port: port + 1, host, printUrls: false }

  const lynx_rsbuild = await createRsbuild({ rsbuildConfig: lynx_conf }),
    lynx_srv = await lynx_rsbuild.startDevServer(),
    lynx_url = 'http://' + host + ':' + lynx_srv.port + '/main.lynx.bundle',
    lan_ip = lanIpFind(),
    lan_url =
      lan_ip && lan_ip !== host
        ? 'http://' + lan_ip + ':' + lynx_srv.port + '/main.lynx.bundle'
        : ''
  GREEN(lynx_url)
  if (lan_url) GREEN(lan_url)

  let desktop_proc = null
  if (desktop) {
    const lynxtron_dir = join(base_dir, 'desktop', 'lynxtron'),
      lynxtron_bin = join(lynxtron_dir, 'node_modules', '.bin', 'lynxtron')
    if (existsSync(lynxtron_bin)) {
      desktop_proc = spawn(lynxtron_bin, ['.', '--inspect=9222'], {
        cwd: lynxtron_dir,
        env: { ...process.env, WEBC_LYNX_URL: lynx_url, WEBC_TITLE: comp },
        stdio: 'inherit'
      })
      const killDesktop = () => {
        if (desktop_proc && !desktop_proc.killed) desktop_proc.kill('SIGTERM')
      }
      process.on('SIGINT', () => {
        killDesktop()
        process.exit(0)
      })
      process.on('SIGTERM', () => {
        killDesktop()
        process.exit(0)
      })
    } else {
      GREEN('Desktop host not initialized: cd desktop/lynxtron && bun i')
    }
  }

  return {
    web: web_srv,
    url: web_url,
    lynx: lynx_srv,
    lynx_url,
    lan_url,
    desktop_proc
  }
}

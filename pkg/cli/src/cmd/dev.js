import { spawn } from 'node:child_process'
import { existsSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import GREEN from '@3-/log/GREEN.js'
import write from '@3-/write'
import { createRsbuild } from '@rsbuild/core'
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { DEFAULT_FROM, DEFAULT_UI_DIR, ERR_COMP_NOT_FOUND } from '../const.js'
import { siteDev } from './site.js'

const langListOf = (comp_dir, from_lang) => {
    const i18n_dir = join(comp_dir, 'i18n')
    if (!existsSync(i18n_dir)) return [from_lang]
    const li = readdirSync(i18n_dir, { withFileTypes: true })
      .filter((d) => d.isDirectory() && !d.name.startsWith('.'))
      .map((d) => d.name)
      .sort()
    return li.length > 0 ? li : [from_lang]
  },
  htmlTpl = (title) =>
    '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
    title +
    '</title></head><body></body></html>\n',
  lynxDevCode = (entry_src, lang_li, from_lang, port) =>
    "import { langConf, i18nApply } from '@webc.site/i18n'\n" +
    "import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'\n" +
    "import { btsI18nBind, mtsI18nBind } from '@webc.site/lynx/bridge.js'\n" +
    "import { eventDispatch } from '@webc.site/lynx'\n" +
    "import { onDestroy, onMessage, onRenderPage } from '@lynx-js/lynx-runtime/mts'\n" +
    "import { bindPage } from '@lynx-js/lynx-runtime/bts'\n" +
    'import mount from ' +
    JSON.stringify(entry_src) +
    '\n\n' +
    'const LANG_LI = ' +
    JSON.stringify(lang_li) +
    ',\n' +
    '  FROM_LANG = ' +
    JSON.stringify(from_lang) +
    '\n\n' +
    'if (__MAIN_THREAD__) {\n' +
    '  let unmount = null\n' +
    '  mtsI18nBind(onMessage, i18nApply)\n' +
    '  onRenderPage(() => {\n' +
    '    renderFlagSet(true)\n' +
    "    const page = globalThis.__CreatePage('0', 0, {})\n" +
    '    pageInit(page)\n' +
    '    langConf({ lang_li: LANG_LI, lang: FROM_LANG })\n' +
    '    unmount = mount(page)\n' +
    '    renderFlagSet(false)\n' +
    '  })\n' +
    '  onDestroy(() => unmount?.())\n' +
    '  globalThis.__webcEvent = eventDispatch\n' +
    '} else if (__BACKGROUND__) {\n' +
    '  const page = bindPage()\n' +
    '  btsI18nBind(page, {})\n' +
    '}\n'

export default async ({
  comp = '',
  cwd = process.cwd(),
  ui_dir = DEFAULT_UI_DIR,
  from_lang = DEFAULT_FROM,
  port = 3000,
  host = '127.0.0.1',
  lynx = false,
  desktop = false
} = {}) => {
  if (!comp) {
    return siteDev({ cwd, ui_dir, from_lang, port, host })
  }
  const use_lynx = lynx || desktop,
    base_dir = resolve(cwd),
    comp_dir = resolve(base_dir, ui_dir, comp),
    demo_js = join(comp_dir, 'demo', '_.js'),
    entry_file = existsSync(demo_js) ? demo_js : join(comp_dir, '_.js')

  if (!existsSync(entry_file)) throw [ERR_COMP_NOT_FOUND, comp_dir]

  const lang_li = langListOf(comp_dir, from_lang),
    cache_dir = resolve(base_dir, '.cache', 'webc-dev', comp),
    html_file = join(cache_dir, 'index.html'),
    entry_wrap = join(cache_dir, 'entry.js'),
    entry_code =
      "import { i18nDevDrop, langConf } from '@webc.site/i18n'\n" +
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

  const lynx_wrap = join(cache_dir, 'entry-lynx.js')
  write(lynx_wrap, lynxDevCode(entry_file, lang_li, from_lang, port + 1))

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
        env: { ...process.env, WEBC_LYNX_URL: lynx_url },
        stdio: 'inherit'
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

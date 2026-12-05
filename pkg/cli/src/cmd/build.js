import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import write from '@3-/write'
import { createRsbuild } from '@rsbuild/core'
import { rsbuildConf } from '@webc.site/rsbuild'
import {
  DEFAULT_FROM,
  DEFAULT_OUT,
  DEFAULT_SUFFIX,
  DEFAULT_UI_DIR,
  ERR_COMP_NOT_FOUND
} from '../const.js'
import i18nBuild from './i18n.js'

const defaultEntryFind = (base_dir, ui_dir) => {
    const root = resolve(base_dir, ui_dir)
    if (!existsSync(root)) return ''
    for (const entry of readdirSync(root, { withFileTypes: true })) {
      if (!entry.isDirectory() || entry.name.startsWith('.')) continue
      const demo = join(root, entry.name, 'demo', '_.js')
      if (existsSync(demo)) return demo
      const comp = join(root, entry.name, '_.js')
      if (existsSync(comp)) return comp
    }
    return ''
  },
  htmlTpl = (title) =>
    '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
    title +
    '</title></head><body></body></html>\n',
  lynxWrapCode = (entry_src, lang_li, from_lang, lang_map) =>
    "import { langConf, i18nApply } from '@webc.site/i18n'\n" +
    "import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'\n" +
    "import { btsI18nBind, mtsI18nBind } from '@webc.site/lynx/bridge.js'\n" +
    "import { eventDispatch } from '@webc.site/lynx'\n" +
    "import { onDestroy, onMessage, onRenderPage } from '@lynx-js/lynx-runtime/mts'\n" +
    "import { bindPage } from '@lynx-js/lynx-runtime/bts'\n" +
    'import mount from ' +
    JSON.stringify(entry_src) +
    '\n\n' +
    'const LANG_MAP = ' +
    JSON.stringify(lang_map) +
    ',\n' +
    '  LANG_LI = ' +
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
    '    langConf({ lang_li: LANG_LI, lang: FROM_LANG, lang_map: LANG_MAP })\n' +
    '    unmount = mount(page)\n' +
    '    renderFlagSet(false)\n' +
    '  })\n' +
    '  onDestroy(() => unmount?.())\n' +
    '  globalThis.__webcEvent = eventDispatch\n' +
    '} else if (__BACKGROUND__) {\n' +
    '  const page = bindPage()\n' +
    '  btsI18nBind(page, LANG_MAP)\n' +
    '}\n'

export default async ({
  entry = '',
  dir_li = [DEFAULT_UI_DIR],
  cwd = process.cwd(),
  from_lang = DEFAULT_FROM,
  target = 'web',
  suffix = DEFAULT_SUFFIX,
  out = DEFAULT_OUT,
  s3 = false,
  tran = false,
  lang_base = '/',
  desktop = false
}) => {
  const base_dir = resolve(cwd),
    eff_target = desktop && target === 'web' ? 'all' : target,
    i18n_out = join(out, 'i18n'),
    i18n_summary = await i18nBuild({
      dir_li,
      cwd: base_dir,
      from_lang,
      target: eff_target,
      mode: 'prod',
      suffix,
      out: i18n_out,
      s3,
      tran
    }),
    target_li = eff_target === 'all' ? ['web', 'lynx'] : [eff_target],
    primary = i18n_summary.web ?? i18n_summary.lynx,
    entry_src = entry
      ? resolve(base_dir, entry)
      : defaultEntryFind(base_dir, dir_li[0])

  if (!entry_src || !existsSync(entry_src)) {
    throw [ERR_COMP_NOT_FOUND, entry || dir_li[0]]
  }

  const cache_dir = resolve(base_dir, '.cache', 'webc-build'),
    html_file = join(cache_dir, 'index.html'),
    entry_wrap = join(cache_dir, 'entry.js'),
    lynx_wrap = join(cache_dir, 'entry-lynx.js'),
    lang_map = primary.lang_map,
    lang_li = Object.keys(lang_map).sort(),
    entry_code =
      "import { langConf } from '@webc.site/i18n'\n" +
      'import mount from ' +
      JSON.stringify(entry_src) +
      '\n\n' +
      'langConf({ lang_li: ' +
      JSON.stringify(lang_li) +
      ', lang: ' +
      JSON.stringify(from_lang) +
      ', lang_map: ' +
      JSON.stringify(lang_map) +
      ', base: ' +
      JSON.stringify(s3 ? '' : lang_base) +
      ' })\n' +
      'mount(document.body)\n'

  write(html_file, htmlTpl('WebC'))
  write(entry_wrap, entry_code)
  if (target_li.includes('lynx')) {
    const lynx_map = (i18n_summary.lynx ?? primary).lang_map
    write(lynx_wrap, lynxWrapCode(entry_src, lang_li, from_lang, lynx_map))
  }

  for (const t of target_li) {
    const rsbuild_config = await rsbuildConf({
        cwd: base_dir,
        target: t,
        entry: { main: t === 'lynx' ? lynx_wrap : entry_wrap },
        html_template: t === 'web' ? html_file : undefined,
        out_dir: out,
        from_lang,
        is_prod: true,
        manifest: (i18n_summary[t] ?? primary).manifest
      }),
      rsbuild = await createRsbuild({ rsbuildConfig: rsbuild_config })
    await rsbuild.build()
  }
  const abs_out = resolve(base_dir, out)
  let desktop_bundle = ''
  if (desktop) {
    const src_bundle = join(abs_out, 'lynx', 'main.lynx.bundle'),
      desktop_dir = join(base_dir, 'desktop', 'lynxtron')
    if (existsSync(src_bundle)) {
      mkdirSync(desktop_dir, { recursive: true })
      desktop_bundle = join(desktop_dir, 'main.lynx.bundle')
      copyFileSync(src_bundle, desktop_bundle)
    }
  }
  return {
    out_dir: abs_out,
    i18n: i18n_summary,
    desktop_bundle
  }
}

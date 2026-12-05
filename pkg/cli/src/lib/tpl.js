// Render minimal HTML host document for Web bundles and dev entries
export const htmlTpl = (title) =>
    '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
    title +
    '</title></head><body></body></html>\n',
  // Generate Lynx MTS/BTS dual-thread wrapper entry (lang_map is null in dev mode)
  lynxWrapCode = (entry_src, lang_li, from_lang, lang_map = null) =>
    "import { langConf, i18nApply } from '@webc.site/i18n'\n" +
    "import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'\n" +
    "import { btsI18nBind, mtsI18nBind } from '@webc.site/lynx/bridge.js'\n" +
    "import { eventDispatch } from '@webc.site/lynx'\n" +
    "import { onDestroy, onMessage, onRenderPage } from '@lynx-js/lynx-runtime/mts'\n" +
    "import { bindPage } from '@lynx-js/lynx-runtime/bts'\n" +
    'import mount from ' +
    JSON.stringify(entry_src) +
    '\n\n' +
    (lang_map
      ? 'const LANG_MAP = ' + JSON.stringify(lang_map) + ',\n  '
      : 'const ') +
    'LANG_LI = ' +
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
    (lang_map
      ? '    langConf({ lang_li: LANG_LI, lang: FROM_LANG, lang_map: LANG_MAP })\n'
      : '    langConf({ lang_li: LANG_LI, lang: FROM_LANG })\n') +
    '    unmount = mount(page)\n' +
    '    renderFlagSet(false)\n' +
    '  })\n' +
    '  onDestroy(() => unmount?.())\n' +
    '  globalThis.__webcEvent = eventDispatch\n' +
    '} else if (__BACKGROUND__) {\n' +
    '  const page = bindPage()\n' +
    (lang_map
      ? '  btsI18nBind(page, LANG_MAP)\n'
      : '  btsI18nBind(page, {})\n') +
    '}\n'

// Render minimal HTML host document for Web bundles and dev entries
export const htmlTpl = (title) =>
    '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
    title +
    '</title></head><body></body></html>\n',
  // Generate Web entry wrapper bootstrapping @webc.site/i18n and mounting root component
  webWrapCode = ({
    entry_src,
    lang_li,
    from_lang,
    lang_map = null,
    lang_base = '/',
    dev_watch = false,
    bg_file = '',
    i18n_file = '',
    body_pad = false
  }) => {
    const i18n_imports = dev_watch ? 'i18nDevDrop, langConf' : 'langConf',
      conf_fields = [
        'lang_li: ' + JSON.stringify(lang_li),
        'lang: ' + JSON.stringify(from_lang),
        ...(lang_map
          ? [
              'lang_map: ' + JSON.stringify(lang_map),
              'base: ' + JSON.stringify(lang_base)
            ]
          : [])
      ].join(', ')

    return (
      'import { ' +
      i18n_imports +
      " } from '@webc.site/i18n'\n" +
      (bg_file ? 'import ' + JSON.stringify(bg_file) + '\n' : '') +
      (i18n_file
        ? 'import I18n from ' + JSON.stringify(i18n_file) + '\n'
        : '') +
      'import mount from ' +
      JSON.stringify(entry_src) +
      '\n\n' +
      'langConf({ ' +
      conf_fields +
      ' })\n' +
      (dev_watch
        ? "if (typeof globalThis.EventSource === 'function') {\n" +
          "  new globalThis.EventSource('/_i18n_watch').onmessage = ({ data }) => {\n" +
          '    if (data) i18nDevDrop(data)\n' +
          '  }\n' +
          '}\n'
        : '') +
      (body_pad
        ? "Object.assign(document.body.style, { padding: '24px', minHeight: '100vh', boxSizing: 'border-box' })\n"
        : '') +
      (i18n_file
        ? "const i18n_bar = document.createElement('div')\n" +
          "Object.assign(i18n_bar.style, { position: 'fixed', top: '16px', right: '16px', zIndex: '1000' })\n" +
          'document.body.append(i18n_bar)\n' +
          'I18n(i18n_bar, ' +
          JSON.stringify(lang_li) +
          ', document.body)\n'
        : '') +
      'mount(document.body)\n'
    )
  },
  // Generate Lynx MTS/BTS dual-thread wrapper entry (uses dev_origin when lang_map is null)
  lynxWrapCode = (
    entry_src,
    lang_li,
    from_lang,
    lang_map = null,
    dev_origin = ''
  ) => {
    const is_dev = !lang_map && Boolean(dev_origin),
      bridge_imports = is_dev
        ? 'btsDevI18nBind, btsI18nBind, mtsDevLoad, mtsI18nBind'
        : 'btsI18nBind, mtsI18nBind',
      mts_imports = is_dev
        ? 'onDestroy, onMessage, onRenderPage, sendMessage'
        : 'onDestroy, onMessage, onRenderPage',
      web_imports = is_dev ? '$style' : '',
      consts =
        (lang_map ? 'LANG_MAP = ' + JSON.stringify(lang_map) + ',\n  ' : '') +
        (is_dev ? 'DEV_ORIGIN = ' + JSON.stringify(dev_origin) + ',\n  ' : '') +
        'LANG_LI = ' +
        JSON.stringify(lang_li) +
        ',\n' +
        '  FROM_LANG = ' +
        JSON.stringify(from_lang),
      lang_conf_arg = lang_map
        ? '{ lang_li: LANG_LI, lang: FROM_LANG, lang_map: LANG_MAP }'
        : is_dev
          ? '{ lang_li: LANG_LI, lang: FROM_LANG, dev_load }'
          : '{ lang_li: LANG_LI, lang: FROM_LANG }',
      stage_block = is_dev
        ? "    $style(page, {\n      display: 'flex',\n      flexDirection: 'column',\n      alignItems: 'center',\n      justifyContent: 'center',\n      width: '100%',\n      height: '100%',\n      padding: '32px',\n      backgroundColor: '#f3f5f8',\n      boxSizing: 'border-box'\n    })\n"
        : ''

    return (
      "import { langConf, i18nApply } from '@webc.site/i18n'\n" +
      (web_imports
        ? 'import { ' + web_imports + " } from '@webc.site/web'\n"
        : '') +
      "import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'\n" +
      'import { ' +
      bridge_imports +
      " } from '@webc.site/lynx/bridge.js'\n" +
      "import { eventDispatch } from '@webc.site/lynx'\n" +
      'import { ' +
      mts_imports +
      " } from '@lynx-js/lynx-runtime/mts'\n" +
      "import { bindPage } from '@lynx-js/lynx-runtime/bts'\n" +
      'import mount from ' +
      JSON.stringify(entry_src) +
      '\n\n' +
      'const ' +
      consts +
      '\n\n' +
      'if (__MAIN_THREAD__) {\n' +
      '  let unmount = null\n' +
      '  mtsI18nBind(onMessage, i18nApply)\n' +
      (is_dev
        ? '  const dev_load = mtsDevLoad(sendMessage, onMessage)\n'
        : '') +
      '  onRenderPage(() => {\n' +
      '    renderFlagSet(true)\n' +
      "    const page = globalThis.__CreatePage('0', 0, {})\n" +
      '    pageInit(page)\n' +
      stage_block +
      '    langConf(' +
      lang_conf_arg +
      ')\n' +
      '    unmount = mount(page)\n' +
      '    renderFlagSet(false)\n' +
      '  })\n' +
      '  onDestroy(() => unmount?.())\n' +
      '  globalThis.__webcEvent = eventDispatch\n' +
      '} else if (__BACKGROUND__) {\n' +
      '  const page = bindPage()\n' +
      (lang_map
        ? '  btsI18nBind(page, LANG_MAP)\n'
        : is_dev
          ? '  btsDevI18nBind(page, DEV_ORIGIN)\n'
          : '  btsI18nBind(page, {})\n') +
      '}\n'
    )
  }

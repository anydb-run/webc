import { i18nBootCode } from '@webc.site/rsbuild/boot.js'

const escAttr = (s) =>
  String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

// Render minimal HTML host document for Web bundles and dev entries
export const htmlTpl = (title, css_li = []) =>
    '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
    escAttr(title) +
    '</title>' +
    css_li
      .map((href) => '<link rel="stylesheet" href="' + escAttr(href) + '">')
      .join('') +
    '</head><body></body></html>\n',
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
  }) =>
    (bg_file ? 'import ' + JSON.stringify(bg_file) + '\n' : '') +
    (i18n_file ? 'import I18n from ' + JSON.stringify(i18n_file) + '\n' : '') +
    'import mount from ' +
    JSON.stringify(entry_src) +
    '\n' +
    i18nBootCode({
      lang_li,
      from_lang,
      lang_map,
      lang_base,
      dev_watch
    }) +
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

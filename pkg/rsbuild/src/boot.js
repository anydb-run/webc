import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { I18N_WATCH_PATH } from './plugin.js'

const WS_PKG_ROOT = resolve(import.meta.dirname, '..', '..'),
  RUNTIME_SPEC_LI = [
    ['@webc.site/rsbuild/css.js', 'css.js', join('rsbuild', 'src', 'css.js')],
    ['@webc.site/i18n', 'i18n.js', join('i18n', 'src', 'state.js')],
    ['@webc.site/pugc/rt.js', 'pugc.js', join('pugc', 'src', 'rt.js')]
  ],
  specResolve = (spec, ws_rel) => {
    try {
      return fileURLToPath(import.meta.resolve(spec))
    } catch {
      return join(WS_PKG_ROOT, ws_rel)
    }
  }

// Resolve @webc.site runtime entrypoints once for Rsbuild aliases and dl/ runtime copies
export const runtimeMapBuild = () => {
    const alias = {},
      dl_map = {}
    for (const [spec, dl_file, ws_rel] of RUNTIME_SPEC_LI) {
      const abs_path = specResolve(spec, ws_rel)
      alias[spec] = abs_path
      dl_map[spec] = [dl_file, abs_path]
    }
    return { alias, dl_map }
  },
  // Generate @webc.site/i18n boot prelude shared between dev entries and SSG site entries
  i18nBootCode = ({
    lang_li,
    from_lang = '',
    lang_expr = '',
    lang_map = null,
    lang_hash_li = null,
    lang_base = '/',
    dev_watch = false
  }) => {
    const imports = dev_watch ? 'i18nDevDrop, langConf' : 'langConf',
      conf_li = [
        'lang_li: ' + JSON.stringify(lang_li),
        ...(lang_expr ? ['lang: ' + lang_expr] : []),
        ...(from_lang ? ['from_lang: ' + JSON.stringify(from_lang)] : []),
        ...(lang_hash_li
          ? [
              'lang_hash_li: ' + JSON.stringify(lang_hash_li),
              'base: ' + JSON.stringify(lang_base)
            ]
          : lang_map
            ? [
                'lang_map: ' + JSON.stringify(lang_map),
                'base: ' + JSON.stringify(lang_base)
              ]
            : [])
      ].join(', ')

    return (
      'import { ' +
      imports +
      " } from '@webc.site/i18n'\n" +
      (dev_watch
        ? "if (typeof globalThis.EventSource === 'function') {\n" +
          '  const _es = new globalThis.EventSource(' +
          JSON.stringify(I18N_WATCH_PATH) +
          ')\n' +
          '  _es.onmessage = ({ data }) => {\n' +
          '    if (data) i18nDevDrop(data)\n' +
          '  }\n' +
          "  globalThis.addEventListener?.('pagehide', () => _es.close(), { once: true })\n" +
          '}\n'
        : '') +
      'langConf({ ' +
      conf_li +
      ' })\n'
    )
  }

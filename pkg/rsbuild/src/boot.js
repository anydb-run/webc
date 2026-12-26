import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { I18N_ENTRY, I18N_DEV } from '@webc.site/compile/entry.js'
import { I18N_WATCH_PATH } from './const.js'

const RUNTIME_SPEC_LI = [
  ['@webc.site/rsbuild/css.js', 'css.js'],
  ['@webc.site/pugc/rt.js', 'pugc.js']
]

// Resolve @webc.site runtime entrypoints once for Rsbuild aliases and dl/ runtime copies
export const runtimeMapBuild = () => {
    const alias = {},
      dl_map = {}
    for (const [spec, dl_file] of RUNTIME_SPEC_LI) {
      const abs_path = fileURLToPath(import.meta.resolve(spec))
      alias[spec] = abs_path
      dl_map[spec] = [dl_file, abs_path]
    }
    return { alias, dl_map }
  },
  langImport = (ui_root, name_li, entry = I18N_ENTRY) =>
    'import { ' +
    name_li.join(', ') +
    ' } from ' +
    JSON.stringify(join(ui_root, entry)),
  // Generate the language boot prelude shared between dev entries and SSG site entries
  i18nBootCode = ({
    ui_root,
    lang_li,
    from_lang = '',
    lang_expr = '',
    lang_hash_li = null,
    lang_base = '/',
    dev_watch = false
  }) => {
    const import_li = ['init as initLang'],
      lines = [],
      args = [JSON.stringify(lang_li), JSON.stringify(from_lang)]
    if (lang_expr) args.push(lang_expr)
    if (dev_watch) {
      import_li.push('devWatch')
      lines.push('devWatch(' + JSON.stringify(I18N_WATCH_PATH) + ')')
    }
    if (lang_hash_li) {
      import_li.push('setPacks')
      lines.push(
        'setPacks(' +
          JSON.stringify(lang_base) +
          ', ' +
          JSON.stringify(lang_hash_li) +
          ')'
      )
    }
    return [
      langImport(ui_root, import_li, dev_watch ? I18N_DEV : I18N_ENTRY),
      ...lines,
      'initLang(' + args.join(', ') + ')',
      ''
    ].join('\n')
  }

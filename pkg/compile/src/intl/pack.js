import { MODE_DEV, MODE_PROD } from '../const.js'
import { sha } from '../fs.js'
import { compileCompLang, listCode, wrapWebModule } from './compile.js'

const compile = (
  { comp_key, fb_li, lang_map },
  lang,
  named,
  diag_li,
  missing
) =>
  compileCompLang(fb_li, lang_map.get(lang), named, (key) =>
    missing
      ? missing(comp_key, lang, key)
      : diag_li?.push(
          lang + ': ' + comp_key + '.' + key + ' missing, filled from fallback'
        )
  )

export const compAssets = (
    comp,
    lang_li = comp.lang_li,
    named = false,
    diag_li,
    missing
  ) =>
    lang_li.map((lang) => ({
      lang,
      comp_key: comp.comp_key,
      filename: comp.comp_key + '/' + lang + '.js',
      code: wrapWebModule(...compile(comp, lang, named, diag_li, missing))
    })),
  packBuild = (
    comp_li,
    mode,
    demo_only,
    suffix,
    diag_li,
    only_lang_li,
    missing
  ) => {
    const lang_li = only_lang_li?.length
      ? only_lang_li
      : demo_only && mode !== MODE_PROD
        ? undefined
        : [...new Set(comp_li.flatMap((comp) => comp.lang_li))].sort()
    if (mode !== MODE_PROD)
      return comp_li.flatMap((comp) =>
        compAssets(comp, lang_li, mode === MODE_DEV, diag_li, missing)
      )
    return lang_li.map((lang) => {
      const code = wrapWebModule(
        ...listCode(comp_li, (comp) =>
          compile(comp, lang, false, diag_li, missing)
        )
      )
      return suffix === null
        ? { lang, code }
        : { lang, filename: sha(code) + suffix, code }
    })
  }

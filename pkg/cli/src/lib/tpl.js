import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { i18nBootCode } from '@webc.site/rsbuild/boot.js'
import { attrEsc } from '@webc.site/compile/escape.js'

// Render minimal HTML host document for Web bundles and dev entries
export const htmlTpl = (title, css_li) =>
    '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
    attrEsc(title) +
    '</title>' +
    css_li
      .map((href) => '<link rel="stylesheet" href="' + attrEsc(href) + '">')
      .join('') +
    '<style>body{padding:24px;min-height:100dvh;box-sizing:border-box}#LangBar{position:fixed;top:16px;inset-inline-end:16px;z-index:1000}</style></head><body></body></html>\n',
  webWrapCode = (ui_root, entry, lang_li, from_lang, comp) => {
    const bg = join(ui_root, 'Bg/_.js'),
      picker = join(ui_root, 'I18n/_.js'),
      lines = [i18nBootCode({ ui_root, lang_li, from_lang, dev_watch: true })]
    if (existsSync(bg)) lines.push('import ' + JSON.stringify(bg))
    if (comp !== 'I18n' && existsSync(picker))
      lines.push(
        'import I18n from ' + JSON.stringify(picker),
        'const bar = document.createElement("div")',
        'bar.id = "LangBar"',
        'document.body.append(bar)',
        'I18n(bar,' + JSON.stringify(lang_li) + ', document.body)'
      )
    lines.push(
      'import demoMount from ' +
        JSON.stringify(join(ui_root, '_demo/mount.js')),
      'const host = document.createElement("div")',
      'document.body.append(host)',
      'demoMount(host, () => import(' + JSON.stringify(entry) + '))'
    )
    return lines.join('\n')
  }

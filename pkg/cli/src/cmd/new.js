import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import write from '@3-/write'
import { DEFAULT_FROM, DEFAULT_UI_DIR, ERR_CLI } from '../const.js'

const tplJs = (name) =>
    "import './_.styl'\n" +
    "import { $add, $cls, $div, $txt } from '@webc.site/web'\n" +
    "import { $i18n } from '@webc.site/i18n'\n\n" +
    'const C_ROOT = ' +
    JSON.stringify(name) +
    '\n\n' +
    '// Mount ' +
    name +
    ' into dom and return cleanup callback\n' +
    'export default (dom) => {\n' +
    '  const root = $div()\n' +
    '  $cls(root, C_ROOT)\n' +
    '  $add(dom, root)\n\n' +
    '  const un_lang = $i18n((title) => {\n' +
    '    $txt(root, title)\n' +
    '  })\n\n' +
    '  return () => {\n' +
    '    un_lang()\n' +
    '  }\n' +
    '}\n',
  tplStyl = (name) => '.' + name + '\n  display flex\n  align-items center\n',
  tplNt = (name) => 'title: ' + name + '\n',
  tplDemoJs = (name) =>
    "import './_.styl'\n" +
    "import { $add, $b, $div, $on, $txt } from '@webc.site/web'\n" +
    "import { langSet } from '@webc.site/i18n'\n" +
    'import ' +
    name +
    " from '../_.js'\n\n" +
    'export default (dom) => {\n' +
    '  const wrap = $div(' +
    JSON.stringify(name + 'Demo') +
    '),\n' +
    "    bar = $div('Bar'),\n" +
    "    btn_zh = $b('LangBtn'),\n" +
    "    btn_en = $b('LangBtn'),\n" +
    '    slot = $div()\n\n' +
    "  $txt(btn_zh, '中文')\n" +
    "  $txt(btn_en, 'English')\n" +
    '  $add(bar, btn_zh, btn_en)\n' +
    '  $add(wrap, bar, slot)\n' +
    '  $add(dom, wrap)\n\n' +
    "  const un_zh = $on(btn_zh, 'tap', () => langSet('zh')),\n" +
    "    un_en = $on(btn_en, 'tap', () => langSet('en')),\n" +
    '    un_comp = ' +
    name +
    '(slot)\n\n' +
    '  return () => {\n' +
    '    un_zh()\n' +
    '    un_en()\n' +
    '    un_comp()\n' +
    '  }\n' +
    '}\n',
  tplDemoStyl = (name) =>
    '.' +
    name +
    'Demo\n  display flex\n  flex-direction column\n  gap 12px\n  padding 24px\n'

export default (
  name,
  cwd = process.cwd(),
  ui_dir = DEFAULT_UI_DIR,
  from_lang = DEFAULT_FROM
) => {
  if (!name) throw [ERR_CLI, 'missing component name']
  const comp_dir = resolve(cwd, ui_dir, name)
  if (existsSync(comp_dir)) throw [ERR_CLI, 'component exists: ' + comp_dir]

  write(join(comp_dir, '_.js'), tplJs(name))
  write(join(comp_dir, '_.styl'), tplStyl(name))
  write(join(comp_dir, 'i18n', from_lang, '_.nt'), tplNt(name))
  write(join(comp_dir, 'demo', '_.js'), tplDemoJs(name))
  write(join(comp_dir, 'demo', '_.styl'), tplDemoStyl(name))
  return comp_dir
}

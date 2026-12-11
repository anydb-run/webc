import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import write from '@3-/write'
import { DEFAULT_FROM, DEFAULT_UI_DIR, ERR_CLI } from '../const.js'

const tplJs = (name) =>
    "import './_.styl'\n" +
    "import { $add, $div, $rm, $txt, $un } from '../dom/_.js'\n" +
    "import { $i18n } from '@webc.site/i18n'\n\n" +
    'const C_ROOT = ' +
    JSON.stringify(name) +
    '\n\n' +
    '// Mount ' +
    name +
    ' into dom and return unmount callback\n' +
    'export default (dom) => {\n' +
    '  const root = $div(C_ROOT)\n' +
    '  $add(dom, root)\n\n' +
    '  return $un([$i18n((title) => $txt(root, title))], () => $rm(dom, root))\n' +
    '}\n',
  tplStyl = (name) => '.' + name + '\n  display flex\n  align-items center\n',
  tplNt = (name) => 'title: ' + name + '\n',
  tplReadme = (name) =>
    '# 轻量函数式 Web 组件\n\n基于纯函数与 `@webc.site/i18n` 的 `' +
    name +
    '` 组件。\n\n```js\nconst unmount = ' +
    name +
    '(document.body)\n```\n',
  tplDemoNt = () => 'hint: 交互演示\n',
  tplDemoJs = (name) =>
    "import './_.styl'\n" +
    "import { $add, $div, $rm, $txt, $un } from '../../dom/_.js'\n" +
    "import { $i18n } from '@webc.site/i18n'\n" +
    'import ' +
    name +
    " from '../_.js'\n\n" +
    '// Standalone demo for ' +
    name +
    '\nexport default (dom) => {\n' +
    '  const wrap = $div(' +
    JSON.stringify(name + 'Demo') +
    '),\n' +
    "    note = $div('Note'),\n" +
    '    slot = $div()\n\n' +
    '  $add(wrap, note, slot)\n' +
    '  $add(dom, wrap)\n\n' +
    '  return $un([$i18n((hint) => $txt(note, hint)), ' +
    name +
    '(slot)], () =>\n' +
    '    $rm(dom, wrap)\n' +
    '  )\n' +
    '}\n',
  tplDemoStyl = (name) =>
    '.' +
    name +
    'Demo\n  display flex\n  flex-direction column\n  gap 12px\n  padding 24px\n\n  .Note\n    font-size 13px\n    color #666\n'

// Generate standalone component directory scaffold under ui_dir/<name>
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
  write(join(comp_dir, 'i18n', from_lang, 'README.md'), tplReadme(name))
  write(join(comp_dir, 'demo', '_.js'), tplDemoJs(name))
  write(join(comp_dir, 'demo', '_.styl'), tplDemoStyl(name))
  write(join(comp_dir, 'demo', 'i18n', from_lang, '_.nt'), tplDemoNt())
  return comp_dir
}

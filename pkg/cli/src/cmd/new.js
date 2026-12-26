import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { DEFAULT_FROM, DEFAULT_UI_DIR, ERR_CLI } from '../const.js'

const COMP_GROUP = 'site/compGroup.js',
  DRAFT_HEAD = '---\npublish: false\n---\n\n',
  tplJs = (name) =>
    "import './_.styl'\n" +
    "import { $add, $div, $txt, $unRoot } from '../dom/_.js'\n" +
    "import { $i18n } from '../$i18n/_.js'\n\n" +
    'const C_ROOT = ' +
    JSON.stringify(name) +
    '\n\n' +
    '// Mount ' +
    name +
    ' into dom and return unmount callback\n' +
    'export default (dom) => {\n' +
    '  const root = $div(C_ROOT)\n' +
    '  $add(dom, root)\n\n' +
    '  return $unRoot(root, [$i18n((title) => $txt(root, title))])\n' +
    '}\n',
  tplStyl = (name) => '.' + name + '\n  display flex\n  align-items center\n',
  tplNt = (name) => 'title: ' + name + '\n',
  tplReadme = (name) =>
    DRAFT_HEAD +
    '# 轻量函数式组件\n\n基于纯函数与 `$i18n` 的 `' +
    name +
    '` 组件。\n\n```js\nconst unmount = ' +
    name +
    '(document.body)\n```\n',
  tplDemoNt = () => 'hint: 交互演示\n',
  tplDemoJs = (name) =>
    "import './_.styl'\n" +
    "import { $add, $div, $txt, $unRoot } from '../../dom/_.js'\n" +
    "import { $i18n } from '../../$i18n/_.js'\n" +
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
    '  return $unRoot(wrap, [$i18n((hint) => $txt(note, hint)), ' +
    name +
    '(slot)])\n' +
    '}\n',
  tplDemoStyl = (name) =>
    '.' +
    name +
    'Demo\n  display flex\n  flex-direction column\n  gap 12px\n  padding 24px\n\n  .Note\n    font-size 13px\n    color #666\n',
  // Register a new module inside site/compGroup.js when present.
  groupRegister = (group_file, src, name, cat) => {
    const target = cat || (/^[a-z]/.test(name) ? 'cat_js' : '')
    if (!target || !src) return
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    if (new RegExp('[\'"]' + escaped + '[\'"]').test(src)) return
    const cat_esc = target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
      re = new RegExp('([\'"]' + cat_esc + '[\'"]\\s*,\\s*\\[)([^\\]]*)(\\])'),
      match = re.exec(src)
    if (!match) throw [ERR_CLI, 'unknown category: ' + target]
    const [full, head, body, tail] = match,
      trimmed = body.trimEnd(),
      next_body = body.trim()
        ? trimmed.endsWith(',')
          ? trimmed + "\n        '" + name + "'\n      "
          : body.includes('\n')
            ? trimmed + ",\n        '" + name + "'\n      "
            : trimmed + ", '" + name + "'"
        : "'" + name + "'"
    write(
      group_file,
      src.slice(0, match.index) +
        head +
        next_body +
        tail +
        src.slice(match.index + full.length)
    )
  }

// Generate standalone component directory scaffold under ui_dir/<name>
export default async (
  name,
  cwd = process.cwd(),
  ui_dir = DEFAULT_UI_DIR,
  from_lang = DEFAULT_FROM,
  cat = ''
) => {
  if (!name || !/^[A-Za-z0-9_$-][A-Za-z0-9_.$-]*$/.test(name))
    throw [ERR_CLI, 'invalid component name: ' + name]
  const comp_dir = resolve(cwd, ui_dir, name)
  if (existsSync(comp_dir)) throw [ERR_CLI, 'component exists: ' + comp_dir]

  const group_file = join(cwd, COMP_GROUP),
    target_cat = cat || (/^[a-z]/.test(name) ? 'cat_js' : '')
  let group_src = ''
  if (target_cat && existsSync(group_file)) {
    group_src = await read(group_file)
    const cat_esc = target_cat.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    if (!new RegExp('[\'"]' + cat_esc + '[\'"]\\s*,\\s*\\[').test(group_src))
      throw [ERR_CLI, 'unknown category: ' + target_cat]
  }

  const entry = join(comp_dir, '_.js'),
    readme = join(comp_dir, 'i18n', from_lang, 'README.md')
  if (/^[a-z]/.test(name)) {
    write(entry, 'export default (value) => value\n')
    write(
      readme,
      DRAFT_HEAD + '# 轻量纯脚本工具\n\n```js\n' + name + '(value)\n```\n'
    )
    groupRegister(group_file, group_src, name, cat)
    return comp_dir
  }

  write(entry, tplJs(name))
  write(join(comp_dir, '_.styl'), tplStyl(name))
  write(join(comp_dir, 'i18n', from_lang, '_.nt'), tplNt(name))
  write(readme, tplReadme(name))
  write(join(comp_dir, 'demo', '_.js'), tplDemoJs(name))
  write(join(comp_dir, 'demo', '_.styl'), tplDemoStyl(name))
  write(join(comp_dir, 'demo', 'i18n', from_lang, '_.nt'), tplDemoNt())
  groupRegister(group_file, group_src, name, cat)
  return comp_dir
}

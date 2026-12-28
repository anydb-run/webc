import read from '@1-/read'
import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import write from '@3-/write'
import { siteInputs } from '@webc.site/site/conf.js'
import { DEFAULT_UI_DIR } from '@webc.site/site/const.js'
import { ERR_CLI } from '../const.js'

const COMP_GROUP = 'site/compGroup.js',
  DRAFT_HEAD = '---\npublish: false\n---\n\n',
  tplJs = (name) =>
    "import './_.styl'\n" +
    "import { $add, $div, $txt, $unRoot } from '@webc.site/ui/dom/_.js'\n" +
    "import { $i18n } from '@webc.site/ui/$i18n/_.js'\n\n" +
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
    '` 组件。\n\n```js\nconst unmount = mount(document.body)\n```\n',
  tplDemoNt = () => 'hint: 交互演示\n',
  tplDemoJs = (name) =>
    "import './_.styl'\n" +
    "import { $add, $div, $txt, $unRoot } from '@webc.site/ui/dom/_.js'\n" +
    "import { $i18n } from '@webc.site/ui/$i18n/_.js'\n" +
    "import mount from '../_.js'\n\n" +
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
    '  return $unRoot(wrap, [$i18n((hint) => $txt(note, hint)), mount(slot)])\n' +
    '}\n',
  tplDemoStyl = (name) =>
    '.' +
    name +
    'Demo\n  display flex\n  flex-direction column\n  gap 12px\n  padding 24px\n\n  .Note\n    font-size 13px\n    color #666\n',
  // Register a new module inside site/compGroup.js when present.
  groupRegister = async (group_file, name, target) => {
    if (!target || !existsSync(group_file)) return
    const src = await read(group_file),
      escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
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
  override,
  cat = ''
) => {
  if (!name || !/^[A-Za-z$][A-Za-z0-9_.$-]*$/.test(name))
    throw [ERR_CLI, 'invalid component name: ' + name]
  const comp_dir = resolve(cwd, ui_dir, name)
  if (existsSync(comp_dir)) throw [ERR_CLI, 'component exists: ' + comp_dir]

  const [, , from] = siteInputs(join(cwd, 'site')),
    from_lang = override ?? from,
    group_file = join(cwd, COMP_GROUP),
    target_cat = cat || (/^[a-z]/.test(name) ? 'cat_js' : '')
  await groupRegister(group_file, name, target_cat)

  const entry = join(comp_dir, '_.js'),
    readme = join(comp_dir, 'i18n', from_lang, 'README.md')
  if (/^[a-z]/.test(name)) {
    write(entry, 'export default (value) => value\n')
    write(
      readme,
      DRAFT_HEAD + '# 轻量纯脚本工具\n\n```js\n' + name + '(value)\n```\n'
    )
    return comp_dir
  }

  const class_name = name.replaceAll('.', '-').replaceAll('$', '_')
  write(entry, tplJs(class_name))
  write(join(comp_dir, '_.styl'), tplStyl(class_name))
  write(join(comp_dir, 'i18n', from_lang, '_.nt'), tplNt(name))
  write(readme, tplReadme(name))
  write(join(comp_dir, 'demo', '_.js'), tplDemoJs(class_name))
  write(join(comp_dir, 'demo', '_.styl'), tplDemoStyl(class_name))
  write(join(comp_dir, 'demo', 'i18n', from_lang, '_.nt'), tplDemoNt())
  return comp_dir
}

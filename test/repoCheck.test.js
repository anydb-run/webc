import { expect, test } from 'bun:test'
import { mkdtempDisposableSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import write from '@3-/write'
import { repoCheckScan } from '../pkg/cli/src/lib/repoCheck.js'

const rulesOf = (li) => li.map((e) => e.rule).sort()

test('repoCheckScan allows compliant modules, dom input layer, comments and code spans', async () => {
  using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-check-ok-'))
  const cwd = tmp.path
  write(
    join(cwd, 'site/compGroup.js'),
    "const GROUP_LI = [['cat_js', ['dom', 'ease']]]\n"
  )
  write(
    join(cwd, 'ui/dom/point.js'),
    "window.addEventListener('pointermove', () => {})\n"
  )
  write(join(cwd, 'ui/dom/_.js'), "export const move = 'mousemove'\n")
  write(join(cwd, 'ui/dom/i18n/zh/README.md'), '# 基础节点与事件\n')
  write(
    join(cwd, 'ui/ease/_.js'),
    '// pointermove and document.createElement in comment\nexport default (x) => x\n'
  )
  write(
    join(cwd, 'ui/ease/i18n/zh/README.md'),
    '---\npublish: false\n---\n\n# 动画缓动工具\n\n示例 `**bold**` 忽略。\n\n```md\n**code**\n```\n'
  )
  write(join(cwd, 'ui/ease/demo/_.js'), 'export default () => () => {}\n')
  write(join(cwd, 'ui/ease/demo/_.styl'), '.Demo\n  padding 12px\n')
  expect(await repoCheckScan(cwd)).toEqual([])
})

test('repoCheckScan reports pointer, demo, 3d CSS var, group and zh README violations', async () => {
  using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-check-bad-'))
  const cwd = tmp.path
  write(
    join(cwd, 'site/compGroup.js'),
    "const GROUP_LI = [['cat_ui', ['Btn']]]\n"
  )
  write(
    join(cwd, 'ui/Btn/_.js'),
    "document.addEventListener('mousemove', () => {})\n"
  )
  write(
    join(cwd, 'ui/Btn/demo/_.js'),
    'export default () => document.createElement("div")\n'
  )
  write(join(cwd, 'ui/Btn/demo/_.styl'), "@import '../_.styl'\n")
  write(
    join(cwd, 'site/style/home.styl'),
    '.Hero\n  --stage-image none\n  --hero-word none\n'
  )
  write(join(cwd, 'ui/Card/_.js'), 'export default () => {}\n')
  write(
    join(cwd, 'ui/Btn/i18n/zh/README.md'),
    '# 按钮组件。\n\n这里有 **加粗**。\n'
  )

  const hits = await repoCheckScan(cwd)
  expect(rulesOf(hits)).toEqual([
    '3d-css-var',
    '3d-css-var',
    'demo-dom',
    'demo-style',
    'pointer-source',
    'ui-doc',
    'ui-doc',
    'ui-doc',
    'ui-group'
  ])
})

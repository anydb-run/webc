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

test('check traces static cycles and checks lazy imports without treating them as eager', async () => {
  using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-check-graph-'))
  const cwd = tmp.path,
    put = (file, code) => write(join(cwd, file), code)
  put('ui/A/_.js', "import '../B/_.js'")
  put('ui/B/_.js', "export const load = () => import('@webc.site/ui/A/_.js')")
  put('site/entry.js', "import '../ui/A/_.js'")
  expect(await repoCheckScan(cwd)).toEqual([])
  put(
    'ui/B/_.js',
    "// import '../C/_.js'\nexport * from '@webc.site/ui/A/_.js'"
  )
  put('ui/C/_.js', "import('../../site/entry.js?raw')")
  put('site/app.js', "import '../backend/serve.js'")
  put('backend/serve.js', 'export default 1')
  put('pkg/example/src/main.js', "import './other.js'")
  put('pkg/example/src/other.js', "import './main.js'")
  const hit_li = await repoCheckScan(cwd)
  expect(rulesOf(hit_li)).toEqual([
    'import-cycle',
    'import-cycle',
    'import-layer',
    'import-layer'
  ])
  expect(hit_li).toContainEqual(
    expect.objectContaining({
      file: 'ui/B/_.js',
      line: 2,
      message: 'ui/A/_.js -> ui/B/_.js -> ui/A/_.js'
    })
  )
})

test('consumer checks resolve extensionless imports and exclude non-executing edges', async () => {
  using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-consumer-'))
  const cwd = tmp.path,
    a = join(cwd, 'ui/A.js')
  write(join(cwd, 'ui/B.js'), "import './A.js'")
  write(
    a,
    "import text from './B.js?raw'; export const later = () => require('./B.js')"
  )
  expect(await repoCheckScan(cwd)).toEqual([])
  write(a, "import './B'; import '@webc.site/cli/knip.js'")
  expect(rulesOf(await repoCheckScan(cwd))).toEqual([
    'import-cycle',
    'import-layer'
  ])
})

test('views and their demos receive callbacks, only adapters request data', async () => {
  using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-network-'))
  const cwd = tmp.path,
    put = (file, code) => write(join(cwd, 'ui', file), code)
  write(join(cwd, 'ext/webc/net/_.js'), 'export const netFetch = () => {}')
  put('net/_.js', 'export const netError = () => {}')
  put('A/_.js', "import { netError } from '../net/_.js'")
  put(
    'A.api/_.js',
    "import '../A/_.js'; import { netFetch } from '../net/_.js'"
  )
  put('A/demo/_.js', "const source = () => 'fetch()'")
  expect(await repoCheckScan(cwd)).toEqual([])
  put(
    'A/demo/source.js',
    "if (process.env.NODE_ENV === 'production') import('../../A.api/_.js')"
  )
  put('A/js/api.js', "import { netFetch as request } from '../../net/_.js'")
  put('A/js/load.js', "const load = () => import('@webc.site/ui/net/_.js')")
  put('A/api.js', "fetch('/foo'); window.fetch('/bar')")
  put('A.api/request.js', "globalThis.fetch('/foo')")
  expect(rulesOf(await repoCheckScan(cwd))).toEqual(Array(6).fill('ui-network'))
})

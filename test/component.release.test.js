import { expect, test } from 'bun:test'
import {
  mkdirSync,
  mkdtempDisposableSync,
  realpathSync,
  symlinkSync
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import add from '../pkg/cli/src/cmd/add.js'
import i18nCmd from '../pkg/cli/src/cmd/i18n.js'
import { confLoad } from '../pkg/site/src/conf.js'
import { publication, siteComponents } from '../pkg/site/src/component.js'

const fixture = () => mkdtempDisposableSync(join(tmpdir(), 'webc-release-')),
  release = (root) =>
    publication({
      ui_root: root,
      webc_ui_root: root,
      ext_root: join(root, '../ext'),
      from: 'zh'
    }),
  draftWrite = (dir) => {
    write(join(dir, '_.js'), 'export default 0')
    write(join(dir, 'i18n/zh/README.md'), '---\npublish: false\n---\n# Draft')
    write(join(dir, 'i18n/zh/_.nt'), 'hidden: 草稿词条')
  }

test('published components reject draft modules, templates and assets through shared helpers', () => {
  using temp = fixture()
  const root = temp.path
  draftWrite(join(root, 'Draft'))
  write(join(root, 'Live/_.js'), "export * from '../_shared/nested/entry.mjs'")
  for (const [file, code] of [
    ['entry.mjs', "require('../../Draft/_.js')"],
    ['entry.mjs', "import '../../Draft/.gen/_.js'"],
    ['entry.mjs', 'import(`@webc.site/ui/Draft/_.js?raw`)'],
    ['entry.mjs', "export * from '@webc.site/ui/Draft/_.js'"],
    ['entry.mjs', "new URL('../../Draft/icon.svg?raw', import.meta.url)"],
    ['view.pug', 'include:plain ../../Draft/copy.txt'],
    ['view.pug', 'extends ../../Draft/layout.pug'],
    ['main.styl', "@require '../../Draft/main.styl'"],
    ['main.css', 'a { background: url(../../Draft/icon.svg) }']
  ]) {
    const path = join(root, '_shared/nested', file)
    write(path, code)
    expect(() => release(root), file).toThrow(/Live -> _shared -> Draft/)
    write(path, '')
  }
  write(join(root, '_shared/nested/entry.mjs'), 'import(name)')
  expect(() => release(root)).toThrow(/Non-literal dynamic import/)
  write(
    join(root, '_shared/nested/entry.mjs'),
    'new URL(asset, import.meta.url)'
  )
  expect(() => release(root)).toThrow(/Non-literal asset URL/)
})

test('a missing sibling fails with its chain even if no draft directory is linked', () => {
  using temp = fixture()
  const root = join(temp.path, 'ext/webc')
  mkdirSync(root, { recursive: true })
  write(join(temp.path, 'source/Live/_.js'), "import '../Missing/_.js'")
  symlinkSync('../../source/Live', join(root, 'Live'), 'dir')
  expect(() => release(root)).toThrow(/Missing component: Live -> Missing/)
})

test('site aliases select external components independently of local names', async () => {
  using temp = fixture()
  const cwd = temp.path,
    ui_root = join(cwd, 'ui'),
    ext_root = join(cwd, 'ext/webc'),
    site_dir = join(cwd, 'site')
  write(join(site_dir, 'site.nt'), 'from: zh')
  draftWrite(join(ui_root, 'Same'))
  write(join(ext_root, 'Same/_.js'), 'export default 0')
  write(join(site_dir, 'entry.js'), "import '@webc.site/ui/Same/_.js'")
  const conf = await confLoad({ cwd, mode: 'page' })
  expect(siteComponents(conf)[2]).toEqual([join(ext_root, 'Same'), site_dir])
  draftWrite(join(ext_root, 'Draft'))
  write(join(ui_root, 'Live/_.js'), 'export default 1')
  write(join(ui_root, 'Live/demo/_.js'), "import '@webc.site/ui/Draft/_.js'")
  expect(() => siteComponents({ ...conf, use_ui: true })).toThrow(
    /Live -> Draft/
  )
  write(join(site_dir, 'entry.js'), "import '../ui/_helper/_.js'")
  write(join(ui_root, '_helper/_.js'), "import '../Same/_.js'")
  expect(() => siteComponents(conf)).toThrow(/site -> _helper -> Same/)
})

test('demo-only links are installed for development and checked for release', async () => {
  using temp = fixture()
  const cwd = realpathSync(temp.path),
    from = join(cwd, 'kit'),
    demo = join(cwd, 'ui/Live/demo')
  draftWrite(join(from, 'Draft'))
  write(join(cwd, 'ui/Live/_.js'), 'export default 0')
  write(join(demo, '_.js'), "import '@webc.site/ui/Draft/_.js'")
  write(join(demo, 'i18n/zh/_.nt'), 'hint: 提示')
  expect((await add([], { cwd, from })).created).toEqual(['Draft'])
  for (const options of [{ include_demo: true }, { dir_li: ['ui/Live/demo'] }])
    await expect(i18nCmd({ cwd, ...options })).rejects.toThrow(
      /Live.* -> Draft/
    )
})

test('standalone dictionaries isolate development output and filter linked drafts', async () => {
  using temp = fixture()
  const cwd = realpathSync(temp.path),
    root = join(cwd, 'ext/webc'),
    dir_li = ['ext/webc'],
    manifest = join(cwd, 'dist/i18n/manifest.json')
  draftWrite(join(cwd, 'vendor/Draft'))
  write(join(root, 'Live/i18n/zh/_.nt'), 'shown: 正式词条')
  symlinkSync('../../vendor/Draft', join(root, 'Draft'), 'dir')
  const prod = await i18nCmd({ cwd, dir_li }),
    before = await read(manifest),
    dev = await i18nCmd({ cwd, dir_li, mode: 'dev' })
  expect(Object.keys(prod.manifest)).toEqual(['ext/webc/Live'])
  expect(Object.keys((await i18nCmd({ cwd, dir_li: ['.'] })).manifest)).toEqual(
    ['ext/webc/Live']
  )
  expect(Object.keys(dev.manifest)).toContain('ext/webc/Draft')
  await expect(i18nCmd({ cwd, dir_li: ['ext/webc/Draft'] })).rejects.toThrow(
    /Unpublished component: Draft/
  )
  expect(await read(manifest)).toBe(before)
})

test('configured styles and out-of-tree modules cannot hide draft dependencies', async () => {
  using temp = fixture()
  const cwd = realpathSync(temp.path),
    root = join(cwd, 'ui')
  draftWrite(join(root, 'Draft'))
  write(join(cwd, 'site/site.nt'), 'style:\n  - ../theme/index.styl')
  write(join(cwd, 'theme/index.styl'), "@import './shared'")
  write(join(cwd, 'theme/shared.styl'), "@import '../ui/Draft/_.styl'")
  const conf = await confLoad({ cwd, mode: 'page' })
  expect(() => siteComponents(conf)).toThrow(/site -> Draft/)
  write(join(root, 'Live/_.js'), "import '../../lib/tools'")
  write(join(cwd, 'lib/tools.js'), "export * from '../ui/Draft/_.js'")
  expect(() => release(root)).toThrow(/Live -> Draft/)
})

test('links to draft resources and explicit demo imports are production dependencies', () => {
  using temp = fixture()
  const root = join(temp.path, 'ui')
  draftWrite(join(root, 'Draft'))
  write(join(root, 'Live/_.js'), "import '../Other/demo/util.js'")
  write(join(root, 'Other/_.js'), 'export default 0')
  write(join(root, 'Other/demo/util.js'), "import '../../Draft/_.js'")
  expect(() => release(root)).toThrow(/Live -> Other -> Draft/)
  write(join(root, 'Live/_.js'), '')
  write(join(root, 'Draft/icon.svg'), '<svg/>')
  symlinkSync('../Draft/icon.svg', join(root, 'Live/icon.svg'))
  expect(() => release(root)).toThrow(/Live -> Draft/)
})

test('standalone dictionaries follow the configured source language and component tree', async () => {
  using temp = fixture()
  const cwd = realpathSync(temp.path),
    root = join(cwd, 'vendor/widget'),
    dir_li = ['vendor/widget']
  write(join(cwd, 'site/site.nt'), 'from: en\next: vendor/widget')
  write(
    join(root, 'Draft/i18n/en/README.md'),
    '---\npublish: false\n---\n# Draft'
  )
  write(join(root, 'Draft/i18n/en/_.nt'), 'hidden: Draft')
  write(join(root, 'Live/i18n/en/_.nt'), 'shown: Released')
  const result = await i18nCmd({ cwd, dir_li })
  expect(Object.keys(result.manifest)).toEqual(['vendor/widget/Live'])
  write(join(root, 'Live/_.js'), "import '@webc.site/ui/Draft/_.js'")
  await expect(i18nCmd({ cwd, dir_li })).rejects.toThrow(/Live -> Draft/)
})

test('a documentation-only site does not need the dictionary runtime', async () => {
  using temp = fixture()
  const cwd = realpathSync(temp.path)
  write(join(cwd, 'site/site.nt'), 'from: en\nnot_found: false')
  write(join(cwd, 'site/i18n/en/README.md'), '# Guide')
  write(join(cwd, 'site/entry/app.js'), "import '../.gen/context.js'")
  const conf = await confLoad({ cwd, mode: 'page' })
  expect(siteComponents(conf)[2]).toEqual([conf.site_dir])
})

test('static file links cannot expose draft assets on disk or in an S3 manifest', async () => {
  using temp = fixture()
  const cwd = realpathSync(temp.path),
    dir = join(cwd, 'ui/Draft')
  draftWrite(dir)
  write(join(cwd, 'site/site.nt'), 's3:\n  prefix: https://assets.example.org/')
  write(join(dir, 'art.svg'), '<svg/>')
  mkdirSync(join(cwd, 'public'))
  symlinkSync('../ui/Draft/art.svg', join(cwd, 'public/icon.svg'))
  for (const mode of ['page', 's3']) {
    const conf = await confLoad({ cwd, mode })
    expect(() => siteComponents(conf)).toThrow(/site -> Draft/)
  }
  const app = await confLoad({ cwd, mode: 'app' })
  expect(() => siteComponents(app)).not.toThrow()
})

test('static links preserve draft ownership through external component directories', async () => {
  using temp = fixture()
  const cwd = join(realpathSync(temp.path), 'site-project'),
    kit = join(temp.path, 'kit/Draft')
  draftWrite(kit)
  write(join(kit, 'art.svg'), '<svg/>')
  write(join(cwd, 'site/site.nt'), 'ext: vendor/ui')
  mkdirSync(join(cwd, 'vendor/ui'), { recursive: true })
  mkdirSync(join(cwd, 'public'))
  symlinkSync(kit, join(cwd, 'vendor/ui/Draft'), 'dir')
  symlinkSync('../vendor/ui/Draft/art.svg', join(cwd, 'public/icon.svg'))
  const conf = await confLoad({ cwd, mode: 'page' })
  expect(() => siteComponents(conf)).toThrow(/site -> Draft/)
})

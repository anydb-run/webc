import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  test
} from 'bun:test'
import { existsSync, cpSync, mkdtempDisposableSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { gzipSync } from 'node:zlib'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import read from '@1-/read'
import write from '@3-/write'
import dlCmd from '../pkg/cli/src/cmd/dl.js'
import pubCmd from '../pkg/cli/src/cmd/pub.js'
import waitFor from './helper/waitFor.js'
import { makeDomShim } from './helper/dom.js'
import { pkgRead } from './helper/file.js'

// The published component imports its locale asynchronously, even on first mount.
const waitLabel = (button, prev) =>
    waitFor(
      () => {
        const label = button.getAttribute('aria-label')
        return label && label !== prev ? label : ''
      },
      prev ? 'aria-label update' : 'aria-label'
    ),
  domReset = () => {
    delete globalThis.document
  },
  // Validate the install graph independently of component names and group order.
  graphCheck = ({ manifest: { comp } }) => {
    const visiting = new Set(),
      done = new Set(),
      visit = (name) => {
        if (done.has(name)) return
        if (visiting.has(name))
          throw Error('Dependency cycle: ' + [...visiting, name].join(' -> '))
        visiting.add(name)
        for (const dep of comp[name].deps) visit(dep)
        visiting.delete(name)
        done.add(name)
      }
    for (const name of Object.keys(comp)) visit(name)
    for (const name of [
      'InputCode',
      'InputDate',
      'InputPhone',
      'InputPassword',
      'SelectSearch',
      'UserConf',
      'ManageList',
      'ImgCrop',
      'InlineEdit',
      'StepNav',
      'EditRow',
      'user',
      'AuthMail',
      'AuthSms',
      'AuthOauth',
      'AuthAccount'
    ])
      expect(comp[name].deps, name).not.toContain('Auth')
    for (const name of [
      'InputPhone',
      'SelectSearch',
      'country',
      'DropBar',
      'DropGrid',
      'DropChoice',
      'ManageList',
      'Scroll',
      'Pop',
      'Avatar'
    ])
      expect(comp.Auth.deps, 'Auth -> ' + name).not.toContain(name)
    for (const name of ['dom', 'rx']) expect(comp.user.deps).toContain(name)
    for (const name of ['AuthMail', 'AuthSms', 'AuthOauth', 'AuthAccount']) {
      expect(comp[name].deps, name).toContain('user')
      for (const other of ['AuthMail', 'AuthSms', 'AuthOauth', 'AuthAccount'])
        if (other !== name)
          expect(comp[name].deps, name + ' -> ' + other).not.toContain(other)
    }
    expect(comp.Captcha.deps).not.toContain('net')
    expect(comp.Captcha.deps).not.toContain('Captcha.api')
    expect(comp['Captcha.api']).toBeUndefined()
    expect(comp.Captcha.deps).toContain('Captcha3d')
    expect(comp.Box.deps).not.toContain('Confirm')
    expect(comp.BoxMd.deps).not.toContain('net')
    expect(comp.BoxMd.deps).not.toContain('BoxMd.api')
    expect(comp.VirtualList.deps).not.toContain('key')
    expect(comp.SelectCountry.deps).not.toContain('InputPhone')
    expect(comp.TabBase.deps).not.toContain('store')
    expect(comp.Md.deps).toContain('mermaid')
    expect(comp.mermaid.deps).toEqual(['scan'])
    for (const name of ['ease', 'textSegment'])
      expect(comp[name].deps).toEqual([])
  },
  // Rebundle the published entry as a consumer would, including any lazy chunks.
  bundle = async (dir, name, symbols) => {
    const entry = join(dir, 'consumer.js'),
      { outputs } = await Bun.build({
        entrypoints: [entry],
        files: { [entry]: `export { ${symbols} } from "./${name}.js"` },
        packages: 'external',
        target: 'browser',
        format: 'esm',
        splitting: true,
        minify: true
      })
    expect(outputs, name + ' ' + symbols).toHaveLength(1)
    return outputs[0].text()
  },
  pubCheck = async (dl_res, pub_res) => {
    const { out_dir: pub_dir } = pub_res,
      { pkg } = dl_res.manifest,
      pub_pkg = await pkgRead(pub_dir),
      scan = new Bun.Transpiler({ loader: 'js' })
    for (const [name, version] of Object.entries(pkg))
      expect(pub_pkg.dependencies[name], name).toBe(version)
    // Resolve every published entry and its dynamic imports in a consumer build.
    await Bun.build({
      entrypoints: dl_res.comp_li.map((name) => join(pub_dir, name + '.js')),
      packages: 'external',
      target: 'browser',
      splitting: true
    })
    // Measure the files fetched by a cold ESM import, excluding deferred views.
    const module_map = new Map(),
      staticFiles = async (...entry_li) => {
        const files = new Map(),
          visit = async (path) => {
            if (files.has(path)) return
            if (!module_map.has(path)) {
              const code = await read(path),
                dep_li = scan
                  .scanImports(code)
                  .filter(
                    (ref) =>
                      ref.kind !== 'dynamic-import' && ref.path.startsWith('.')
                  )
                  .map((ref) => resolve(dirname(path), ref.path))
              module_map.set(path, [gzipSync(code).length, dep_li])
            }
            const [size, dep_li] = module_map.get(path)
            files.set(path, size)
            for (const dep of dep_li) await visit(dep)
          }
        for (const entry of entry_li) await visit(join(pub_dir, entry + '.js'))
        return files
      }
    // Registering all plugins must not fetch their forms or account tools.
    const auth_files = await staticFiles(
      'Auth',
      'AuthAccount',
      'AuthMail',
      'AuthSms',
      'AuthOauth'
    )
    expect(auth_files.size).toBeLessThanOrEqual(20)
    for (const name of [
      'Input',
      'InputPassword',
      'InputPhone',
      'InputCode',
      'DropBar',
      'DropChoice',
      'ManageList',
      'TabLine'
    ])
      expect(auth_files.has(join(pub_dir, name + '.js')), name).toBe(false)
    const auth_view = scan
      .scanImports(await read(join(pub_dir, 'Auth.js')))
      .find(
        ({ kind, path }) => kind === 'dynamic-import' && path.startsWith('./')
      )
    for (const [entry, budget, deferred] of [
      [
        auth_view.path.slice(0, -3),
        36000,
        ['InputPhone', 'InputCode', 'SelectSearch', 'DropBar', 'ManageList']
      ],
      ['user', 5000, ['Box', 'Btn', 'Load', 'Input', 'InputPhone']],
      [
        'Auth',
        19000,
        ['InputPhone', 'InputCode', 'ManageList', 'BoxMd', 'DropBar', 'TabLine']
      ],
      [
        'UserConf',
        24000,
        [
          'ManageList',
          'Confirm',
          'Box',
          'ImgCrop',
          'InputPhone',
          'InputCode',
          'InputPassword'
        ]
      ],
      ['Search', 17000, ['Card', 'Scroll', 'VirtualList']],
      ['I18n', 14000, ['Scroll']],
      ['LinkMenu', 13000, ['Auth', 'DropGrid', 'Scroll', '$i18n']],
      ['Md', 24000, ['Copy', 'Code', 'mermaid', 'math']],
      ['BoxMd', 13000, ['Md', 'markdown', 'Scroll']]
    ]) {
      const files = await staticFiles(entry)
      for (const name of deferred)
        expect(files.has(join(pub_dir, name + '.js'))).toBe(false)
      expect(
        [...files.values()].reduce((sum, n) => sum + n, 0),
        entry
      ).toBeLessThan(budget)
    }
    // Execute built Step 2 URL component (Copy.js) live without npm or bundler
    const doc = makeDomShim()
    globalThis.document = doc
    const { default: CopyPub } = await import(
        pathToFileURL(join(pub_dir, 'Copy.js')).href
      ),
      { setLang, init } = await import(
        pathToFileURL(join(pub_dir, '$i18n.js')).href
      ),
      unLang = init(['zh', 'en'], 'zh', 'zh'),
      un = CopyPub(doc.body, () => 'https://webc.site'),
      pop = doc.body.children[0].children[0],
      btn = pop.children[0].children[0],
      tip = pop.children[1].children[0]
    try {
      const zh_label = await waitLabel(btn)
      const zh_tip = tip.textContent
      expect(zh_tip).not.toBe('')
      expect(
        doc.head.children.some(
          (el) => el.tagName === 'STYLE' && el.textContent.includes('.Copy')
        )
      ).toBe(true)
      setLang('en')
      await waitLabel(btn, zh_label)
      expect(tip.textContent).not.toBe(zh_tip)
    } finally {
      un()
      unLang()
    }
  }

afterEach(domReset)

test('pub consumes only verified snapshot paths and preserves the last good output', async () => {
  using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-pub-'))
  const cwd = temp.path
  write(join(cwd, 'ui/Example/_.js'), 'export default 42')
  const { out_dir: dl, manifest } = await dlCmd({ cwd })
  write(join(dl, 'Draft/_.js'), 'throw Error()')
  const { out_dir: pub } = await pubCmd({ cwd }),
    entry = join(pub, 'Example.js'),
    previous = await read(entry)
  expect(existsSync(join(pub, 'dl/Draft'))).toBe(false)
  write(join(dl, 'Example/_.js'), 'export default 24')
  await expect(pubCmd({ cwd })).rejects.toThrow('Download hash mismatch')
  manifest.hash = { '../outside': 'invalid' }
  write(join(dl, 'manifest.json'), JSON.stringify(manifest))
  await expect(pubCmd({ cwd })).rejects.toThrow('Invalid download path')
  expect(await read(entry)).toBe(previous)
})

test('dl and pub compile macros in nested component helpers', async () => {
  using dir = mkdtempDisposableSync(join(tmpdir(), 'webc-helper-'))
  const cwd = dir.path,
    ui = join(cwd, 'ui')
  for (const name of ['$i18n', 'rx', 'store']) {
    cpSync(join('ui', name), join(ui, name), {
      recursive: true,
      filter: (path) => !path.endsWith('/i18n')
    })
  }
  write(
    join(ui, 'Example/_.js'),
    "export { default } from './js/label.js'\nexport const later = () => import('./js/later.js')"
  )
  write(
    join(ui, 'Example/js/label.js'),
    "import { $i18n as t } from '../../$i18n/_.js'\nexport default show => t(title => show(title))"
  )
  write(
    join(ui, 'Example/default.js'),
    "import { $i18n } from '../$i18n/_.js'\nexport default show => $i18n(title => show(title))"
  )
  write(
    join(ui, 'Example/js/later.js'),
    "import { $i18n } from '../../$i18n/_.js'\nexport default show => $i18n(title => show(title))"
  )
  write(join(ui, 'Example/i18n/zh/_.nt'), 'title: 标题\n')
  // A private subdirectory must not overwrite the component's own asset.
  write(join(ui, 'Example/private/i18n/zh/_.nt'), 'title: 私有\n')
  const { out_dir: dl_dir } = await dlCmd({ cwd }),
    { out_dir: pub_dir } = await pubCmd({
      cwd,
      dl_dir,
      name: 'example',
      version: '1.0.0'
    })
  for (const [dir, entry, runtime, defaults] of [
    [dl_dir, 'Example/_.js', '$i18n/_.js', 'Example/default.js'],
    [pub_dir, 'Example.js', '$i18n.js', 'Example.default.js']
  ]) {
    const { default: show, later } = await import(join(dir, entry)),
      { default: showLater } = await later(),
      lang = await import(join(dir, runtime)),
      { default: showDefault } = await import(join(dir, defaults)),
      unLang = lang.init(['zh'], 'zh', 'zh'),
      helper = Promise.withResolvers(),
      binding = Promise.withResolvers(),
      lazy = Promise.withResolvers(),
      offLazy = showLater(lazy.resolve),
      un = show(helper.resolve),
      off = showDefault(binding.resolve)
    const seen = await Promise.all([
      helper.promise,
      binding.promise,
      lazy.promise
    ])
    offLazy()
    un()
    off()
    unLang()
    expect(seen).toEqual(['标题', '标题', '标题'])
  }
})

describe('component distribution', () => {
  let dir, dl_res, pub_res
  beforeAll(async () => {
    dir = mkdtempDisposableSync(join(tmpdir(), 'webc-dl-pub-'))
    const cwd = dir.path,
      dl_dir = join(cwd, 'dl')
    dl_res = await dlCmd({ out: dl_dir })
    pub_res = await pubCmd({
      cwd,
      dl_dir,
      out: join(cwd, 'pub'),
      name: '@webc.site/ui',
      version: '0.2.0'
    })
  }, 60000)
  afterAll(() => dir?.remove(), 60000)

  test('install graphs are acyclic and primitives stay independent of consumers', () =>
    graphCheck(dl_res))
  test(
    'pub resolves imports, respects bundle budgets and runs without a bundler',
    () => pubCheck(dl_res, pub_res),
    60000
  )
  test('minimal consumer imports stay within their bundle budgets', async () => {
    for (const [name, symbols, bytes, gzip] of [
      ['net', 'apiUrl', 350],
      ['router', 'RT_OK', 80],
      ['router', 'init', null, 2800],
      ['Stage3d', 'default', null, 2400],
      ['$i18n', 'LANG', 80],
      ['markdown', 'mdBrief', null, 850],
      ['markdown', 'parse', null, 7200],
      ['math', 'default', null, 5800],
      ['mermaid', 'isFlowchart', 850, 450],
      ['mermaid', 'default', null, 9200],
      ['scan', 'isDigit', 100],
      ['ease', 'clamp', 100, 120],
      ['ease', 'press, settle', 260, 220],
      ['ease', 'TURN, clamp, follow, mix, progress, ramp, smooth', 480, 340],
      ['textSegment', 'word', 420, 320],
      ['textSegment', 'word, grapheme', 490, 350],
      ['LinkMenu', 'default', 18500, 7300],
      ['VirtualList', 'default', null, 1700],
      ['Select', 'default', null, 4500],
      ['SelectSearch', 'default', null, 11300],
      ['Md', 'mdSplit', 20000, 6800],
      ['user', 'onAuth', null, 3000],
      ['user', 'USER_LI, USER_ID', null, 3000],
      ['UserConf', 'init, nameField', null, 12000]
    ]) {
      const js = await bundle(pub_res.out_dir, name, symbols),
        label = name + ' ' + symbols
      if (bytes) expect(Buffer.byteLength(js), label).toBeLessThan(bytes)
      if (gzip) expect(gzipSync(js).length, label).toBeLessThan(gzip)
    }
  })
})

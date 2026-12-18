import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  test
} from 'bun:test'
import { cpSync, existsSync, mkdtempDisposableSync, symlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { gzipSync } from 'node:zlib'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import read from '@1-/read'
import write from '@3-/write'
import addCmd from '../pkg/cli/src/cmd/add.js'
import dlCmd from '../pkg/cli/src/cmd/dl.js'
import pubCmd from '../pkg/cli/src/cmd/pub.js'
import { importScan } from '../pkg/compile/src/deps.js'
import { compScan, walkFiles } from '../pkg/compile/src/scan.js'
import waitFor from './helper/waitFor.js'
import { makeDomShim } from './helper/dom.js'
import { fileCheck, pkgRead, pkgWrite } from './helper/file.js'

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
  dlCheck = async (dl_res) => {
    const {
        out_dir: dl_dir,
        manifest: { comp }
      } = dl_res,
      scanned = compScan(join(process.cwd(), 'ui'))
    expect(dl_res.comp_li).toEqual(scanned.map(({ name }) => name))
    for (const { name, has_styl } of scanned) {
      const css = name + '/_.css'
      fileCheck(dl_dir, [name + '/_.js'], [name + '/demo/_.js'])
      expect(existsSync(join(dl_dir, css)), css).toBe(has_styl)
    }
    expect(comp.Copy.deps).toContain('$i18n')
    expect(comp.$i18n.deps).toEqual(['rx', 'store'])
    expect(comp.Copy.i18n.from).toBe('zh')
    expect(comp.Search.deps).toEqual(
      expect.arrayContaining(['Card', 'VirtualList', 'preload'])
    )
    expect(comp.Menu.deps).toContain('dom')
    expect(comp.Menu.deps).toContain('Scroll')
    for (const name of ['Menu', 'Timeline']) {
      expect(comp[name].deps).toContain('DocRail')
      expect(comp[name].deps).not.toContain('DocGrid')
    }
    expect(comp.scan.deps).toEqual([])
    expect(comp.math.deps).toEqual(['scan'])
    expect(comp.markdown.deps).toContain('scan')
    expect(comp.lazyMount.deps).toContain('Load')
    expect(comp.Box.deps).toContain('Btn')
    expect(comp.Btn.deps).toContain('Lg')
    fileCheck(
      dl_dir,
      [
        'Copy/i18n/zh.js',
        'Copy/i18n/en.js',
        'Scroll/cursor/grab.svg',
        '_/css.js'
      ],
      ['math/font/math.woff2', 'dom/demo/_.js', '_/web.js']
    )
    const copy_dl_src = await read(join(dl_dir, 'Copy/_.js'))
    expect(copy_dl_src).toContain('../dom/_.js')
    expect(copy_dl_src).toContain('../$i18n/_.js')
    expect(copy_dl_src).toContain('cssLoad')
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
    const {
        out_dir: dl_dir,
        manifest: { comp, pkg }
      } = dl_res,
      { out_dir: pub_dir } = pub_res
    expect(pub_res.comp_li).toEqual(dl_res.comp_li)
    fileCheck(
      pub_dir,
      [
        'dl/manifest.json',
        ...dl_res.comp_li.map((name) => name + '.js'),
        'i18n/Copy/zh.js',
        'i18n/Copy/en.js'
      ],
      ['route.js', 'font/math.woff2']
    )
    const load_src = await read(join(pub_dir, 'Load.js')),
      btn_src = await read(join(pub_dir, 'Btn.js'))
    expect(load_src).not.toContain('./Lg.js')
    expect(btn_src).toContain('./Lg.js')
    expect(load_src).not.toContain('export')
    expect(btn_src).not.toContain('export')
    const md_pub_src = await read(join(pub_dir, 'markdown.js'))
    expect(md_pub_src).toContain('./math.js')
    expect(md_pub_src).not.toContain('../math/_.js')
    const bg = await read(join(pub_dir, 'Bg.js'))
    expect(bg).toContain('data:image/svg+xml,')
    expect(bg).not.toContain('./svg/')

    // Verify all relative imports, including lazy modules and shared chunks.
    for (const file of walkFiles(pub_dir, 'dl')) {
      if (!file.endsWith('.js')) continue
      const { rel_li } = importScan(await read(file), file)
      for (const spec of rel_li) {
        const target = resolve(dirname(file), spec)
        expect(existsSync(target), file + ' -> ' + spec).toBe(true)
      }
    }
    const pub_pkg = await pkgRead(pub_dir)
    expect(pub_pkg.name).toBe('@webc.site/ui')
    expect(pub_pkg.version).toBe('0.2.0')
    expect(comp.I18n.pkg).toEqual(['@i18n.site/lang'])
    expect(comp.net.deps).toEqual(['$i18n', 'rx'])
    expect(comp.hix.deps).toEqual(['rx'])
    expect(comp.hix.pkg).toEqual(['@i18n.site/icode'])
    expect(await read(join(pub_dir, 'hix.d.ts'))).toBe(
      await read(join(dl_dir, 'hix/_.d.ts'))
    )
    const auth_css = await read(join(dl_dir, 'Auth/_.css'))
    const auth_rules = auth_css.split('\n.Auth {\n')[1].split('\n}')[0]
    for (const cls of ['AuthPick', 'AuthUser', 'AuthActions'])
      expect(auth_rules).toContain('\n  .' + cls + ' {')
    const user_rules = auth_rules.split('\n  .AuthUser {')[1].split('\n  }')[0]
    expect(user_rules).toContain('\n    .AuthForget>.Ico {')
    expect(user_rules).toContain('@media (hover: hover) and (pointer: fine)')
    for (const name of ['InputDate', 'InputCode', 'InputPassword']) {
      expect(comp[name].deps).toEqual(
        expect.arrayContaining(['Input', 'Btn', 'dom'])
      )
      expect(comp[name].deps).not.toContain('Auth')
      expect(await read(join(dl_dir, name, '_.css'))).toContain('.' + name)
    }
    expect(comp.storeBind.deps).toEqual(
      expect.arrayContaining(['dom', 'store'])
    )
    expect(comp.Select.deps).toContain('dropPanel')
    expect(comp.SelectCountry.deps).toEqual(
      expect.arrayContaining(['country', 'SelectSearch', '$i18n'])
    )
    expect(comp.SelectCountry.deps).not.toContain('InputPhone')
    expect(comp.SelectSearch.deps).toEqual(
      expect.arrayContaining([
        'Input',
        'Scroll',
        'VirtualList',
        'dropPanel',
        'dom',
        '$i18n'
      ])
    )
    expect(comp.InputCode.deps).toEqual(
      expect.arrayContaining(['Load', 'Pop', 'Countdown'])
    )
    expect(comp.InputPhone.deps).toEqual(
      expect.arrayContaining([
        'Input',
        'SelectSearch',
        'storeBind',
        'dom',
        '$i18n'
      ])
    )
    expect(comp.InputPhone.deps).not.toContain('Auth')
    expect(comp.Confirm.deps).toEqual(
      expect.arrayContaining(['Box', 'Btn', 'dom', '$i18n'])
    )
    expect(comp.Box.deps).not.toContain('Confirm')
    expect(comp.Confirm.deps).not.toContain('net')
    expect(comp.BoxMd.deps).toEqual(
      expect.arrayContaining(['Box', 'lazyMount', 'Md', 'net', 'Scroll'])
    )
    const scan = new Bun.Transpiler({ loader: 'js' }),
      box_import_li = scan.scanImports(await read(join(pub_dir, 'BoxMd.js')))
    for (const name of ['Md', 'markdown', 'net', 'Scroll']) {
      const spec = './' + name + '.js'
      expect(box_import_li.filter(({ path }) => path === spec)).toEqual([
        { path: spec, kind: 'dynamic-import' }
      ])
    }
    // Measure the files fetched by a cold ESM import, excluding deferred views.
    const module_map = new Map(),
      staticFiles = async (entry) => {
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
        await visit(join(pub_dir, entry + '.js'))
        return files
      }
    const auth_view = scan
      .scanImports(await read(join(pub_dir, 'Auth.js')))
      .find(
        ({ kind, path }) => kind === 'dynamic-import' && path.startsWith('./')
      )
    expect(auth_view).toBeDefined()
    // Intermediate builds must not preload chunks by their pre-publication URLs.
    expect(await read(join(dl_dir, 'Auth/_.js'))).not.toContain('__chunks')
    expect((await staticFiles('api')).has(join(pub_dir, 'Load.js'))).toBe(true)
    for (const [entry, budget, deferred] of [
      [
        auth_view.path.slice(0, -3),
        36000,
        ['InputPhone', 'InputCode', 'SelectSearch']
      ],
      [
        'api',
        12500,
        ['Auth', 'Box', 'Captcha', 'InputPhone', 'InputCode', 'BoxMd', 'Lg']
      ],
      ['Auth.hix', 8000, ['Auth', 'Box', 'Load', 'Lg']],
      ['Captcha.hix', 9000, ['Captcha', 'Box', 'lazyMount', 'Lg']],
      ['Auth', 19000, ['InputPhone', 'InputCode', 'ManageList', 'BoxMd']],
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
      ['Md', 24000, ['Copy', 'Code']],
      ['BoxMd', 13000, ['Md', 'markdown', 'net', 'Scroll']]
    ]) {
      const files = await staticFiles(entry)
      for (const name of deferred)
        expect(files.has(join(pub_dir, name + '.js'))).toBe(false)
      expect(
        [...files.values()].reduce((sum, n) => sum + n, 0),
        entry
      ).toBeLessThan(budget)
    }
    expect(comp.TabLine.deps).toContain('TabBase')
    expect(comp.Tab.deps).toContain('TabBase')
    expect(comp.TabLine.deps).not.toContain('Tab')
    expect(comp.TabBase.deps).not.toContain('store')
    expect(comp.TabLine.deps).not.toContain('Auth')
    expect(await read(join(dl_dir, 'TabLine/_.css'))).toContain('.TabLine')
    expect(comp.Auth.deps).toEqual(
      expect.arrayContaining([
        'BoxMd',
        'lazyMount',
        'Box',
        'Input',
        'InputCode',
        'InputPhone',
        'InputPassword',
        'Btn',
        'Scroll',
        'Pop',
        'TabLine',
        'Avatar',
        'rx',
        'StepNav',
        'ManageList'
      ])
    )
    expect(comp['Auth.hix'].deps).toEqual(
      expect.arrayContaining(['Auth', 'hix'])
    )
    expect(comp.Auth.deps).not.toContain('hix')
    expect(comp.Auth.deps).not.toContain('UserConf')
    expect(comp.UserConf.deps).not.toContain('Switch')
    expect(comp.Switch.deps).toContain('Lg')
    expect(comp.UserConf.deps).toEqual(
      expect.arrayContaining([
        'StepNav',
        'ImgCrop',
        'InlineEdit',
        'EditRow',
        'ManageList',
        'InputCode',
        'InputPhone',
        'InputPassword',
        'Avatar'
      ])
    )
    expect(comp.ManageList.deps).toContain('DropMenu')
    expect(comp.ImgCrop.deps).toContain('Scroll')
    for (const name of [
      'InlineEdit',
      'ImgCrop',
      'EditRow',
      'StepNav',
      'ManageList',
      'UserConf'
    ])
      expect(comp[name].deps).not.toContain('Auth')
    expect(comp['Captcha.hix'].deps).toEqual(
      expect.arrayContaining(['Captcha', 'hix', 'net'])
    )
    expect(comp.Captcha.deps).not.toContain('hix')
    expect(comp.Captcha.deps).not.toContain('net')
    const cap_src = await read(join(pub_dir, 'Captcha.js')),
      hix_src = await read(join(pub_dir, 'Captcha.hix.js'))
    expect(cap_src).not.toContain('@i18n.site/icode')
    expect(hix_src).toContain('./Captcha.js')
    expect(hix_src).toContain('./hix.js')
    const api_src = await read(join(pub_dir, 'api.js'))
    for (const name of ['net', 'hix', 'Auth.hix', 'Captcha.hix']) {
      const path = name + '/default.js'
      expect(comp.api.deps).toContain(name)
      expect(comp[name].files).toContain(path)
      expect(await read(join(dl_dir, path))).toBe(
        await read(join(process.cwd(), 'ui', path))
      )
      expect(api_src).toContain('./' + name + '.default.js')
      expect(await read(join(pub_dir, name + '.default.js'))).toContain(
        './' + name + '.js'
      )
    }
    for (const name of ['@i18n.site/lang', '@i18n.site/icode']) {
      expect(pkg[name]).toBeTruthy()
      expect(pub_pkg.dependencies[name]).toBe(pkg[name])
    }
    expect(await read(join(dl_dir, 'net/_.js'))).not.toContain('../hix/_.js')
    expect(await read(join(pub_dir, 'net.js'))).not.toContain('./hix.js')

    const copy_pub_src = await read(join(pub_dir, 'Copy.js'))
    expect(copy_pub_src).toContain('./$i18n.js')
    expect(copy_pub_src).not.toContain('cssLoad')
    expect(copy_pub_src).toContain('./_/css.js')
    expect(copy_pub_src).toContain('./i18n/Copy/')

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
  },
  localCheck = async (tmp, dl_res) => {
    const addZh = (cwd, name) =>
        addCmd({
          comp_li: [name],
          cwd,
          from: dl_res.out_dir,
          out: 'src/ui',
          lang_li: ['zh']
        }),
      local_app = join(tmp, 'local-app'),
      res_local = await addZh(local_app, 'I18n')
    expect(res_local.comp_li).toEqual([
      '$i18n',
      'Box',
      'Btn',
      'I18n',
      'Lg',
      'Load',
      'Scroll',
      'dom',
      'lazyMount',
      'preload',
      'rx',
      'store'
    ])
    fileCheck(
      local_app,
      ['src/ui/I18n/i18n/zh.js', 'src/ui/Scroll/cursor/grab.svg'],
      ['package.json', 'src/ui/I18n/i18n/en.js']
    )

    // Link workspace node_modules so externalized @i18n.site/lang resolves in temp dir
    symlinkSync(
      join(process.cwd(), 'node_modules'),
      join(local_app, 'node_modules'),
      'dir'
    )

    // Execute downloaded standalone I18n/_.js directly
    const doc = makeDomShim()
    globalThis.document = doc
    const { init } = await import(
        pathToFileURL(join(local_app, 'src/ui/$i18n/_.js')).href
      ),
      unLang = init(['zh', 'en'], 'zh', 'zh'),
      { default: I18nInstalled } = await import(
        pathToFileURL(join(local_app, 'src/ui/I18n/_.js')).href
      ),
      un_i18n = I18nInstalled(doc.body, ['zh', 'en'])
    try {
      await waitLabel(doc.body.children[0])
      expect(
        doc.head.children.some(
          (el) => el.tagName === 'LINK' && el.href.endsWith('/I18n/_.css')
        )
      ).toBe(true)
    } finally {
      un_i18n()
      unLang()
    }

    const pkg_app = join(tmp, 'pkg-app'),
      want_lang = dl_res.manifest.pkg['@i18n.site/lang'],
      want_icode = dl_res.manifest.pkg['@i18n.site/icode'],
      cap_add_app = join(tmp, 'cap-add-app')
    pkgWrite(pkg_app, 'pkg-app')
    const res_pkg = await addZh(pkg_app, 'I18n')
    expect(res_pkg.pkg_added).toEqual([['@i18n.site/lang', want_lang]])
    expect((await pkgRead(pkg_app)).dependencies['@i18n.site/lang']).toBe(
      want_lang
    )

    pkgWrite(pkg_app, 'pkg-app', { '@i18n.site/icode': '^0.1.2' })
    const res_cap_up = await addZh(pkg_app, 'Captcha.hix')
    expect(res_cap_up.pkg_upgraded).toEqual([
      ['@i18n.site/icode', '^0.1.2', want_icode]
    ])
    expect((await pkgRead(pkg_app)).dependencies['@i18n.site/icode']).toBe(
      want_icode
    )

    const api_app = join(tmp, 'api-app'),
      custom_path = join(api_app, 'src/ui/Captcha.hix/default.js')
    pkgWrite(api_app, 'api-app')
    const installed = await addZh(api_app, 'api')
    expect(installed.comp_li).toEqual(
      expect.arrayContaining([
        'net',
        'hix',
        'Auth.hix',
        'Captcha.hix',
        'Auth',
        'Captcha'
      ])
    )
    const custom = (await read(custom_path)).replace(
      '/captcha',
      '/my-challenge'
    )
    write(custom_path, custom)
    const updated = await addZh(api_app, 'api')
    expect(updated.kept_li).toContain('Captcha.hix/default.js')
    expect(await read(custom_path)).toBe(custom)

    const net_app = join(tmp, 'net-app')
    pkgWrite(net_app, 'net-app')
    const only_net = await addZh(net_app, 'net')
    expect(only_net.comp_li).toEqual(['$i18n', 'net', 'rx', 'store'])
    expect(only_net.pkg_added).toEqual([])
    const hix_app = join(tmp, 'hix-app')
    pkgWrite(hix_app, 'hix-app')
    const only_hix = await addZh(hix_app, 'hix')
    expect(only_hix.comp_li).toEqual(['hix', 'rx'])
    fileCheck(
      hix_app,
      ['src/ui/hix/_.js', 'src/ui/hix/_.d.ts'],
      ['src/ui/Captcha', 'src/ui/net']
    )
    pkgWrite(cap_add_app, 'cap-add-app')
    const only_cap = await addZh(cap_add_app, 'Captcha')
    expect(only_cap.pkg_added).toEqual([])
    fileCheck(
      cap_add_app,
      ['src/ui/Captcha/_.js'],
      ['src/ui/Captcha.hix', 'src/ui/net', 'src/ui/hix']
    )
    const res_cap_new = await addZh(cap_add_app, 'Captcha.hix')
    expect(res_cap_new.pkg_added).toEqual([['@i18n.site/icode', want_icode]])
    expect(existsSync(join(cap_add_app, 'src/ui/Captcha.hix/_.js'))).toBe(true)

    for (const keep_spec of [want_icode, '^99.0.0', 'workspace:*']) {
      pkgWrite(cap_add_app, 'cap-keep', {
        '@i18n.site/icode': keep_spec
      })
      const res_cap_keep = await addZh(cap_add_app, 'Captcha.hix')
      expect(res_cap_keep.pkg_added).toEqual([])
      expect(res_cap_keep.pkg_upgraded).toEqual([])
      expect(
        (await pkgRead(cap_add_app)).dependencies['@i18n.site/icode']
      ).toBe(keep_spec)
    }

    const menu_app = join(tmp, 'menu-app')
    await addCmd({
      comp_li: ['Menu'],
      cwd: menu_app,
      from: dl_res.out_dir,
      out: 'ui'
    })
    const { default: Menu } = await import(join(menu_app, 'ui/Menu/_.js')),
      { $one } = await import(join(menu_app, 'ui/dom/_.js')),
      menu = Menu(doc.body)
    menu.init('', [['Home', '/']])
    menu.setActive('/')
    expect($one(menu.root, 'MenuItem').classList.contains('A')).toBe(true)
    menu.unmount()
  },
  httpCheck = async (tmp, pub_dir) => {
    const server = Bun.serve({
      port: 0,
      async fetch(req) {
        const { pathname } = new URL(req.url),
          prefix = '/npm/@webc.site/ui',
          ver_prefix = '/npm/@webc.site/ui@0.2.0/'
        if (pathname === prefix + '/package.json') {
          return Response.json(await pkgRead(pub_dir))
        }
        if (pathname.startsWith(ver_prefix)) {
          const rel = pathname.slice(ver_prefix.length),
            full = join(pub_dir, rel)
          if (existsSync(full)) return new Response(Bun.file(full))
        }
        return new Response('Not Found', { status: 404 })
      }
    })
    try {
      const http_app = join(tmp, 'http-app'),
        base_url = 'http://127.0.0.1:' + server.port,
        cdnFetch = (url, init) => {
          const parsed = new URL(url)
          return fetch(base_url + parsed.pathname, init)
        },
        addCopy = (force) =>
          addCmd({
            comp_li: ['Copy'],
            cwd: http_app,
            out: 'ui',
            fetchFn: cdnFetch,
            cdn_li: ['mock.cdn'],
            force
          }),
        res_cdn = await addCopy(),
        copy_dep_li = [
          '$i18n',
          'Btn',
          'Copy',
          'Lg',
          'Pop',
          'dom',
          'rx',
          'store'
        ]
      expect(res_cdn.comp_li).toEqual(copy_dep_li)
      fileCheck(http_app, ['ui/cache.csv', 'ui/Copy/i18n/en.js'])

      // Rerun without edits: all files skipped
      const res_skip = await addCopy()
      expect(res_skip.written_li).toEqual([])
      expect(res_skip.skipped_li.length).toBeGreaterThan(0)

      // Edit Copy/_.css locally: protected in kept_li until --force
      write(join(http_app, 'ui/Copy/_.css'), '.Copy{color:blue}\n')
      const res_kept = await addCopy()
      expect(res_kept.kept_li).toEqual(['Copy/_.css'])
      expect(await read(join(http_app, 'ui/Copy/_.css'))).toBe(
        '.Copy{color:blue}\n'
      )

      // Losing the cache must not turn a reinstall into a forced overwrite.
      write(join(http_app, 'ui/cache.csv'), '')
      const recovered = await addCopy()
      expect(recovered.kept_li).toEqual(['Copy/_.css'])
      expect(recovered.written_li).toEqual([])
      expect(await read(join(http_app, 'ui/Copy/_.css'))).toBe(
        '.Copy{color:blue}\n'
      )

      // Overwrite with force: true
      const res_force = await addCopy(true)
      expect(res_force.written_li).toContain('Copy/_.css')

      // Direct Stage-2 URL install (<origin>/Copy.js -> auto resolves dl/)
      const direct_app = join(tmp, 'direct-app'),
        res_url = await addCmd({
          comp_li: [base_url + '/npm/@webc.site/ui@0.2.0/Copy.js'],
          cwd: direct_app,
          out: 'ui'
        })
      expect(res_url.comp_li).toEqual(copy_dep_li)
      expect(existsSync(join(direct_app, 'ui/Copy/_.js'))).toBe(true)
      const cap_url = base_url + '/npm/@webc.site/ui@0.2.0/'
      for (const path of ['Captcha.hix.js', 'dl/Captcha.hix/_.js']) {
        const res = await addCmd({
          comp_li: [cap_url + path],
          cwd: direct_app,
          out: 'ui',
          lang_li: ['zh']
        })
        expect(res.comp_li).toEqual(
          expect.arrayContaining(['Captcha', 'hix', 'Captcha.hix', 'net'])
        )
      }
    } finally {
      server.stop(true)
    }
  }

afterEach(domReset)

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
    expect(await read(join(dir, runtime))).not.toContain('/_i18n/')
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
  afterAll(() => dir?.remove())

  test('dl includes component sources and styles without demos', () =>
    dlCheck(dl_res))
  test(
    'pub resolves imports, respects bundle budgets and runs without a bundler',
    () => pubCheck(dl_res, pub_res),
    60000
  )
  test('unused features disappear after rebundling published ESM', async () => {
    const dir = pub_res.out_dir,
      net = await bundle(dir, 'hix', 'net'),
      req = await bundle(dir, 'hix', 'req'),
      stream = await bundle(dir, 'hix', 'stream'),
      url = await bundle(dir, 'net', 'apiUrl'),
      status = await bundle(dir, 'router', 'RT_OK'),
      router = await bundle(dir, 'router', 'init'),
      lang = await bundle(dir, '$i18n', 'LANG'),
      brief = await bundle(dir, 'markdown', 'mdBrief'),
      parser = await bundle(dir, 'markdown', 'parse'),
      math = await bundle(dir, 'math', 'default'),
      digit = await bundle(dir, 'scan', 'isDigit'),
      split = await bundle(dir, 'Md', 'mdSplit'),
      adapter = await bundle(dir, 'Auth.hix', 'init'),
      auth = await bundle(dir, 'Auth', 'onAuth'),
      profile = await bundle(dir, 'UserConf', 'init, nameField')
    expect(net).toContain('fetch(')
    expect(net.length).toBeLessThan(400)
    expect(req).not.toContain('stream ended without StreamEnd')
    expect(stream).not.toContain(
      'response stream ended before every call settled'
    )
    expect(url).not.toContain('BroadcastChannel')
    expect(url.length).toBeLessThan(350)
    expect(status).not.toContain('pointerover')
    expect(status.length).toBeLessThan(80)
    expect(gzipSync(router).length).toBeLessThan(2800)
    expect(lang.length).toBeLessThan(80)
    expect(brief).not.toContain('CSSStyleSheet')
    expect(gzipSync(brief).length).toBeLessThan(850)
    expect(parser).not.toContain('CSSStyleSheet')
    expect(parser).not.toContain('MdMathBlock')
    expect(gzipSync(parser).length).toBeLessThan(7200)
    expect(digit.length).toBeLessThan(100)
    expect(gzipSync(math).length).toBeLessThan(5800)
    expect(split.length).toBeLessThan(20000)
    expect(gzipSync(split).length).toBeLessThan(6800)
    expect(adapter.length).toBeLessThan(800)
    expect(auth).toContain('BroadcastChannel')
    expect(gzipSync(auth).length).toBeLessThan(8000)
    expect(profile).toContain('nickname')
    expect(profile).not.toContain('current-password')
    expect(gzipSync(profile).length).toBeLessThan(12000)
  })
  test(
    'local installs resolve dependencies and preserve customized defaults',
    () => localCheck(dir.path, dl_res),
    60000
  )
  test(
    'HTTP installs honor cache.csv and protect local edits until forced',
    () => httpCheck(dir.path, pub_res.out_dir),
    60000
  )
})

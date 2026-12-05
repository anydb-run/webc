import { describe, expect, test } from 'bun:test'
import {
  cpSync,
  existsSync,
  mkdtempSync,
  readdirSync,
  rmSync,
  statSync
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import addCmd from '../pkg/cli/src/cmd/add.js'
import buildCmd from '../pkg/cli/src/cmd/build.js'
import i18nCmd from '../pkg/cli/src/cmd/i18n.js'
import s3Upload from '../pkg/cli/src/s3.js'
import { I18N_WATCH_PATH, pluginWebc } from '../pkg/rsbuild/src/plugin.js'

describe('CLI add, i18n, and Rsbuild web build', () => {
  test('i18n scans directory and outputs local hashed files + manifest', async () => {
    const tmp = mkdtempSync(join(tmpdir(), 'webc-i18n-cli-'))
    try {
      const res = await i18nCmd({
        dir_li: ['ui'],
        cwd: process.cwd(),
        target: 'web',
        mode: 'prod',
        suffix: '.js',
        out: tmp
      })
      const manifest_path = join(tmp, 'web', 'manifest.json')
      expect(existsSync(manifest_path)).toBe(true)
      const manifest_json = JSON.parse(await read(manifest_path))
      expect(Object.keys(manifest_json.lang_map).sort()).toEqual(['en', 'zh'])
      expect(existsSync(join(tmp, 'web', res.web.lang_map.zh))).toBe(true)
    } finally {
      rmSync(tmp, { recursive: true, force: true })
    }
  })

  test('add recursively copies dependent components and updates package.json', async () => {
    const src_tmp = mkdtempSync(join(tmpdir(), 'webc-src-')),
      app_tmp = mkdtempSync(join(tmpdir(), 'webc-app-'))
    try {
      write(
        join(src_tmp, 'Base/_.js'),
        "import { $div } from '@webc.site/web'\nexport default $div\n"
      )
      write(join(src_tmp, 'Base/_.styl'), '.Base\n  display flex\n')
      write(join(src_tmp, 'Base/i18n/zh/_.nt'), 'ok: 确定\n')
      write(
        join(src_tmp, 'Panel/_.js'),
        "import '../Base/_.js'\nimport dayjs from 'dayjs'\nexport default () => dayjs\n"
      )
      write(join(src_tmp, 'Panel/demo/_.js'), '// should not be copied\n')

      const res = await addCmd({
        comp_li: ['Panel'],
        cwd: app_tmp,
        from_dir: src_tmp,
        dest: 'src/ui',
        install: false
      })
      expect(res.comp_li.sort()).toEqual(['Base', 'Panel'])
      expect(existsSync(join(app_tmp, 'src/ui/Base/_.js'))).toBe(true)
      expect(existsSync(join(app_tmp, 'src/ui/Panel/_.js'))).toBe(true)
      expect(existsSync(join(app_tmp, 'src/ui/Panel/demo'))).toBe(false)

      const pkg = JSON.parse(await read(join(app_tmp, 'package.json')))
      expect(pkg.dependencies['@webc.site/web']).toBe('*')
      expect(pkg.dependencies.dayjs).toBe('*')
    } finally {
      rmSync(src_tmp, { recursive: true, force: true })
      rmSync(app_tmp, { recursive: true, force: true })
    }
  })

  test('add installs real ui/I18n with transitive Box and Scroll dependencies + assets', async () => {
    const app_tmp = mkdtempSync(join(tmpdir(), 'webc-real-i18n-'))
    try {
      const res = await addCmd({
        comp_li: ['I18n'],
        cwd: app_tmp,
        dest: 'src/ui',
        install: false
      })
      expect(res.comp_li.sort()).toEqual(['Box', 'I18n', 'Scroll'])
      expect(existsSync(join(app_tmp, 'src/ui/Box/svg/x.svg'))).toBe(true)
      expect(
        existsSync(join(app_tmp, 'src/ui/Scroll/cursor/scrollv.svg'))
      ).toBe(true)
      expect(existsSync(join(app_tmp, 'src/ui/I18n/svg/i18n.svg'))).toBe(true)
      expect(existsSync(join(app_tmp, 'src/ui/Box/demo'))).toBe(false)
      expect(existsSync(join(app_tmp, 'src/ui/Scroll/demo'))).toBe(false)
      expect(existsSync(join(app_tmp, 'src/ui/I18n/demo'))).toBe(false)

      const pkg = JSON.parse(await read(join(app_tmp, 'package.json')))
      expect(pkg.dependencies['@i18n.site/lang']).toBe('*')
      expect(pkg.dependencies['@webc.site/i18n']).toBe('*')
      expect(pkg.dependencies['@webc.site/web']).toBe('*')
    } finally {
      rmSync(app_tmp, { recursive: true, force: true })
    }
  })

  test('build compiles ui/I18n/demo (with Box + Scroll + @i18n.site/lang) to Web & Lynx', async () => {
    const rel_out = join('.cache', 'test-i18n-build')
    rmSync(join(process.cwd(), rel_out), { recursive: true, force: true })
    try {
      const res = await buildCmd({
        entry: 'ui/I18n/demo/_.js',
        dir_li: ['ui'],
        cwd: process.cwd(),
        target: 'all',
        out: rel_out
      })
      const web_js_dir = join(res.out_dir, 'web', 'static', 'js'),
        js_files = readdirSync(web_js_dir).filter((f) => f.endsWith('.js')),
        bundle_txt = (
          await Promise.all(js_files.map((f) => read(join(web_js_dir, f))))
        ).join('\n'),
        lynx_bundle = join(res.out_dir, 'lynx', 'main.lynx.bundle')

      expect(existsSync(join(res.out_dir, 'web', 'main.html'))).toBe(true)
      expect(bundle_txt).not.toContain('$i18n(')
      expect(bundle_txt).toContain('i18nReg')
      expect(existsSync(lynx_bundle)).toBe(true)
      expect(statSync(lynx_bundle).size > 0).toBe(true)
    } finally {
      rmSync(join(process.cwd(), rel_out), { recursive: true, force: true })
      rmSync(join(process.cwd(), '.cache', 'webc-build'), {
        recursive: true,
        force: true
      })
    }
  })

  test('build compiles ui/Toast/demo and ui/Tab/demo to Web & Lynx bundles', async () => {
    for (const comp of ['Toast', 'Tab']) {
      const rel_out = join('.cache', 'test-' + comp.toLowerCase() + '-build')
      rmSync(join(process.cwd(), rel_out), { recursive: true, force: true })
      try {
        const res = await buildCmd({
            entry: 'ui/' + comp + '/demo/_.js',
            dir_li: ['ui'],
            cwd: process.cwd(),
            target: 'all',
            out: rel_out
          }),
          lynx_bundle = join(res.out_dir, 'lynx', 'main.lynx.bundle')

        expect(existsSync(join(res.out_dir, 'web', 'main.html'))).toBe(true)
        expect(existsSync(lynx_bundle)).toBe(true)
        expect(statSync(lynx_bundle).size > 0).toBe(true)
      } finally {
        rmSync(join(process.cwd(), rel_out), { recursive: true, force: true })
        rmSync(join(process.cwd(), '.cache', 'webc-build'), {
          recursive: true,
          force: true
        })
      }
    }
  })

  test('build compiles ui/Copy/demo with Rsbuild web & lynx environments and rewrites $i18n', async () => {
    const rel_out = join('.cache', 'test-build-out')
    rmSync(join(process.cwd(), rel_out), { recursive: true, force: true })
    try {
      const res = await buildCmd({
        entry: 'ui/Copy/demo/_.js',
        dir_li: ['ui'],
        cwd: process.cwd(),
        target: 'all',
        out: rel_out
      })
      const web_js_dir = join(res.out_dir, 'web', 'static', 'js'),
        js_files = readdirSync(web_js_dir).filter((f) => f.endsWith('.js')),
        bundle_txt = (
          await Promise.all(js_files.map((f) => read(join(web_js_dir, f))))
        ).join('\n')

      expect(existsSync(join(res.out_dir, 'web', 'main.html'))).toBe(true)
      expect(existsSync(join(res.out_dir, 'web', 'main.web.bundle'))).toBe(
        false
      )
      expect(js_files.length > 0).toBe(true)
      expect(bundle_txt).not.toContain('$i18n(')
      expect(bundle_txt).toContain('i18nReg')
      expect(
        existsSync(join(res.out_dir, 'i18n', 'web', 'manifest.json'))
      ).toBe(true)
      expect(
        existsSync(join(res.out_dir, 'i18n', 'lynx', 'manifest.json'))
      ).toBe(true)
      const lynx_bundle = join(res.out_dir, 'lynx', 'main.lynx.bundle')
      expect(existsSync(lynx_bundle)).toBe(true)
      expect(statSync(lynx_bundle).size > 0).toBe(true)
    } finally {
      rmSync(join(process.cwd(), rel_out), { recursive: true, force: true })
      rmSync(join(process.cwd(), '.cache', 'webc-build'), {
        recursive: true,
        force: true
      })
    }
  })

  test('build with desktop=true stages desktop/lynxtron/main.lynx.bundle and pluginWebc serves /_i18n_watch', async () => {
    const tmp = mkdtempSync(join(tmpdir(), 'webc-desktop-build-'))
    try {
      cpSync(join(process.cwd(), 'ui/Copy'), join(tmp, 'ui/Copy'), {
        recursive: true
      })
      const res = await buildCmd({
        entry: 'ui/Copy/demo/_.js',
        dir_li: ['ui'],
        cwd: tmp,
        target: 'web',
        desktop: true
      })
      expect(res.desktop_bundle).toBe(
        join(tmp, 'desktop', 'lynxtron', 'main.lynx.bundle')
      )
      expect(existsSync(res.desktop_bundle)).toBe(true)
      expect(statSync(res.desktop_bundle).size > 0).toBe(true)
    } finally {
      rmSync(tmp, { recursive: true, force: true })
    }

    const plug = pluginWebc({ cwd: process.cwd() }),
      mw_li = [],
      close_li = []
    plug.setup({
      transform: () => {},
      onBeforeStartDevServer: (cb) =>
        cb({ server: { middlewares: { use: (fn) => mw_li.push(fn) } } }),
      onCloseDevServer: (cb) => close_li.push(cb)
    })
    const chunk_li = [],
      head_li = []
    await mw_li[0](
      { url: I18N_WATCH_PATH, on: () => {} },
      {
        writeHead: (code, hdr) => head_li.push([code, hdr['Content-Type']]),
        write: (s) => chunk_li.push(s)
      },
      () => {}
    )
    expect(head_li[0][0]).toBe(200)
    expect(head_li[0][1]).toContain('text/event-stream')
    expect(chunk_li).toEqual(['retry: 1000\n\n'])
    close_li[0]()
  })

  test('s3Upload routes unsuffixed suffix to upload and dotted suffix to uploadExt', async () => {
    const call_li = [],
      mockUp = async (buf, ext) => {
        call_li.push(['up', buf.toString(), ext])
        return 'https://cdn.test/bare'
      },
      mockUpExt = async (buf, ext) => {
        call_li.push(['upExt', buf.toString(), ext])
        return 'https://cdn.test/hash.' + ext
      }

    expect(await s3Upload('["ok"]', 'js', '.js', mockUp, mockUpExt)).toBe(
      'https://cdn.test/hash.js'
    )
    expect(await s3Upload('["ok"]', 'json', '', mockUp, mockUpExt)).toBe(
      'https://cdn.test/bare'
    )
    expect(await s3Upload('["ok"]', 'json', '.mjs', mockUp, mockUpExt)).toBe(
      'https://cdn.test/hash.mjs'
    )
    expect(call_li).toEqual([
      ['upExt', '["ok"]', 'js'],
      ['up', '["ok"]', 'json'],
      ['upExt', '["ok"]', 'mjs']
    ])
  })
})

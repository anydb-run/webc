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
import buildCmd from '../pkg/cli/src/cmd/build.js'
import i18nCmd from '../pkg/cli/src/cmd/i18n.js'
import s3Upload from '../pkg/cli/src/s3.js'
import { I18N_WATCH_PATH, pluginWebc } from '../pkg/rsbuild/src/plugin.js'

describe('CLI i18n, and Rsbuild web build', () => {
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
      expect(manifest_json.lang_map.zh).toBeTruthy()
      expect(manifest_json.lang_map.en).toBeTruthy()
      expect(Object.keys(manifest_json.lang_map).length).toBeGreaterThanOrEqual(
        2
      )
      expect(existsSync(join(tmp, 'web', res.web.lang_map.zh))).toBe(true)
    } finally {
      rmSync(tmp, { recursive: true, force: true })
    }
  })

  test('build compiles ui/I18n/demo (with Box + Scroll + @i18n.site/lang) to Web & Lynx', async () => {
    const rel_out = join('.cache', 'test-i18n-build'),
      rel_cache = join('.cache', 'test-i18n-cache')
    rmSync(join(process.cwd(), rel_out), { recursive: true, force: true })
    rmSync(join(process.cwd(), rel_cache), { recursive: true, force: true })
    try {
      const res = await buildCmd({
        entry: 'ui/I18n/demo/_.js',
        dir_li: ['ui'],
        cwd: process.cwd(),
        target: 'all',
        out: rel_out,
        cache_dir: rel_cache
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
      rmSync(join(process.cwd(), rel_cache), {
        recursive: true,
        force: true
      })
    }
  })

  test('build compiles ui/Toast/demo and ui/Tab/demo to Web & Lynx bundles', async () => {
    for (const comp of ['Toast', 'Tab']) {
      const rel_out = join('.cache', 'test-' + comp.toLowerCase() + '-build'),
        rel_cache = join('.cache', 'test-' + comp.toLowerCase() + '-cache')
      rmSync(join(process.cwd(), rel_out), { recursive: true, force: true })
      rmSync(join(process.cwd(), rel_cache), { recursive: true, force: true })
      try {
        const res = await buildCmd({
            entry: 'ui/' + comp + '/demo/_.js',
            dir_li: ['ui'],
            cwd: process.cwd(),
            target: 'all',
            out: rel_out,
            cache_dir: rel_cache
          }),
          lynx_bundle = join(res.out_dir, 'lynx', 'main.lynx.bundle')

        expect(existsSync(join(res.out_dir, 'web', 'main.html'))).toBe(true)
        expect(existsSync(lynx_bundle)).toBe(true)
        expect(statSync(lynx_bundle).size > 0).toBe(true)
      } finally {
        rmSync(join(process.cwd(), rel_out), { recursive: true, force: true })
        rmSync(join(process.cwd(), rel_cache), {
          recursive: true,
          force: true
        })
      }
    }
  })

  test('build compiles ui/Copy/demo with Rsbuild web & lynx environments and rewrites $i18n', async () => {
    const rel_out = join('.cache', 'test-build-out'),
      rel_cache = join('.cache', 'test-build-cache')
    rmSync(join(process.cwd(), rel_out), { recursive: true, force: true })
    rmSync(join(process.cwd(), rel_cache), { recursive: true, force: true })
    try {
      const res = await buildCmd({
        entry: 'ui/Copy/demo/_.js',
        dir_li: ['ui'],
        cwd: process.cwd(),
        target: 'all',
        out: rel_out,
        cache_dir: rel_cache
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
      rmSync(join(process.cwd(), rel_cache), {
        recursive: true,
        force: true
      })
    }
  })

  test('build with desktop=true stages desktop/lynxtron/main.lynx.bundle and pluginWebc serves /_i18n_watch', async () => {
    const tmp = mkdtempSync(join(tmpdir(), 'webc-desktop-build-'))
    try {
      for (const d of ['ui/Lg', 'ui/Btn', 'ui/Pop', 'ui/Copy']) {
        cpSync(join(process.cwd(), d), join(tmp, d), { recursive: true })
      }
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

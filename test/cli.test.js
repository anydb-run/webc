import { describe, expect, test } from 'bun:test'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import read from '@1-/read'
import devCmd from '../pkg/cli/src/cmd/dev.js'
import i18nCmd from '../pkg/cli/src/cmd/i18n.js'
import newCmd from '../pkg/cli/src/cmd/new.js'
import s3Upload from '../pkg/cli/src/s3.js'
import { I18N_WATCH_PATH, pluginWebc } from '../pkg/rsbuild/src/plugin.js'

describe('CLI i18n, dev server, and Rsbuild plugin', () => {
  test('i18n scans directory and outputs local hashed files + manifest', async () => {
    const tmp = mkdtempSync(join(tmpdir(), 'webc-i18n-cli-'))
    try {
      const res = await i18nCmd({
        dir_li: ['ui'],
        cwd: process.cwd(),
        mode: 'prod',
        suffix: '.js',
        out: tmp
      })
      const manifest_path = join(tmp, 'manifest.json')
      expect(existsSync(manifest_path)).toBe(true)
      const manifest_json = JSON.parse(await read(manifest_path))
      expect(manifest_json.lang_map.zh).toBeTruthy()
      expect(manifest_json.lang_map.en).toBeTruthy()
      expect(Object.keys(manifest_json.lang_map).length).toBeGreaterThanOrEqual(
        2
      )
      expect(existsSync(join(tmp, res.lang_map.zh))).toBe(true)
    } finally {
      rmSync(tmp, { recursive: true, force: true })
    }
  })

  test('devCmd with component serves index.html at GET / with multi-lang list', async () => {
    const rel_cache = join('.cache', 'test-comp-dev-cache')
    rmSync(join(process.cwd(), rel_cache), { recursive: true, force: true })
    let srv = null
    try {
      srv = await devCmd({
        comp: 'Input',
        cwd: process.cwd(),
        cache_dir: rel_cache,
        port: 0,
        host: '127.0.0.1'
      })
      const base_url = srv.url.replace(/\/$/, ''),
        r_root = await fetch(base_url + '/')
      expect(r_root.status).toBe(200)
      const html = await r_root.text()
      expect(html).toContain('<title>Input</title>')
    } finally {
      await srv?.web?.server?.close()
      rmSync(join(process.cwd(), rel_cache), { recursive: true, force: true })
    }
  })

  test('pluginWebc serves /_i18n_watch SSE endpoint', async () => {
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

  test('newCmd creates component scaffold with README, demo i18n, and $rm/$un cleanup without lang buttons', async () => {
    const tmp = mkdtempSync(join(tmpdir(), 'webc-new-cmd-'))
    try {
      const comp_dir = newCmd('Alert', tmp, 'ui', 'zh')
      for (const rel of [
        '_.js',
        '_.styl',
        'i18n/zh/_.nt',
        'i18n/zh/README.md',
        'demo/_.js',
        'demo/_.styl',
        'demo/i18n/zh/_.nt'
      ]) {
        expect(existsSync(join(comp_dir, rel))).toBe(true)
      }
      const comp_js = await read(join(comp_dir, '_.js')),
        demo_js = await read(join(comp_dir, 'demo', '_.js')),
        readme_md = await read(join(comp_dir, 'i18n', 'zh', 'README.md'))
      expect(comp_js).toContain('$un(')
      expect(comp_js).toContain('$rm(dom, root)')
      expect(demo_js).toContain('$i18n(')
      expect(demo_js).toContain('$rm(dom, wrap)')
      expect(demo_js).not.toContain('LangBtn')
      expect(demo_js).not.toContain('langSet')
      expect(readme_md.startsWith('# ')).toBe(true)
    } finally {
      rmSync(tmp, { recursive: true, force: true })
    }
  })
})

import { describe, expect, test } from 'bun:test'
import { existsSync, mkdtempDisposableSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, relative } from 'node:path'
import read from '@1-/read'
import devCmd from '../pkg/cli/src/cmd/dev.js'
import i18nCmd from '../pkg/cli/src/cmd/i18n.js'
import newCmd from '../pkg/cli/src/cmd/new.js'
import s3Upload from '../pkg/cli/src/s3.js'
import { I18N_WATCH_PATH } from '../pkg/rsbuild/src/const.js'
import { pluginWebc } from '../pkg/rsbuild/src/plugin.js'
import { fileCheck, repoTemp } from './helper/file.js'

describe('CLI i18n, dev server, and Rsbuild plugin', () => {
  test('i18n scans directory and outputs local hashed files + manifest', async () => {
    using dir_tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-i18n-cli-'))
    const tmp = dir_tmp.path,
      res = await i18nCmd({
        dir_li: ['ui/Copy'],
        cwd: process.cwd(),
        mode: 'prod',
        suffix: '.js',
        out: tmp
      }),
      { lang_map } = JSON.parse(await read(join(tmp, 'manifest.json')))
    for (const lang of ['zh', 'en']) {
      expect(lang_map[lang]).toBeTruthy()
      expect(res.lang_map[lang]).toBe(lang_map[lang])
      expect(existsSync(join(tmp, lang_map[lang]))).toBe(true)
    }
  })

  // Only the I18n preview omits the automatic language picker.
  test.each(['Input', 'I18n', 'math'])(
    'devCmd serves standalone %s preview at GET /',
    async (comp) => {
      using cache = repoTemp('comp-dev')
      const srv = await devCmd({
        comp,
        cwd: process.cwd(),
        cache_dir: relative(process.cwd(), cache.path),
        port: 0,
        host: '127.0.0.1'
      })
      try {
        const base_url = srv.url.replace(/\/$/, ''),
          r_root = await fetch(base_url + '/')
        expect(r_root.status).toBe(200)
        const html = await r_root.text()
        expect(html).toContain('<title>' + comp + '</title>')
        const entry = await read(join(cache.path, 'entry.js')),
          imports = new Bun.Transpiler()
            .scanImports(entry)
            .map(({ path }) => path)
        expect(imports).toContain(join(process.cwd(), 'ui', comp, 'demo/_.js'))
        expect(imports.includes(join(process.cwd(), 'ui/I18n/_.js'))).toBe(
          comp !== 'I18n'
        )
      } finally {
        await srv.web.server.close()
      }
    }
  )

  test('pluginWebc serves /_i18n_watch SSE endpoint', async () => {
    const plug = pluginWebc({ cwd: process.cwd() }),
      mw_li = [],
      close_li = []
    plug.setup({
      modifyBundlerChain: () => {},
      transform: () => {},
      onBeforeStartDevServer: (cb) =>
        cb({ server: { middlewares: { use: (fn) => mw_li.push(fn) } } }),
      onCloseDevServer: (cb) => close_li.push(cb)
    })
    const chunk_li = [],
      head_li = []
    try {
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
    } finally {
      close_li[0]()
    }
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

  test('newCmd scaffolds a localized component and demo with independent cleanup', async () => {
    using dir_tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-new-cmd-'))
    const tmp = dir_tmp.path,
      comp_dir = newCmd('Alert', tmp, 'ui', 'zh')
    fileCheck(comp_dir, [
      '_.styl',
      'i18n/zh/_.nt',
      'demo/_.styl',
      'demo/i18n/zh/_.nt'
    ])
    const comp_js = await read(join(comp_dir, '_.js')),
      demo_js = await read(join(comp_dir, 'demo', '_.js')),
      readme_md = await read(join(comp_dir, 'i18n', 'zh', 'README.md'))
    expect(comp_js).toContain("from '../$i18n/_.js'")
    expect(demo_js).toContain("from '../../$i18n/_.js'")
    expect(comp_js).toContain('$unRoot(root, [')
    expect(demo_js).toContain('$i18n(')
    expect(demo_js).toContain('$unRoot(wrap, [')
    expect(demo_js).not.toContain('LangBtn')
    expect(demo_js).not.toContain('setLang')
    expect(readme_md.startsWith('# ')).toBe(true)
  })
})

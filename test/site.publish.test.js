import { expect, test } from 'bun:test'
import { spawnSync } from 'node:child_process'
import { hash } from 'node:crypto'
import { mkdtempDisposableSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { init as initSite } from '../pkg/site/src/build.js'
import {
  ASSET_CSS,
  ASSET_JS,
  ASSET_MIME_LI,
  bundleEmit,
  diskEmitMake,
  emitPoolMake
} from '../pkg/site/src/asset.js'
import { confLoad } from '../pkg/site/src/conf.js'
import { fileCheck, siteFixture } from './helper/file.js'

const siteRoot = siteFixture(),
  ROOT = resolve(import.meta.dirname, '..'),
  CDN = 'https://static.example.org/pkg/',
  KEY = '@i18n.site/icode/',
  textKey = (mime, text) =>
    hash('sha3-256', mime + '\0' + text, 'base64url').slice(0, 12)

test('site CLI accepts the target, config path and preview action only', () => {
  const cli = (...args) =>
      spawnSync(process.execPath, ['pkg/cli/src/_.js', 'site', ...args], {
        cwd: ROOT,
        encoding: 'utf8'
      }),
    help = cli('--help'),
    text = help.stdout
  expect(help.status).toBe(0)
  expect(text).toContain('--conf')
  expect(text).toContain('--preview')
  expect(text).not.toMatch(
    /--(cdn-|extensionless|importmap|s3|out|ext|suffix|mode|host|port|tran|site-dir|ui-dir|from)/
  )
  const removed = cli('s3', '--cdn-prefix', CDN, '-c', 'missing.nt')
  expect(removed.status).not.toBe(0)
  expect(removed.stderr).toContain('cdn-prefix')
})

test('site.nt controls paths, language, preview and per-target options', async () => {
  using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-conf-'))
  const conf = join(temp.path, 'site.nt')
  write(
    conf,
    [
      'from: en',
      'ui_dir: components',
      'out: release',
      'tran: true',
      'preview:',
      '  host: 127.0.0.2',
      '  port: 4321',
      'page:',
      '  prefix: /static/bundle/',
      '  ext: .html',
      's3:',
      '  prefix: ' + CDN,
      '  extensionless: false',
      '  cdn_out: release/s3/objects'
    ].join('\n')
  )
  const page = await confLoad({ conf, mode: 'page' }),
    s3 = await confLoad({ conf, mode: 's3' })
  expect(page.from).toBe('en')
  expect(page.ui_dir).toBe('components')
  expect(page.tran).toBe(true)
  expect(page.preview_host).toBe('127.0.0.2')
  expect(page.preview_port).toBe(4321)
  expect(page.ext).toBe('.html')
  expect(page.cdn_out_rel).toBe('release/page/static/bundle')
  expect(s3.cdn_pfx_li).toEqual([CDN, CDN, CDN, CDN])
  expect(s3.cdn_out_rel).toBe('release/s3/objects')
  expect(s3.cdn_suffix).toBeUndefined()
  expect(s3.imports).toEqual({})
})

test('site targets have isolated paths, external packages and suffix policies', async () => {
  const page = await confLoad({ mode: 'page' }),
    app = await confLoad({ mode: 'app' }),
    s3 = await confLoad({ mode: 's3' }),
    bundled = await confLoad({
      mode: 's3',
      cdn_prefix: CDN,
      extensionless: false,
      importmap: false
    })

  expect(page.out_rel).toBe('dist/site/page')
  expect(page.cdn_out_rel).toBe('dist/site/page/a')
  expect(page.ext).toBe('')
  expect(page.imports).toEqual({})
  expect(app.out_rel).toBe('dist/site/app')
  expect(app.css_li).toEqual([])
  expect(app.math_font).toBe('')
  expect(s3.out_rel).toBe('dist/site/s3/www')
  expect(s3.cdn_out_rel).toBe('dist/site/s3/assets')
  const [prefix] = s3.cdn_pfx_li
  expect(s3.cdn_pfx_li).toEqual([prefix, prefix, prefix, prefix])
  expect(new URL(prefix).origin).not.toBe(new URL(s3.url).origin)
  expect(s3.cdn_suffix).toBe('')
  expect(s3.imports[KEY]).toContain('cdn.jsdelivr.net/npm/@i18n.site/icode@')
  expect(bundled.cdn_suffix).toBeUndefined()
  expect(bundled.imports).toEqual({})
  await expect(confLoad({ mode: 's3', cdn_prefix: page.url })).rejects.toThrow(
    'separate'
  )
})

test('final bytes determine every ancestor key across CSS, lazy JS and entry JS', async () => {
  using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-graph-'))
  const dir = temp.path,
    entry = 'aaaaaaaaaaaa.js',
    lazy = 'bbbbbbbbbbbb.js',
    css = 'cccccccccccc.css',
    icon = 'dddddddddddd.svg',
    manifest = { entries: { app: { initial: { js: [CDN + entry] } } } },
    run = async (content) => {
      write(join(dir, icon), content)
      const output = new Map(),
        [emit] = emitPoolMake(async (buf, kind, ext, digest) => {
          const text = buf.toString(),
            key = 'remote_' + digest + ext
          expect(digest).toBe(textKey(ASSET_MIME_LI[kind], text))
          output.set(key, text)
          return CDN + key
        }),
        [js_li, , key_map] = await bundleEmit(dir, manifest, emit, 'app', CDN),
        keyOf = (file) => key_map.get(file).slice(CDN.length)
      expect(js_li).toEqual([key_map.get(entry)])
      expect(output.get(keyOf(entry))).toContain(keyOf(lazy).slice(0, -3))
      expect(output.get(keyOf(lazy))).toContain(keyOf(css))
      expect(output.get(keyOf(css))).toContain(keyOf(icon))
      return key_map
    }
  write(join(dir, entry), 'const chunk="bbbbbbbbbbbb"+".js"')
  write(join(dir, lazy), 'import "./' + css + '"')
  write(join(dir, css), 'body{background:url(' + CDN + icon + ')}')
  const prev = await run('<svg/>'),
    next = await run('<svg><rect/></svg>')
  for (const file of [entry, lazy, css, icon]) {
    expect(next.get(file)).not.toBe(prev.get(file))
  }
  write(join(dir, lazy), 'import "./' + entry + '"')
  await expect(run('<svg/>')).rejects.toThrow('Circular asset reference')
})

test('app emits a local shell with a single JS including all language and view data', async () => {
  const { out_dir } = await initSite(siteRoot())
      .setMode('app')
      .setWriteHistory(false)
      .build(),
    html = await read(join(out_dir, 'index.html')),
    js = await read(join(out_dir, 'app.js'))
  expect(readdirSync(out_dir).sort()).toEqual(['app.js', 'index.html'])
  expect(html).toContain('src="./app.js"')
  expect(html).toContain('<style data-webc-math="1">')
  expect(html).not.toMatch(
    /https?:|importmap|favicon|canonical|stylesheet|modulepreload/
  )
  expect(js).toContain('doc/dev')
  expect(js).not.toContain('/S.js')
  expect(js).toContain('ui/Copy')
  expect(js).toContain('data:image/svg+xml,%3Csvg')
  expect(js).not.toContain('data:image/svg+xml;base64,')
  expect(js).not.toContain('import("@i18n.site/icode/')
}, 60000)

test('extensionless assets separate empty JS and CSS and deduplicate the same MIME', async () => {
  using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-s3-'))
  const mime_li = [],
    [emit, stats] = emitPoolMake(diskEmitMake(temp.path, mime_li), { all: '' }),
    [js, css, duplicate] = await Promise.all([
      emit('', ASSET_JS),
      emit('', ASSET_CSS),
      emit(Buffer.alloc(0), ASSET_JS)
    ])
  expect(js).not.toBe(css)
  expect(duplicate).toBe(js)
  expect(stats()).toEqual([2, 1])
  expect(Object.fromEntries(mime_li)).toEqual({
    [js]: ASSET_JS,
    [css]: ASSET_CSS
  })
  for (const key of [js, css]) expect(await read(join(temp.path, key))).toBe('')
})

test('a shared suffix retains MIME and raw binary bytes in the SHA3-256 key', async () => {
  const [emit] = emitPoolMake((_buf, _kind, ext, key) => key + ext, {
      all: 'dat'
    }),
    bytes = Uint8Array.of(255, 0, 240)
  expect(await emit(bytes, ASSET_JS)).toBe('qx_j5jYb6Hvv.dat')
  expect(await emit(bytes, ASSET_CSS)).toBe('xlgEaFatPMQp.dat')
})

test('S3 stages MIME-labelled assets, awaits configured uploads and uses import maps before preload', async () => {
  const root = siteRoot(),
    config = join(root, 'site/upload.js'),
    conf = join(root, 'site/upload.nt'),
    nt = await read(join(root, 'site/site.nt'))
  expect(nt).toContain('publish: publish.js')
  write(conf, nt.replace('publish: publish.js', 'publish: upload.js'))
  write(
    config,
    [
      "import publish from './publish.js'",
      "import { setImmediate } from 'node:timers/promises'",
      'export const uploaded = new Map()',
      'export default { s3: { ...publish.s3,',
      'async upload(key, buf, mime) { await setImmediate(); uploaded.set(key, [buf, mime]) } } }'
    ].join('\n')
  )
  const { out_dir, cdn_out_dir, emit_cnt } = await initSite(root)
      .setMode('s3')
      .setConf(conf)
      .setCdnPrefix(CDN)
      .setWriteHistory(false)
      .build(),
    { uploaded } = await import(config),
    mime = JSON.parse(await read(join(out_dir, '../mime.json'))),
    html = await read(join(out_dir, 'zh/doc/dev/index.html')),
    key_li = readdirSync(cdn_out_dir)
  expect(emit_cnt).toBeGreaterThan(0)
  expect(key_li.length).toBe(emit_cnt)
  expect(uploaded.size).toBe(emit_cnt)
  expect(
    key_li.every(
      (key) => !key.includes('.') && uploaded.get(key)[1] === mime[key]
    )
  ).toBe(true)
  expect(html).toContain('href="https://webc.site/zh/doc/dev"')
  expect(html).toContain('type="importmap"')
  expect(html.indexOf('type="importmap"')).toBeLessThan(
    html.indexOf('rel="modulepreload"')
  )
  expect(html).toContain(KEY)
  expect(await read(join(out_dir, '404.html'))).toContain('type="importmap"')
  fileCheck(out_dir, ['favicon.svg', 'S.js'], ['a', 'c'])
  const src = html.match(/<script type="module" src="([^"]+)"/)[1]
  expect(src.startsWith(CDN)).toBe(true)
  const js_key = src.slice(CDN.length),
    js = await read(join(cdn_out_dir, js_key)),
    css_li = await Promise.all(
      key_li
        .filter((key) => mime[key].startsWith('text/css'))
        .map((key) => read(join(cdn_out_dir, key)))
    ),
    css = css_li.join('\n')
  expect(css).toContain('data:image/svg+xml,%3Csvg')
  expect(css).not.toContain('data:image/svg+xml;base64,')
  expect(js).toContain('import("@i18n.site/icode/')
  expect(js).toContain('/S.js')
  expect(js).not.toContain('__webc_hash__')
  const [body, type] = uploaded.get(js_key)
  expect(body.toString()).toBe(js)
  expect(js_key).toBe(textKey(type, js))
}, 60000)

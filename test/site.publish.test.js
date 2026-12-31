import { entryFiles } from '../pkg/site/src/browser.js'
import { expect, test } from 'bun:test'
import { createHash, hash } from 'node:crypto'
import { existsSync, mkdtempDisposableSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { init as initSite, release } from '../pkg/site/src/build.js'
import {
  ASSET_CSS,
  ASSET_JS,
  ASSET_JSON,
  ASSET_MD,
  ASSET_MIME_LI,
  diskEmitMake,
  emitLimit,
  emitNew
} from '../pkg/site/src/asset.js'
import { bundleEmit } from '../pkg/site/src/bundle.js'
import bootCode from '../pkg/site/src/boot.js'
import { packEmit } from '../pkg/site/src/pack.js'
import { initialRoute, routeParse } from '../pkg/site/src/runtime/route.js'
import {
  FLAG_MATH,
  P_MD_URL,
  VIEW_404,
  VIEW_DOC,
  VIEW_HOME,
  VIEW_UI
} from '../pkg/site/src/proto.js'
import { confLoad } from '../pkg/site/src/conf.js'
import { devEntryPrep } from '../pkg/site/src/entry.js'
import { routeScan } from '../pkg/site/src/route.js'
import { siteFixture } from './helper/file.js'

const assetRoot = siteFixture(),
  CDN = 'https://static.example.org/pkg/',
  KEY = '@example/format/',
  PACKAGE_URL = 'https://cdn.example.org/format/',
  textKey = (mime, text) =>
    hash('sha3-256', mime + '\0' + text, 'base64url').slice(0, 12)

test('site.nt ranks enabled languages before generating language indices', async () => {
  using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-lang-order-'))
  const cwd = temp.path,
    load = async (lang_block) => {
      write(join(cwd, 'site/site.nt'), 'from: zh\n' + lang_block)
      return confLoad({ cwd })
    }
  for (const lang of ['ar', 'en', 'es', 'fr', 'zh', 'x-custom'])
    write(join(cwd, 'site/i18n', lang, '_.nt'), 'name: Test')
  expect(routeScan(await load('lang:\n  default: en\n')).lang_li).toEqual([
    'en',
    'zh',
    'fr',
    'es',
    'ar',
    'x-custom'
  ])
  const conf = await load(
      'lang:\n  default: en\n  order:\n    - fr\n    - ar\n    - ja\n    - en\n'
    ),
    route = routeScan(conf),
    [entry, refresh] = await devEntryPrep(conf, route, join(cwd, 'cache')),
    { LANG_LI, LANG_IDX, DEFAULT_IDX } = await import(
      entry.extra_alias['@webc.site/meta']
    )
  expect(LANG_LI).toEqual(['fr', 'ar', 'en', 'zh', 'es', 'x-custom'])
  expect(LANG_LI[DEFAULT_IDX]).toBe('en')
  expect(LANG_IDX.get('zh')).toBe(3)
  expect(refresh(conf, route, false)).toBe(false)
  const renamed = { ...conf, name: 'Changed' }
  expect(refresh(renamed, route, false)).toBe(true)
  expect(refresh(renamed, route, false)).toBe(false)
  const next = await load('style: theme.styl')
  refresh(next, routeScan(next), false)
  expect(await read(entry.entry.app)).toContain('theme.styl')
  refresh(conf, route, false)
  expect(await read(entry.entry.app)).not.toContain('theme.styl')
  await expect(load('lang:\n  order:\n    - zh\n    - zh\n')).rejects.toThrow(
    'Duplicate language'
  )
  await expect(load('lang:\n  order: en\n')).rejects.toThrow('Expected a list')
  await expect(load('lang:\n  order:\n    - "en us"\n')).rejects.toThrow(
    'Invalid language code'
  )
  await expect(load('lang: en\n')).rejects.toThrow('Expected a mapping')
})

test('site.nt controls paths, language, preview and per-target options', async () => {
  using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-conf-'))
  const conf = join(temp.path, 'site.nt')
  write(
    conf,
    [
      'from: en',
      'out: release',
      'tran: true',
      'preview:',
      '  host: 127.0.0.2',
      '  port: 4321',
      'page:',
      '  prefix: /static/bundle/',
      's3:',
      '  prefix: ' + CDN,
      '  extensionless: false',
      '  cdn_out: release/s3/objects'
    ].join('\n')
  )
  const page = await confLoad({ conf, mode: 'page' }),
    s3 = await confLoad({ conf, mode: 's3' })
  expect(page.from).toBe('en')
  expect(page.tran).toBe(true)
  expect(page.preview_host).toBe('127.0.0.2')
  expect(page.preview_port).toBe(4321)
  expect(page.cdn_out_rel).toBe('release/page/static/bundle')
  expect(s3.cdn_prefix).toBe(CDN)
  expect(s3.cdn_out_rel).toBeUndefined()
  expect(s3.cdn_suffix).toBeUndefined()
  expect(s3.imports).toEqual({})
})

test('li preserves link order and rejects invalid classes and addresses', async () => {
  using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-links-'))
  const conf = join(temp.path, 'site.nt'),
    load = async (text) => {
      write(conf, text)
      return (await confLoad({ conf })).link_li
    }
  expect(await load('name: WebC')).toEqual([])
  expect(
    await load('li:\n  x: https://x.com/\n  bsky: https://bsky.app/')
  ).toEqual([
    ['x', 'https://x.com/'],
    ['bsky', 'https://bsky.app/']
  ])
  for (const entry of [
    'x y: https://x.com/',
    'x: javascript:void(0)',
    'x: https://'
  ])
    await expect(load('li:\n  ' + entry)).rejects.toThrow('li')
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
  expect(page.imports).toEqual({})
  expect(app.out_rel).toBe('dist/site/app')
  expect(app.css_li).toEqual([])
  expect(app.math_font).toBe('')
  expect(s3.out_dir).toBeUndefined()
  expect(s3.cdn_out_dir).toBeUndefined()
  const prefix = s3.cdn_prefix
  expect(new URL(prefix).origin).not.toBe(new URL(s3.url).origin)
  expect(s3.cdn_suffix).toBe('')
  expect(s3.imports).toEqual({})
  expect(bundled.cdn_suffix).toBeUndefined()
  expect(bundled.imports).toEqual({})
  await expect(confLoad({ mode: 's3', cdn_prefix: page.url })).rejects.toThrow(
    'separate'
  )
})

test('final bytes determine every ancestor key across CSS, lazy JS and entry JS', async () => {
  const bundle = new Map(),
    entry = 'aaaaaaaaaaaa.js',
    lazy = 'bbbbbbbbbbbb.js',
    css = 'cccccccccccc.css',
    icon = 'dddddddddddd.svg',
    initial = [[CDN + entry], []],
    run = async (content) => {
      bundle.set(icon, Buffer.from(content))
      const output = new Map(),
        [emit] = emitNew(async (buf, kind, ext, digest) => {
          const text = buf.toString(),
            key = 'remote_' + digest + ext
          expect(digest).toBe(textKey(ASSET_MIME_LI[kind], text))
          output.set(key, text)
          return CDN + key
        }),
        [js_li, , key_map] = await bundleEmit(bundle, initial, emit, CDN),
        keyOf = (file) => key_map.get(file).slice(CDN.length)
      expect(js_li).toEqual([key_map.get(entry)])
      expect(output.get(keyOf(entry))).toContain(keyOf(lazy).slice(0, -3))
      expect(output.get(keyOf(lazy))).toContain(keyOf(css))
      expect(output.get(keyOf(css))).toContain(keyOf(icon))
      return key_map
    }
  bundle.set(entry, Buffer.from('const chunk="bbbbbbbbbbbb"+".js"'))
  bundle.set(lazy, Buffer.from('import "./' + css + '"'))
  bundle.set(css, Buffer.from('body{background:url(' + CDN + icon + ')}'))
  const prev = await run('<svg/>'),
    next = await run('<svg><rect/></svg>')
  for (const file of [entry, lazy, css, icon]) {
    expect(next.get(file)).not.toBe(prev.get(file))
  }
  bundle.set(lazy, Buffer.from('import "./' + entry + '"'))
  await expect(run('<svg/>')).rejects.toThrow('Circular asset reference')
})

test('bundleEmit remaps per-view JS/CSS and bootCode embeds view_map for S3', async () => {
  const bundle = new Map([
      ['app.js', Buffer.from('console.log(1)')],
      ['app.css', Buffer.from('body{}')],
      ['shared.css', Buffer.from('body{}')],
      ['v1.js', Buffer.from('export default 1')],
      ['v1.css', Buffer.from('.Hero{}')]
    ]),
    initial = [
      [CDN + 'app.js'],
      [CDN + 'app.css'],
      { 1: [[CDN + 'v1.js'], [CDN + 'shared.css', CDN + 'v1.css']] }
    ],
    [emit] = emitNew((_buf, _kind, ext, digest) => CDN + digest + ext),
    [js_li, css_li, key_map, views] = await bundleEmit(
      bundle,
      initial,
      emit,
      CDN
    )
  expect(js_li).toEqual([key_map.get('app.js')])
  expect(css_li).toEqual([key_map.get('app.css')])
  expect(views).toEqual({
    1: [[key_map.get('v1.js')], [key_map.get('v1.css')]]
  })
  const boot = bootCode({ imports: {}, css_li: [] }, [js_li, css_li, views])
  expect(boot).toContain('dataset.v')
  expect(boot).toContain('preload')
  expect(boot).not.toContain('modulepreload')
  expect(boot).toContain(key_map.get('v1.js'))
  expect(boot).toContain(key_map.get('v1.css'))
})

test('packEmit inlines SIDE_DOC and search metadata without extra SIDE_SEARCH JSON', async () => {
  const emitted = [],
    buf_map = new Map(),
    [emit] = emitNew((buf, kind, ext, digest) => {
      const key = digest + ext
      emitted.push([kind, key])
      buf_map.set(key, buf.toString())
      return key
    }),
    pack_key = await packEmit([null, [['doc', 'Docs']]], [['page1']], emit, [
      'Page title'
    ]),
    pack = JSON.parse(buf_map.get(pack_key).slice('export default '.length))
  expect(pack_key.endsWith('.js')).toBe(true)
  // SIDE_DOC is inlined; only page[0] emits as JSON.
  expect(emitted.filter(([kind]) => kind === ASSET_JSON).length).toBe(1)
  expect(pack[0][1]).toEqual([['doc', 'Docs']])
  expect(pack[2]).toEqual(['Page title'])
})

test('extensionless assets separate empty JS and CSS and deduplicate the same MIME', async () => {
  using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-s3-'))
  const mime_map = new Map(),
    [emit, stats] = emitNew(diskEmitMake(temp.path, mime_map), { all: '' }),
    [js, css, duplicate] = await Promise.all([
      emit('', ASSET_JS),
      emit('', ASSET_CSS),
      emit(Buffer.alloc(0), ASSET_JS)
    ])
  expect(js).not.toBe(css)
  expect(duplicate).toBe(js)
  expect(stats()).toEqual([2, 1])
  expect(Object.fromEntries(mime_map)).toEqual({
    [js]: ASSET_JS,
    [css]: ASSET_CSS
  })
  for (const key of [js, css]) expect(await read(join(temp.path, key))).toBe('')
})

test('a shared suffix retains MIME and raw binary bytes in the SHA3-256 key', async () => {
  const [emit] = emitNew((_buf, _kind, ext, key) => key + ext, {
      all: 'dat'
    }),
    bytes = Uint8Array.of(255, 0, 240)
  expect(await emit(bytes, ASSET_JS)).toBe('qx_j5jYb6Hvv.dat')
  expect(await emit(bytes, ASSET_CSS)).toBe('xlgEaFatPMQp.dat')
})

test('S3 builds MIME-labelled objects in memory and loads style and script URLs from B.js', async () => {
  const root = assetRoot()
  write(
    join(root, 'site/publish.js'),
    'export default {s3:{importmap:' +
      JSON.stringify({ [KEY]: PACKAGE_URL }) +
      '}}'
  )
  // Identical routes exercise asset dedup independently of translation edits.
  for (const lang of readdirSync(join(root, 'i18n'), {
    withFileTypes: true
  })) {
    if (!lang.isDirectory() || lang.name.startsWith('.')) continue
    for (const name of ['same-a', 'same-b'])
      write(
        join(root, 'i18n', lang.name, name + '.md'),
        '# Same\n\nShared body'
      )
  }
  const {
      s3: [assets, web],
      emit_cnt,
      dedup_cnt,
      lang_li,
      lang_hash_li,
      route_li
    } = await initSite(root)
      .setMode('s3')
      .setCdnPrefix(CDN)
      .setWriteHistory(false)
      .build(),
    text = (key) => web.get(key)[0].toString(),
    html = text('zh/doc/guide/dev'),
    key_li = [...assets.keys()]
  expect(existsSync(join(root, 'dist/site/s3'))).toBe(false)
  expect(existsSync(join(root, '.cache/webc-site/s3/mime.json'))).toBe(false)
  expect(existsSync(join(root, '.cache/webc-site/s3/catalog.js'))).toBe(false)
  expect(web.has('zh')).toBe(true)
  expect(web.has('zh/')).toBe(false)
  for (const [body, type, digest] of assets.values())
    expect(digest).toBe(
      createHash('sha3-256')
        .update(type + '\0')
        .update(body)
        .digest('base64')
    )
  expect(web.has('zh/doc/guide/dev.html')).toBe(false)
  expect(web.get('zh')[1]).toStartWith('text/html')
  expect(text('index.html')).toContain('P=""')
  expect(emit_cnt).toBeGreaterThan(0)
  expect(key_li.length).toBe(emit_cnt)
  expect(dedup_cnt).toBeGreaterThan(0)
  for (const key of key_li) {
    const [buf, type] = assets.get(key)
    if (type === ASSET_MIME_LI[ASSET_MD])
      expect(key).toBe(textKey(type, buf.toString()) + '.md')
    else expect(key).not.toContain('.')
  }
  const tags = [],
    body_class = new Set(['W']),
    ready = new Function('document', 'return ' + text('B.js'))({
      querySelector: (selector) =>
        selector === 'main' ? { dataset: { v: '2' } } : null,
      createElement: (tag) => ({ tag }),
      head: { append: (el) => tags.push(el) },
      body: { classList: { remove: (key) => body_class.delete(key) } }
    }),
    [map, ...links] = tags,
    { src } = links.find((el) => el.type === 'module'),
    md_url = html.match(/href=([^ >]+)[^>]+type=text\/markdown/)[1],
    index = text('zh/llms.txt'),
    [md, md_mime] = assets.get(md_url.slice(CDN.length)),
    pack_key = lang_hash_li[lang_li.indexOf('zh')][1],
    [, pages, search] = JSON.parse(
      assets.get(pack_key)[0].toString().slice('export default '.length)
    ),
    page = (out) =>
      JSON.parse(assets.get(pages[route_li.indexOf(out)])[0].toString())
  expect(search[route_li.indexOf('doc/guide/dev')]).toBe('')
  expect(search[route_li.indexOf('blog')]).toBeNull()
  expect(search[route_li.indexOf('ui')]).toBeNull()
  expect(md_url.startsWith(CDN)).toBe(true)
  expect(md_mime).toBe('text/markdown; charset=utf-8')
  expect(md.toString()).toContain('https://webc.site/zh/doc/guide/styl)')
  expect(md.toString()).not.toContain('https://webc.site/zh/doc/guide/styl.md')
  expect(index).toContain('](' + md_url + ')')
  expect(index).not.toContain('](https://webc.site/zh/')
  expect(page('doc/guide/dev')[P_MD_URL]).toBe(md_url)
  expect(page('ui')[P_MD_URL]).toBe('')
  expect(page('blog')[P_MD_URL]).toBe('')
  const same = page('doc/same-a')[P_MD_URL]
  expect(same).toBe(page('doc/same-b')[P_MD_URL])
  expect(index.split('](' + same + ')')).toHaveLength(3)
  expect(text('llms.txt')).toContain('https://webc.site/zh/llms.txt')
  expect(html).toContain('href=https://webc.site/zh/doc/guide/dev')
  expect(html).toContain('src=/B.js')
  expect(html).not.toMatch(
    /data-out|data-view|importmap|stylesheet|id=W|id="W"/
  )
  expect(html).toContain('<body class=W>')
  expect(html).toContain('.W>*{visibility:hidden')
  expect(html).toContain('.W:before{content:""')
  expect(html).not.toContain('blocking=render')
  expect(map.type).toBe('importmap')
  expect(JSON.parse(map.textContent).imports[KEY]).toBe(PACKAGE_URL)
  const preload = links[0],
    [style, ...rest] = links.filter((el) => el.rel !== 'preload')
  expect(new Set(links.map((el) => el.href || el.src)).size).toBe(links.length)
  expect(preload.rel).toBe('preload')
  expect(preload.as).toBe('script')
  expect(style.rel).toBe('stylesheet')
  for (const el of rest) el.onload()
  await Bun.sleep(0)
  expect(body_class.has('W')).toBe(true)
  style.onload()
  await ready
  expect(body_class.has('W')).toBe(false)
  for (const [buf, mime] of web.values())
    if (mime.startsWith('text/html'))
      expect(buf.toString()).not.toMatch(/modulepreload|hreflang=/)
  expect(text('404.html')).toContain('src=/B.js')
  expect(text('404.html')).not.toContain('data-out')
  for (const key of [
    'favicon.svg',
    'S.js',
    'llms.txt',
    'zh/llms.txt',
    'zh/sitemap.xml.gz',
    'sitemap.xml'
  ])
    expect(web.has(key)).toBe(true)
  for (const key of ['a', 'c', 'zh/index.md', 'zh/doc/guide/dev.md'])
    expect(web.has(key)).toBe(false)
  expect(src.startsWith(CDN)).toBe(true)
  const js_key = src.slice(CDN.length),
    js = assets.get(js_key)[0].toString(),
    css_li = await Promise.all(
      key_li
        .filter((key) => assets.get(key)[1].startsWith('text/css'))
        .map((key) => assets.get(key)[0].toString())
    ),
    css = css_li.join('\n')
  expect(css).toContain('data:image/svg+xml,%3Csvg')
  expect(css).not.toContain('data:image/svg+xml;base64,')
  const [, type] = assets.get(js_key)
  expect(js_key).toBe(textKey(type, js))
}, 60000)

const memoryRoot = siteFixture()
test('S3 publishes both maps once and previews without uploads or deleting existing output', async () => {
  const root = memoryRoot(),
    file = join(root, 'site/publish.js'),
    sentinel = join(root, 'dist/site/s3/www/keep')
  write(sentinel, 'keep')
  write(
    file,
    `export const calls=[]
export default {s3:{
 async publish(...maps){await Bun.sleep(1);calls.push(maps)}
}}`
  )
  const build = () => initSite(root).setMode('s3').setCdnPrefix(CDN),
    { s3 } = await build().build(),
    { calls } = await import(file)
  expect(calls).toHaveLength(1)
  expect(calls[0][0]).toBe(s3[0])
  expect(calls[0][1]).toBe(s3[1])
  const {
    server,
    url,
    s3: [assets]
  } = await build().setPreview(true).setPort(0).build()
  try {
    expect(calls).toHaveLength(1)
    expect(await read(sentinel)).toBe('keep')
    for (const path of ['zh', 'zh/doc/guide/dev']) {
      const res = await fetch(url + path + '/?ref=a%2Fb', {
        redirect: 'manual'
      })
      expect(res.status).toBe(301)
      expect(res.headers.get('location')).toBe(url + path + '?ref=a%2Fb')
    }
    expect((await fetch(url, { redirect: 'manual' })).status).toBe(200)
    const page = await fetch(url + 'zh'),
      html = await page.text()
    expect(page.status).toBe(200)
    expect(html).toContain('src=/B.js')
    const boot = await fetch(url + 'B.js')
    expect(boot.headers.get('cache-control')).toBe('no-store')
    expect(await boot.text()).toContain('/_assets/')
    const [key, [bytes, mime]] = assets.entries().next().value,
      resp = await fetch(url + '_assets/' + key)
    expect(resp.headers.get('content-type')).toBe(mime)
    expect(Buffer.from(await resp.arrayBuffer()).equals(bytes)).toBe(true)
  } finally {
    server.stop(true)
  }
}, 60000)

const stableRoot = siteFixture()
test('changing shared scripts and styles keeps every S3 HTML byte stable', async () => {
  const root = stableRoot(),
    [url, compile] = release(root),
    config = join(root, 'site/site.nt'),
    build = async () => (await compile(CDN))[1],
    before = await build(),
    entry = join(root, 'site/entry/app.js'),
    css = join(root, 'site/style/home.styl')
  expect(before.get('zh')[0].toString()).toContain(url)
  write(config, (await read(config)).replace(url, 'https://other.example'))
  write(entry, (await read(entry)) + '\ndocument.title += "V2"\n')
  write(css, (await read(css)) + '\nbody\n  color #abc123\n')
  const after = await build()
  expect(after.get('B.js')[0].equals(before.get('B.js')[0])).toBe(false)
  for (const [key, [body, type]] of before)
    if (type.startsWith('text/html'))
      expect(after.get(key)[0].equals(body)).toBe(true)
}, 60000)

test('initial view follows the current URL and the matching route table', () => {
  const route_idx = new Map([
      ['index', 0],
      ['doc/示例', 1],
      ['ui/Copy', 2]
    ]),
    boot_li = [
      [VIEW_HOME, 0],
      [VIEW_DOC, 256],
      [VIEW_UI, 0, 'Copy']
    ],
    first = (path, missing, math) =>
      initialRoute(path, route_idx, boot_li, missing, math)
  expect(first('/en')).toEqual(['index', VIEW_HOME, 0, ''])
  expect(first('/zh/doc/%E7%A4%BA%E4%BE%8B', false, true)).toEqual([
    'doc/示例',
    VIEW_DOC,
    256 | FLAG_MATH,
    ''
  ])
  expect(first('/ar/ui/Copy.html')).toEqual(['ui/Copy', VIEW_UI, 0, 'Copy'])
  expect(first('/missing', true)).toEqual(['404', VIEW_404, 0, ''])
  expect(first('/en/unregistered', false)).toEqual(['404', VIEW_404, 0, ''])
})

test('navigation and initial hydration use the same localized paths', () => {
  const lang_idx = new Map([
      ['zh', 0],
      ['en', 1]
    ]),
    parse = routeParse.bind(null, lang_idx, 'zh')
  expect(parse('/en', '#top')).toEqual(['en', 'index', '#top', '/en'])
  expect(parse('/en/doc/%E7%A4%BA%E4%BE%8B', '')).toEqual([
    'en',
    'doc/示例',
    '',
    '/en/doc/%E7%A4%BA%E4%BE%8B'
  ])
  expect(parse('/ui/Btn', '')).toEqual(['zh', 'ui/Btn', '', '/zh/ui/Btn'])
})

test('only distinct asset writes occupy the bounded custom emitter', async () => {
  expect(() => emitLimit(() => {}, 0)).toThrow(/concurrency/)
  let active = 0,
    peak = 0
  const save = emitLimit(async (_buf, _kind, _ext, key) => {
      peak = Math.max(peak, ++active)
      await Bun.sleep(1)
      --active
      return key
    }, 2),
    [emit, stats] = emitNew(save)
  await Promise.all(['a', 'b', 'c', 'a', 'd'].map((v) => emit(v, ASSET_JS)))
  expect(peak).toBe(2)
  expect(stats()).toEqual([4, 1])
})

test('entryFiles preserves order and excludes the entry from repeated view groups', () => {
  const group = (...names) => ({ getFiles: () => names }),
    app = group('base.css', 'app.js', 'app.css', 'app.js', 'base.css'),
    groups = new Map([
      ['v2', group('app.js', 'other.js', 'app.css', 'extra.css', 'extra.css')],
      ['v3', app],
      ['internal', group('skip.js')]
    ])
  expect(
    entryFiles(
      { entrypoints: new Map([['app', app]]), namedChunkGroups: groups },
      '/'
    )
  ).toEqual([
    ['/app.js'],
    ['/base.css', '/app.css'],
    { 2: [['/other.js'], ['/extra.css']] }
  ])
})

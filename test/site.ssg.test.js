import { gunzipSync } from 'node:zlib'
import { beforeAll, describe, expect, test } from 'bun:test'
import { mkdtempDisposableSync, renameSync, unlinkSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import {
  ASSET_CSS,
  ASSET_JS,
  ASSET_JSON,
  ASSET_MD,
  diskEmitMake,
  emitNew,
  extResolve
} from '../pkg/site/src/asset.js'
import { confLoad } from '../pkg/site/src/conf.js'
import publicSync, {
  faviconWatch,
  robotsEnsure
} from '../pkg/site/src/public.js'
import { faviconSync } from '../pkg/site/src/favicon.js'
import { historyLoad } from '../pkg/site/src/history.js'
import { redirectMake } from '../pkg/site/src/redirect.js'
import { PB_PAGE, siteRenderer } from '../pkg/site/src/render.js'
import {
  BLOG_DATE,
  P_MD_URL,
  P_VIEW,
  SIDE_SEARCH,
  SIDE_UI_LS,
  UI_BODY,
  VIEW_DOC
} from '../pkg/site/src/proto.js'
import { routeScan } from '../pkg/site/src/route.js'
import { rssBuild, rssPathOf } from '../pkg/site/src/rss.js'
import { sitemapFile, sitemapPart } from '../pkg/site/src/seo/sitemap.js'
import {
  absUrl,
  fileOf,
  hrefOf,
  outNorm,
  stubFileOf,
  urlJoin
} from '../pkg/site/src/url.js'
import { siteFixture } from './helper/file.js'

describe('pkg/site SSG modules', () => {
  test('url helpers map an out path to its URL and its .html file', () => {
    expect(outNorm('/')).toBe('index')
    expect(outNorm('/doc/dev.html')).toBe('doc/dev')
    expect(outNorm('/blog/')).toBe('blog')
    expect(hrefOf('zh', 'index')).toBe('/zh')
    expect(hrefOf('', 'index')).toBe('/')
    expect(hrefOf('zh', 'ui')).toBe('/zh/ui')
    expect(hrefOf('zh', 'doc/dev')).toBe('/zh/doc/dev')

    expect(fileOf('zh', 'index')).toBe('zh/index.html')
    expect(fileOf('zh', 'ui')).toBe('zh/ui.html')
    expect(fileOf('zh', 'doc/dev')).toBe('zh/doc/dev.html')

    expect(stubFileOf('doc/dev')).toBe('doc/dev.html')
    expect(stubFileOf('ui')).toBe('ui.html')
    expect(absUrl('https://webc.site/', '/zh/')).toBe('https://webc.site/zh/')
  })

  test('asset emitter supports default ext, extensionless MIME mode, dedup pool, and custom callbacks', async () => {
    expect(extResolve(ASSET_MD, { all: '' })).toBe('.md')
    expect(extResolve(ASSET_MD, { all: '.dat' })).toBe('.md')
    expect(extResolve(ASSET_JS, undefined)).toBe('.js')
    expect(extResolve(ASSET_JSON, { all: '' })).toBe('')
    expect(extResolve(ASSET_JS, { js: '.mjs' })).toBe('.mjs')
    expect(urlJoin('/a', 'font.woff2')).toBe('/a/font.woff2')
    expect(urlJoin('/a/', '/static/k')).toBe('/static/k')
    expect(urlJoin('', 'abc')).toBe('abc')
    expect(urlJoin('https://s.example.com/', 'abc')).toBe(
      'https://s.example.com/abc'
    )
    expect(urlJoin('https://s.example.com/', 'https://x.io/k')).toBe(
      'https://x.io/k'
    )

    using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-asset-'))
    const tmp = temp.path,
      mime_map = new Map(),
      [emit, stats] = emitNew(diskEmitMake(tmp, mime_map), { all: '' }),
      [k1, k2, k3] = await Promise.all([
        emit('{"a":1}', ASSET_JSON),
        emit('{"a":1}', ASSET_JSON),
        emit('body{}', ASSET_CSS)
      ])

    expect(k1).toBe(k2)
    expect(k1).not.toContain('.')
    expect(k3).not.toContain('.')
    expect(JSON.parse(await read(join(tmp, k1)))).toEqual({ a: 1 })
    expect(await read(join(tmp, k3))).toBe('body{}')
    expect(stats()).toEqual([2, 1])
    expect(mime_map.get(k1)).toBe(ASSET_JSON)
    expect(mime_map.get(k3)).toBe(ASSET_CSS)
  })

  test('faviconSync emits decodable icon sizes and invalidates stale or incomplete output', async () => {
    using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-fav-'))
    const tmp = temp.path,
      conf = {
        public_dir: join(tmp, 'public'),
        name: 'WebC',
        favicon: {
          src: join(tmp, 'logo.svg'),
          bg: '#ffffff',
          pad: 12,
          name: 'WebC',
          short_name: 'WebC',
          theme: '#0071e3'
        }
      }
    write(
      conf.favicon.src,
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><!-- editor --><circle cx="32" cy="32" r="24" fill="#0071e3"/></svg>'
    )

    const first = await faviconSync(conf, tmp)
    expect(first).toBe(true)
    expect(await read(join(conf.public_dir, 'favicon.svg'))).toBe(
      await read(conf.favicon.src)
    )
    expect(await read(conf.favicon.src)).toContain('<!-- editor -->')
    const ico = await readFile(join(conf.public_dir, 'favicon.ico'))
    expect(ico.readUInt16LE(0)).toBe(0)
    expect(ico.readUInt16LE(2)).toBe(1)
    const count = ico.readUInt16LE(4)
    expect(count).toBeGreaterThan(1)
    for (let i = 0; i < count; ++i) {
      const entry = 6 + i * 16,
        start = ico.readUInt32LE(entry + 12),
        png = ico.subarray(start, start + ico.readUInt32LE(entry + 8))
      expect(png.readUInt32BE(16)).toBe(ico[entry])
      expect(png.readUInt32BE(20)).toBe(ico[entry + 1])
    }

    const { icons } = JSON.parse(
      await read(join(conf.public_dir, 'site.webmanifest'))
    )
    expect(icons.map(({ purpose, sizes }) => [purpose, sizes])).toEqual([
      ['any', '192x192'],
      ['any', '512x512'],
      ['maskable', '192x192'],
      ['maskable', '512x512']
    ])
    for (const { src, sizes } of icons) {
      const png = await readFile(join(conf.public_dir, src))
      expect(png.readUInt32BE(16) + 'x' + png.readUInt32BE(20)).toBe(sizes)
    }

    const second = await faviconSync(conf, tmp)
    expect(second).toBe(false)

    unlinkSync(join(conf.public_dir, 'apple-touch-icon.png'))
    const third = await faviconSync(conf, tmp)
    expect(third).toBe(true)

    write(
      conf.favicon.src,
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#10b981"/></svg>'
    )
    const fourth = await faviconSync(conf, tmp)
    expect(fourth).toBe(true)

    unlinkSync(conf.favicon.src)
    await faviconSync(conf, tmp)
    expect(await read(conf.favicon.src)).toBe(
      await read(join(import.meta.dirname, '../pkg/site/src/svg/favicon.svg'))
    )
    expect(await read(join(conf.public_dir, 'favicon.svg'))).toBe(
      await read(conf.favicon.src)
    )
  })

  test('watch favicon source across atomic saves and preserve user files', async () => {
    using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-logo-'))
    const tmp = temp.path,
      src = join(tmp, 'custom', 'brand.svg'),
      conf = {
        url: 'https://webc.site',
        public_dir: join(tmp, 'public'),
        favicon: {
          src,
          bg: '#ffffff',
          pad: 0,
          name: 'WebC',
          short_name: 'WebC',
          theme: '#0071e3'
        }
      },
      robots = join(conf.public_dir, 'robots.txt'),
      icon = join(conf.public_dir, 'favicon.svg')
    write(robots, 'User-agent: *\nDisallow: /private/')
    await publicSync(conf, tmp)
    let ready
    const watcher = faviconWatch(conf, tmp, () => ready.resolve())
    try {
      for (const color of ['#123456', '#654321']) {
        ready = Promise.withResolvers()
        write(
          src + '.tmp',
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="' +
            color +
            '"/></svg>'
        )
        renameSync(src + '.tmp', src)
        await ready.promise
        expect(await read(icon)).toContain(color)
      }
      expect(await read(robots)).toContain('/private/')
    } finally {
      watcher.close()
    }
  })

  test('historyLoad preserves created dates, only bumps updated on hash change, and avoids churn', async () => {
    using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-hist-'))
    const tmp = temp.path,
      csv = join(tmp, 'history.csv'),
      t1 = '2026-01-01T00:00:00.000Z',
      t2 = '2026-02-02T00:00:00.000Z',
      page = (out, content, date) => ({
        out,
        source: { abs_file: '', content, meta: { date } }
      })

    const [m1, save1] = await historyLoad(
      csv,
      [
        page('index', 'hello', '2025-12-01T00:00:00Z'),
        page('about', 'about v1')
      ],
      tmp,
      t1
    )
    save1()
    expect(m1.get('index').created).toBe('2025-12-01T00:00:00.000Z')
    expect(m1.get('about').created).toBe(t1)
    expect(m1.get('about').updated).toBe(t1)

    const csv_after_1 = await read(csv),
      [m2, save2] = await historyLoad(
        csv,
        [page('index', 'hello'), page('about', 'about v2')],
        tmp,
        t2
      )
    expect(await read(csv)).toBe(csv_after_1)
    save2()
    expect(m2.get('index').updated).toBe('2025-12-01T00:00:00.000Z')
    expect(m2.get('about').created).toBe(t1)
    expect(m2.get('about').updated).toBe(t2)
    expect(await read(csv)).not.toBe(csv_after_1)
  })

  test('rssBuild, sitemapFile, robotsEnsure, and redirectHtml produce compliant SEO/feed markup', async () => {
    using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-seo-'))
    const tmp = temp.path,
      conf = {
        url: 'https://webc.site',
        name: 'WebC',
        from: 'zh',
        default_lang: 'en'
      },
      lang_li = ['zh', 'en'],
      page_li = [{ out: 'index' }, { out: 'blog/2026/release' }],
      history_map = new Map([
        [
          'index',
          { created: '2026-01-01T00:00:00Z', updated: '2026-01-02T00:00:00Z' }
        ]
      ])

    expect(rssPathOf('zh', 'true')).toBe('/zh/rss.xml')
    expect(rssPathOf('zh', 'blog')).toBe('/zh/blog/rss.xml')

    const rss = rssBuild({
      conf,
      lang: 'zh',
      channel: 'blog',
      item_li: [
        {
          out: 'a',
          title: 'Old',
          href: '/zh/a',
          html: '<p>old</p>',
          created: '2026-01-01T00:00:00Z'
        },
        {
          out: 'b',
          title: 'New',
          href: '/zh/b',
          html: '<p>new</p>',
          created: '2026-02-01T00:00:00Z'
        }
      ]
    })
    const feed = (created) =>
      rssBuild({
        conf,
        lang: 'zh',
        channel: 'blog',
        item_li: [{ out: 'a', href: '/zh/a', created }]
      })
    expect(feed('')).not.toContain('<pubDate>')
    expect(() => feed('invalid')).toThrow('Invalid RSS date')
    expect(rss).toContain('New')
    expect(rss.indexOf('New')).toBeLessThan(rss.indexOf('Old'))
    expect(rss).toContain('application/rss+xml')

    const file = new Map(sitemapFile(conf, lang_li, page_li, history_map)),
      sm = gunzipSync(file.get('/zh/sitemap.xml.gz')).toString(),
      en = gunzipSync(file.get('/en/sitemap.xml.gz')).toString()
    expect(file.get('/sitemap.xml')).toContain(
      '<loc>https://webc.site/en/sitemap.xml.gz</loc>'
    )
    expect(en).toContain('<loc>https://webc.site/en/blog/2026/release</loc>')
    expect(en).not.toContain('lastmod')
    expect(sm).toContain('<lastmod>2026-01-02</lastmod>')
    expect(sm).toContain('hreflang="en"')
    expect(sm).toContain('hreflang="x-default" href="https://webc.site/en"')

    expect(robotsEnsure(tmp, conf.url)).toBe(true)
    expect(robotsEnsure(tmp, conf.url)).toBe(false)

    const redirectHtml = await redirectMake({
        ...conf,
        ui_root: join(process.cwd(), 'ui')
      }),
      stub = redirectHtml(lang_li, 'doc/dev', 'Dev'),
      run = new Function(
        'location',
        'localStorage',
        'navigator',
        stub.match(/<script>(.*?)<\/script>/s)[1]
      )
    let url
    const location = {
      replace: (next) => (url = next),
      search: '?x',
      hash: '#a'
    }
    run(location, { getItem: () => 'EN-us' }, { languages: ['zh'] })
    expect(url).toBe('/en/doc/dev?x#a')
    run(location, { getItem: () => '' }, { languages: ['fr', 'zh-CN'] })
    expect(url).toBe('/zh/doc/dev?x#a')
    run(location, { getItem: () => 'ja' }, { languages: ['fr'] })
    expect(url).toBe('/en/doc/dev?x#a')
    expect(Buffer.byteLength(stub)).toBeLessThan(1536)
    expect(stub).toContain(
      '<link rel="canonical" href="https://webc.site/en/doc/dev">'
    )
    expect(stub).toContain('const S="L"')
    expect(stub).toContain('localStorage.getItem(S)')
    expect(stub).toContain('<noscript>')
  })

  test('sitemaps split at the URL or uncompressed UTF-8 byte limit', () => {
    const row = '<url><loc>中文</loc></url>',
      size = Buffer.byteLength([...sitemapPart([row, row])][0])
    expect([...sitemapPart([row, row], 2, size)]).toHaveLength(1)
    expect([...sitemapPart([row, row], 2, size - 1)]).toHaveLength(2)
    expect([...sitemapPart([row, row], 1, size)]).toHaveLength(2)
    expect(() => [...sitemapPart([row], 1, 1)]).toThrow()
  })

  describe('siteRenderer', () => {
    const siteRoot = siteFixture()
    let conf, route
    beforeAll(async () => {
      conf = await confLoad({
        cwd: siteRoot(),
        site_dir: 'site'
      })
      route = routeScan(conf)
    })

    // Share the configuration and routes, but isolate per-language renderer caches.
    const pageRenderer = async (history_map = new Map(), assets = [[], []]) => {
      const { page_li } = route,
        [[, pageBuild], [pageHtml]] = await siteRenderer(
          conf,
          route,
          history_map
        )

      return async (target, lang = 'zh') => {
        const page = page_li.find((p) => p.out === target)
        expect(page, target).toBeDefined()
        const built = await pageBuild(page, lang),
          html = await pageHtml(built, lang, page, assets)
        return [built[PB_PAGE], html]
      }
    }

    test('shares concurrent page work, retries failed publication and isolates languages', async () => {
      const page = route.page_li.find(({ out }) => out === 'ui/Copy')
      let calls = 0
      const emit = async () => {
          if (++calls === 1) throw Error('upload failed')
          return 'copy.md'
        },
        [[side, build]] = await siteRenderer(
          { ...conf, mode: 's3' },
          route,
          new Map(),
          emit
        )
      await expect(
        Promise.all([build(page, 'zh'), build(page, 'zh')])
      ).rejects.toThrow('upload failed')
      expect(calls).toBe(1)
      const [[zh], [again], [en]] = await Promise.all([
        build(page, 'zh'),
        build(page, 'zh'),
        build(page, 'en')
      ])
      expect(calls).toBe(3)
      expect(zh).toEqual(again)
      expect(zh[UI_BODY]).toBeTruthy()
      expect(zh[UI_BODY]).not.toBe(en[UI_BODY])
      const [, catalog] = await build(
        route.page_li.find(({ out }) => out === 'ui'),
        'zh'
      )
      expect(catalog).toBe(await side('zh', SIDE_UI_LS))
    })

    test('the component index links every module once and resolves all category anchors', async () => {
      const render = await pageRenderer(),
        [, html] = await render('ui'),
        links = [...html.matchAll(/href="\/zh\/ui\/([^"#?]+)"/g)].map(
          ([, name]) => name
        ),
        headings = [...html.matchAll(/id="(cat_\w+)"/g)].map(([, id]) => id),
        targets = [...html.matchAll(/href="#(cat_\w+)"/g)].map(([, id]) => id)
      expect(links.sort()).toEqual(route.comp_li.map(({ name }) => name).sort())
      const by_out = new Map(route.page_li.map((page) => [page.out, page]))
      for (const name of links)
        expect(by_out.get('ui/' + name)?.comp_name, name).toBe(name)
      expect(targets.length).toBeGreaterThan(0)
      expect(targets).toEqual(headings)
    })

    test('publishes article metadata and uses the latest post on the blog index', async () => {
      const render = await pageRenderer(),
        [page, html] = await render('blog/2026/release'),
        article = JSON.parse(
          html.match(
            /<script data-seo type="application\/ld\+json">(.*?)<\/script>/s
          )[1]
        )
      expect(article['@type']).toBe('BlogPosting')
      expect(article.datePublished).toBe(page[BLOG_DATE])
      expect(article.url).toBe('https://webc.site/zh/blog/2026/release')
      expect(html).toContain('property="og:type" content="article"')

      const [index] = await render('blog')
      expect(index[BLOG_DATE]).toBe(page[BLOG_DATE])
      const posts = [...html.matchAll(/href="\/zh\/blog\/2026\/([^"]+)"/g)].map(
        ([, post]) => post
      )
      expect(posts.indexOf('release')).toBeGreaterThanOrEqual(0)
      expect(posts.indexOf('release')).toBeLessThan(posts.indexOf('markdown'))
    })

    test('omits dates on doc and standalone pages even when history has timestamps', async () => {
      const history_map = new Map([
          [
            'doc/guide/dev',
            {
              created: '2026-12-06T08:45:35.000Z',
              updated: '2026-12-08T10:11:07.475Z',
              hash: 'abc'
            }
          ],
          [
            'about',
            {
              created: '2026-12-06T12:17:38.314Z',
              updated: '2026-12-07T22:40:08.061Z',
              hash: 'def'
            }
          ]
        ]),
        render = await pageRenderer(history_map)

      for (const target of ['doc/guide/dev', 'about']) {
        const [page, html] = await render(target)

        expect(page[P_VIEW]).toBe(VIEW_DOC)
        expect(page.length).toBe(9)
        expect(page[P_MD_URL]).toBe('https://webc.site/zh/' + target + '.md')
        expect(html).not.toContain('<time')
        expect(html).not.toContain('BlogDate')
        expect(html).not.toContain('BlogMeta')
        expect(html).not.toContain('2026-12-08')
        expect(html).not.toContain('2026-12-07')
      }
    })

    test('maps internal relative links to localized routes and repo links to configured remote base with _blank', async () => {
      const render = await pageRenderer(),
        [, html] = await render('doc/guide/dev')

      expect(html).toContain('<a href="/zh/doc/guide/styl">')
      expect(html).not.toContain('href="/zh/doc/guide/styl" target="_blank"')
      expect(html).toContain('<a href="/zh/ui/Lg">Lg</a>')
      expect(html).toContain('<a href="/zh/ui">ui/</a>')
      expect(html).toContain(
        '<a href="https://atomgit.com/anydb/webc/blob/main/skill/js.md" target="_blank" rel="noopener noreferrer">'
      )
      expect(html).toContain(
        '<a href="https://atomgit.com/anydb/webc/tree/main/pkg/" target="_blank" rel="noopener noreferrer">pkg/</a>'
      )
    })

    test('injects data-v, view CSS and script preloads only for the matching view', async () => {
      const render = await pageRenderer(new Map(), [
          ['/a/app.js'],
          ['/a/app.css'],
          {
            1: [['/a/v1.js'], ['/a/v1.css']],
            2: [['/a/v2.js'], ['/a/v2.css']]
          }
        ]),
        [, home_html] = await render('index'),
        [, doc_html] = await render('doc/guide/dev')

      expect(home_html).toContain('<main class="SiteMain PageW" data-v="1">')
      expect(home_html).toContain('<link rel="stylesheet" href="/a/app.css">')
      expect(home_html).toContain('<link rel="stylesheet" href="/a/v1.css">')
      expect(home_html).toContain(
        '<link rel="preload" as="script" href="/a/v1.js">'
      )
      expect(home_html).not.toContain('/a/v2.css')
      expect(home_html).not.toContain('/a/v2.js')
      expect(home_html.indexOf('/a/app.css')).toBeLessThan(
        home_html.indexOf('/a/v1.css')
      )

      expect(doc_html).toContain('<main class="SiteMain PageW" data-v="2">')
      expect(doc_html).toContain('<link rel="stylesheet" href="/a/v2.css">')
      expect(doc_html).toContain(
        '<link rel="preload" as="script" href="/a/v2.js">'
      )
      expect(doc_html).not.toContain('/a/v1.css')
      expect(doc_html).not.toContain('/a/v1.js')
    })

    test('SIDE_SEARCH supplies local article titles and directory paths', async () => {
      const [[side]] = await siteRenderer(conf, route, new Map()),
        list = await side('zh', SIDE_SEARCH)
      expect(Array.isArray(list)).toBe(true)
      expect(list.length).toBeGreaterThan(0)
      const [out, title] = list[0]
      expect(out).toBeTruthy()
      expect(title).toBeTruthy()
      const entry = list.find(([out]) => out === 'doc/guide/dev'),
        [, , path] = entry
      expect(path).toBeTruthy()
      expect(list.some(([out]) => out === 'blog')).toBe(false)
    })
  })
})

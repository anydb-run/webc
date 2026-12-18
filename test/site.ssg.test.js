import { beforeAll, describe, expect, test } from 'bun:test'
import {
  mkdtempDisposableSync,
  readFileSync,
  renameSync,
  unlinkSync
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import {
  ASSET_CSS,
  ASSET_JS,
  ASSET_JSON,
  diskEmitMake,
  emitPoolMake,
  extResolve
} from '../pkg/site/src/asset.js'
import { confLoad } from '../pkg/site/src/conf.js'
import publicSync, { faviconWatch } from '../pkg/site/src/public.js'
import { faviconSync } from '../pkg/site/src/favicon.js'
import { historySync } from '../pkg/site/src/history.js'
import { icoBuild } from '../pkg/site/src/ico.js'
import { redirectMake } from '../pkg/site/src/redirect.js'
import {
  PB_EXTRA,
  PB_PAGE,
  PB_SIDE,
  siteRenderer
} from '../pkg/site/src/render.js'
import {
  BLOG_DATE,
  P_TITLE,
  P_VIEW,
  VIEW_BLOG,
  VIEW_DOC
} from '../site/proto.js'
import { routeScan } from '../pkg/site/src/route.js'
import { rssBuild, rssPathOf } from '../pkg/site/src/rss.js'
import { robotsEnsure, sitemapBuild } from '../pkg/site/src/sitemap.js'
import {
  absUrl,
  fileOf,
  hrefOf,
  outNorm,
  stubFileOf,
  stubHrefOf,
  urlJoin
} from '../pkg/site/src/url.js'
import { FAVICON_LI, fileCheck } from './helper/file.js'

describe('pkg/site SSG modules', () => {
  test('url helpers format clean and .html routes consistently', () => {
    expect(outNorm('/')).toBe('index')
    expect(outNorm('/doc/dev.html')).toBe('doc/dev')
    expect(hrefOf('zh', 'index', '.html')).toBe('/zh/')
    expect(hrefOf('zh', 'ui/index', '.html')).toBe('/zh/ui/')
    expect(hrefOf('zh', 'doc/dev', '.html')).toBe('/zh/doc/dev.html')
    expect(hrefOf('zh', 'doc/dev', '')).toBe('/zh/doc/dev')

    expect(fileOf('zh', 'index', '.html')).toBe('zh/index.html')
    expect(fileOf('zh', 'doc/dev', '.html')).toBe('zh/doc/dev.html')
    expect(fileOf('zh', 'doc/dev', '')).toBe('zh/doc/dev/index.html')

    expect(stubHrefOf('doc/dev', '.html')).toBe('/doc/dev.html')
    expect(stubFileOf('doc/dev', '.html')).toBe('doc/dev.html')
    expect(stubFileOf('ui/index', '.html')).toBe('ui/index.html')
    expect(absUrl('https://webc.site/', '/zh/')).toBe('https://webc.site/zh/')
  })

  test('asset emitter supports default ext, extensionless MIME mode, dedup pool, and custom callbacks', async () => {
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
      mime_li = [],
      [emit, stats] = emitPoolMake(diskEmitMake(tmp, mime_li), { all: '' }, 4),
      [k1, k2, k3] = await Promise.all([
        emit('{"a":1}', ASSET_JSON),
        emit('{"a":1}', ASSET_JSON),
        emit('body{}', ASSET_CSS)
      ])

    expect(k1).toBe(k2)
    expect(k1).not.toContain('.')
    expect(k3).not.toContain('.')
    fileCheck(tmp, [k1, k3])
    expect(stats()).toEqual([2, 1])
    expect(mime_li.find(([n]) => n === k1)?.[1]).toBe(ASSET_JSON)
    expect(mime_li.find(([n]) => n === k3)?.[1]).toBe(ASSET_CSS)
  })

  test('faviconSync generates RealFavicon set, caches outside public, and skips unchanged reruns', async () => {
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
    fileCheck(conf.public_dir, FAVICON_LI, ['.favicon.hash', 'favicon.hash'])
    fileCheck(tmp, ['favicon.hash'])
    expect(await read(join(conf.public_dir, 'favicon.svg'))).toBe(
      await read(conf.favicon.src)
    )
    expect(await read(conf.favicon.src)).toContain('<!-- editor -->')
    const ico = readFileSync(join(conf.public_dir, 'favicon.ico'))
    expect(ico.readUInt16LE(0)).toBe(0)
    expect(ico.readUInt16LE(2)).toBe(1)
    expect(ico.readUInt16LE(4)).toBe(3)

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
      const png = readFileSync(join(conf.public_dir, src))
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

    const custom_ico = icoBuild([{ size: 16, buf: Buffer.from([1, 2, 3]) }])
    expect(custom_ico.length).toBe(25)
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

  test('historySync preserves created dates, only bumps updated on hash change, and avoids churn', async () => {
    using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-hist-'))
    const tmp = temp.path,
      csv = join(tmp, 'history.csv'),
      t1 = '2026-01-01T00:00:00.000Z',
      t2 = '2026-02-02T00:00:00.000Z'

    const m1 = await historySync(
      csv,
      [
        {
          path: 'index',
          abs_file: '',
          content: 'hello',
          front_date: '2025-12-01T00:00:00Z'
        },
        { path: 'about', abs_file: '', content: 'about v1', front_date: '' }
      ],
      tmp,
      t1
    )
    expect(m1.get('index').created).toBe('2025-12-01T00:00:00.000Z')
    expect(m1.get('about').created).toBe(t1)
    expect(m1.get('about').updated).toBe(t1)

    const csv_after_1 = await read(csv),
      m2 = await historySync(
        csv,
        [
          { path: 'index', abs_file: '', content: 'hello', front_date: '' },
          { path: 'about', abs_file: '', content: 'about v2', front_date: '' }
        ],
        tmp,
        t2
      )
    expect(m2.get('index').updated).toBe('2025-12-01T00:00:00.000Z')
    expect(m2.get('about').created).toBe(t1)
    expect(m2.get('about').updated).toBe(t2)
    expect(await read(csv)).not.toBe(csv_after_1)
  })

  test('rssBuild, sitemapBuild, robotsEnsure, and redirectHtml produce compliant SEO/feed markup', async () => {
    using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-seo-'))
    const tmp = temp.path,
      conf = {
        url: 'https://webc.site',
        name: 'WebC',
        from: 'zh',
        ext: '.html'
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
          href: '/zh/a.html',
          html: '<p>old</p>',
          created: '2026-01-01T00:00:00Z'
        },
        {
          out: 'b',
          title: 'New',
          href: '/zh/b.html',
          html: '<p>new</p>',
          created: '2026-02-01T00:00:00Z'
        }
      ]
    })
    expect(rss).toContain('New')
    expect(rss.indexOf('New')).toBeLessThan(rss.indexOf('Old'))
    expect(rss).toContain('application/rss+xml')

    const sm = sitemapBuild({ conf, lang_li, page_li, history_map })
    expect(sm).toContain('<lastmod>2026-01-02</lastmod>')
    expect(sm).toContain('hreflang="en"')
    expect(sm).toContain('hreflang="x-default"')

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
    expect(url).toBe('/en/doc/dev.html?x#a')
    run(location, { getItem: () => '' }, { languages: ['fr', 'zh-CN'] })
    expect(url).toBe('/zh/doc/dev.html?x#a')
    expect(Buffer.byteLength(stub)).toBeLessThan(1536)
    expect(stub).toContain(
      '<link rel="canonical" href="https://webc.site/zh/doc/dev.html">'
    )
    expect(stub).toContain('const S="L"')
    expect(stub).toContain('localStorage.getItem(S)')
    expect(stub).toContain('<noscript>')
  })

  describe('siteRenderer', () => {
    let conf, route
    beforeAll(async () => {
      conf = await confLoad({
        cwd: join(import.meta.dirname, '..'),
        site_dir: 'site',
        ext: '.html'
      })
      route = routeScan(conf)
    })

    // Share the configuration and routes, but isolate per-language renderer caches.
    const pageRenderer = async (history_map = new Map()) => {
      const { lang_li, comp_li, page_li } = route,
        [, pageBuild, pageHtml] = await siteRenderer(conf)

      return async (target, lang = 'zh') => {
        const r_idx = page_li.findIndex((p) => p.out === target),
          page = page_li[r_idx]
        expect(page, target).toBeDefined()
        const built = await pageBuild(
            page,
            lang,
            comp_li,
            page_li,
            history_map,
            []
          ),
          html = await pageHtml(
            built[PB_PAGE],
            built[PB_SIDE],
            built[PB_EXTRA],
            lang,
            lang_li.indexOf(lang),
            r_idx,
            page.out,
            lang_li,
            comp_li,
            page_li,
            [[], []]
          )
        return [built[PB_PAGE], html]
      }
    }

    test('the component index localizes its document title without a visible page heading', async () => {
      const render = await pageRenderer()
      for (const [lang, label] of [
        ['zh', '全部组件'],
        ['en', 'All Components']
      ]) {
        const [page, html] = await render('ui/index', lang)
        expect(page[P_TITLE]).toBe(label + ' · WebC')
        expect(html).toContain('<title>' + page[P_TITLE] + '</title>')
        expect(html).toContain('aria-label="' + label + '"')
        expect(html).not.toMatch(/<h1\b/)
      }
    })

    test('the component index links every module once and shares its headings with the menu', async () => {
      const render = await pageRenderer(),
        [, html] = await render('ui/index'),
        cardNames = (src) =>
          [...src.matchAll(/class="Name">([^<]+)/g)].map(([, name]) => name),
        menu_li = [...html.matchAll(/href="#(cat_\w+)"><span>([^<]+)/g)],
        section_li = [
          ...html.matchAll(
            /class="Section" id="(cat_\w+)"><h2 class="O"><span class="Text">([^<]+)/g
          )
        ],
        label = ([, id, text]) => [id, text],
        groupNames = (id) =>
          cardNames(html.split('id="' + id + '"')[1].split('</section>')[0]),
        form = menu_li.findIndex(([, id]) => id === 'cat_form')
      expect(cardNames(html).sort()).toEqual(
        route.comp_li.map(({ name }) => name).sort()
      )
      expect(menu_li.map(label)).toEqual(section_li.map(label))
      expect(menu_li.map(label)).toContainEqual(['cat_js', '纯脚本'])
      expect(menu_li.slice(form, form + 3).map(label)).toEqual([
        ['cat_form', '表单输入'],
        ['cat_select', '选择与筛选'],
        ['cat_edit', '编辑与管理']
      ])
      expect(groupNames('cat_form')).toEqual([
        'Input',
        'InputPassword',
        'InputPhone',
        'InputCode',
        'InputDate',
        'Switch'
      ])
      expect(groupNames('cat_select')).toEqual([
        'Select',
        'SelectSearch',
        'SelectCountry',
        'TagFilter'
      ])
      expect(groupNames('cat_edit')).toEqual([
        'InlineEdit',
        'EditRow',
        'ManageList'
      ])
      expect(groupNames('cat_nav')).toContain('Search')
      expect(html).toContain('popovertarget="Categories"')
      expect(html).toContain('href="/zh/ui/InputPassword.html"')
    })

    test('builds blog year groups and date-ordered BlogCard sidebar blocks via @webc.site/pugc', async () => {
      const render = await pageRenderer(),
        [page, html] = await render('blog/2026/release')

      expect(html).toContain(
        '<link rel="stylesheet" href="https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css">'
      )
      expect(html).toContain('class="DocGrid WideSide BlogPost"')
      expect(html).toContain('class="BtnC Back Mob" href="/zh/blog/"')
      expect(html).toContain('class="NavMenu FoldMob" id="NavMenu"')
      expect(html).not.toContain('BlogBack')
      expect(html).toContain('class="Timeline DocRail" id="BlogSide"')
      expect(html).toContain('class="TlYear"')
      expect(html).toContain('<span class="TlYearTxt">2026</span>')
      expect(html).toContain(
        'class="TlCard A" href="/zh/blog/2026/release.html"'
      )
      expect(page[P_VIEW]).toBe(VIEW_BLOG)
      expect(page[BLOG_DATE]).toBe('2026-12-06')
      expect(html).toContain(
        '<time class="BlogDate" datetime="2026-12-06">2026-12-06</time>'
      )
      expect(html).not.toContain('发布于')
      expect(html).not.toContain('更新于')
      expect(html).not.toContain('BlogDot')
      expect(html).not.toContain('BlogCardDesc')
      expect(html).toContain(
        '<time class="TlDate" datetime="2026-12-06">12-06</time>'
      )
      expect(html).toContain(
        '<time class="TlDate" datetime="2026-12-02">12-02</time>'
      )
      expect(html.indexOf('2026-12-06')).toBeLessThan(
        html.indexOf('2026-12-02')
      )
      expect(html).toContain('<script id="W" type="application/json">')
      expect(html).not.toContain('<!--')
    })

    test('renders the blog index with the tag dropdown, newest article for wide screens, and no back button', async () => {
      const render = await pageRenderer(),
        [page, html] = await render('blog/index')

      expect(page[P_VIEW]).toBe(VIEW_BLOG)
      expect(html).toContain('class="DocGrid WideSide BlogIdx"')
      expect(html).toContain('class="Timeline DocRail First" id="BlogSide"')
      expect(html).toContain('class="TagFilter"')
      expect(html).toContain('class="TlCard"')
      expect(html).toContain('class="DocMain"')
      expect(html).toContain('<h1>WebC SSG 与零正则 Markdown 引擎发布</h1>')
      expect(html).toContain(
        '<time class="BlogDate" datetime="2026-12-06">2026-12-06</time>'
      )
      expect(html).not.toContain('BlogBack')
    })

    test('omits dates on doc and standalone pages even when history has timestamps', async () => {
      const history_map = new Map([
          [
            'doc/dev',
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

      for (const target of ['doc/dev', 'about']) {
        const [page, html] = await render(target)

        expect(page[P_VIEW]).toBe(VIEW_DOC)
        expect(page.length).toBe(8)
        expect(html).not.toContain('<time')
        expect(html).not.toContain('BlogDate')
        expect(html).not.toContain('BlogMeta')
        expect(html).not.toContain('2026-12-08')
        expect(html).not.toContain('2026-12-07')
      }
    })

    test('maps internal relative links to localized routes and repo links to configured remote base with _blank', async () => {
      const render = await pageRenderer(),
        [, html] = await render('doc/dev')

      expect(html).toContain('<a href="/zh/doc/styl.html">')
      expect(html).not.toContain('href="/zh/doc/styl.html" target="_blank"')
      expect(html).toContain('<a href="/zh/ui/Lg.html">Lg</a>')
      expect(html).toContain('<a href="/zh/ui/">ui/</a>')
      expect(html).toContain(
        '<a href="https://atomgit.com/anydb/webc/blob/main/skill/js.md" target="_blank" rel="noopener noreferrer">'
      )
      expect(html).toContain(
        '<a href="https://atomgit.com/anydb/webc/tree/main/pkg/" target="_blank" rel="noopener noreferrer">pkg/</a>'
      )
    })
  })
})

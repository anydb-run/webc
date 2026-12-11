import { describe, expect, test } from 'bun:test'
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  unlinkSync
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { confLoad } from '../pkg/site/src/conf.js'
import { faviconSync } from '../pkg/site/src/favicon.js'
import { historySync } from '../pkg/site/src/history.js'
import { icoBuild } from '../pkg/site/src/ico.js'
import { redirectHtml } from '../pkg/site/src/redirect.js'
import { siteRenderer } from '../pkg/site/src/render.js'
import { routeScan } from '../pkg/site/src/route.js'
import { rssBuild, rssPathOf } from '../pkg/site/src/rss.js'
import { robotsEnsure, sitemapBuild } from '../pkg/site/src/sitemap.js'
import {
  absUrl,
  fileOf,
  hrefOf,
  outNorm,
  stubFileOf,
  stubHrefOf
} from '../pkg/site/src/url.js'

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

  test('faviconSync generates RealFavicon set, caches via .favicon.hash, and skips unchanged reruns', async () => {
    const tmp = mkdtempSync(join(tmpdir(), 'webc-fav-'))
    try {
      const conf = {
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
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#0071e3"/></svg>'
      )

      const first = await faviconSync(conf)
      expect(first.generated).toBe(true)
      for (const f of [
        '.favicon.hash',
        'favicon.svg',
        'favicon.ico',
        'favicon-96x96.png',
        'apple-touch-icon.png',
        'web-app-manifest-192x192.png',
        'web-app-manifest-512x512.png',
        'site.webmanifest'
      ]) {
        expect(existsSync(join(conf.public_dir, f))).toBe(true)
      }
      const ico = readFileSync(join(conf.public_dir, 'favicon.ico'))
      expect(ico.readUInt16LE(0)).toBe(0)
      expect(ico.readUInt16LE(2)).toBe(1)
      expect(ico.readUInt16LE(4)).toBe(3)

      const second = await faviconSync(conf)
      expect(second.generated).toBe(false)

      unlinkSync(join(conf.public_dir, 'apple-touch-icon.png'))
      const third = await faviconSync(conf)
      expect(third.generated).toBe(true)

      write(
        conf.favicon.src,
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#10b981"/></svg>'
      )
      const fourth = await faviconSync(conf)
      expect(fourth.generated).toBe(true)

      const custom_ico = icoBuild([{ size: 16, buf: Buffer.from([1, 2, 3]) }])
      expect(custom_ico.length).toBe(25)
    } finally {
      rmSync(tmp, { recursive: true, force: true })
    }
  })

  test('historySync preserves created dates, only bumps updated on hash change, and avoids churn', async () => {
    const tmp = mkdtempSync(join(tmpdir(), 'webc-hist-'))
    try {
      const csv = join(tmp, 'history.csv'),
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
    } finally {
      rmSync(tmp, { recursive: true, force: true })
    }
  })

  test('rssBuild, sitemapBuild, robotsEnsure, and redirectHtml produce compliant SEO/feed markup', () => {
    const tmp = mkdtempSync(join(tmpdir(), 'webc-seo-'))
    try {
      const conf = {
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
      expect(rss.indexOf('New')).toBeLessThan(rss.indexOf('Old'))
      expect(rss).toContain('application/rss+xml')

      const sm = sitemapBuild({ conf, lang_li, page_li, history_map })
      expect(sm).toContain('<lastmod>2026-01-02</lastmod>')
      expect(sm).toContain('hreflang="en"')
      expect(sm).toContain('hreflang="x-default"')

      expect(robotsEnsure(tmp, conf.url)).toBe(true)
      expect(robotsEnsure(tmp, conf.url)).toBe(false)

      const stub = redirectHtml({ conf, lang_li, out: 'doc/dev', title: 'Dev' })
      expect(Buffer.byteLength(stub)).toBeLessThan(1536)
      expect(stub).toContain(
        '<link rel="canonical" href="https://webc.site/zh/doc/dev.html">'
      )
      expect(stub).toContain('const S="L"')
      expect(stub).toContain('localStorage.getItem(S)')
      expect(stub).toContain('<noscript>')
    } finally {
      rmSync(tmp, { recursive: true, force: true })
    }
  })

  test('siteRenderer builds blog year groups and date-ordered BlogCard sidebar blocks', async () => {
    const conf = await confLoad({
        cwd: join(import.meta.dirname, '..'),
        site_dir: 'site',
        ext: '.html'
      }),
      { lang_li, comp_li, page_li } = routeScan(conf),
      renderer = await siteRenderer(conf),
      page = page_li.find((p) => p.out === 'blog/2026/release')

    expect(page).toBeDefined()
    const rendered = await renderer.renderPage({
        page,
        lang: 'zh',
        lang_li,
        comp_li,
        page_li,
        history_map: new Map(),
        assets: { css_li: [], js_li: [] },
        ls_li: []
      }),
      { html } = rendered

    expect(html).toContain(
      '<link rel="stylesheet" href="https://cdn.jsdmirror.com/npm/18s@0.2.24/_.css">'
    )
    expect(html).toContain('class="DocGrid WideSide BlogPost"')
    expect(html).toContain('class="BtnC Back BlogBack" href="/zh/blog/"')
    expect(html).toContain('class="Timeline" id="BlogSide"')
    expect(html).toContain('class="TlYear"')
    expect(html).toContain('<span class="TlYearTxt">2026</span>')
    expect(html).toContain('class="TlCard A" href="/zh/blog/2026/release.html"')
    expect(html).toContain(
      '<time class="DocDate" datetime="2026-12-06">2026-12-06</time>'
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
    expect(html.indexOf('2026-12-06')).toBeLessThan(html.indexOf('2026-12-02'))
  })

  test('siteRenderer renders the blog index with the tag dropdown, newest article for wide screens, and no back button', async () => {
    const conf = await confLoad({
        cwd: join(import.meta.dirname, '..'),
        site_dir: 'site',
        ext: '.html'
      }),
      { lang_li, comp_li, page_li } = routeScan(conf),
      renderer = await siteRenderer(conf),
      page = page_li.find((p) => p.out === 'blog/index')

    expect(page).toBeDefined()
    const { html } = await renderer.renderPage({
      page,
      lang: 'zh',
      lang_li,
      comp_li,
      page_li,
      history_map: new Map(),
      assets: { css_li: [], js_li: [] },
      ls_li: []
    })

    expect(html).toContain('class="DocGrid WideSide NoToc BlogIdx"')
    expect(html).toContain('class="TagFilter"')
    expect(html).toContain('class="TlCard"')
    expect(html).toContain('class="DocMain"')
    expect(html).toContain('<h1>WebC SSG 与零正则 Markdown 引擎发布</h1>')
    expect(html).not.toContain('BlogBack')
  })

  test('siteRenderer maps internal relative links to localized routes and repo links to configured remote base with _blank', async () => {
    const conf = await confLoad({
        cwd: join(import.meta.dirname, '..'),
        site_dir: 'site',
        ext: '.html'
      }),
      { lang_li, comp_li, page_li } = routeScan(conf),
      renderer = await siteRenderer(conf),
      dev_page = page_li.find((p) => p.out === 'doc/dev')

    expect(dev_page).toBeDefined()
    const { html } = await renderer.renderPage({
      page: dev_page,
      lang: 'zh',
      lang_li,
      comp_li,
      page_li,
      history_map: new Map(),
      assets: { css_li: [], js_li: [] },
      ls_li: []
    })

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

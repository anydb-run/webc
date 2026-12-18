import { describe, expect, spyOn, test } from 'bun:test'
import { existsSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { RT_NET_ERR, RT_OK } from '../ui/router/_.js'
import { compScan, langScan } from '../pkg/compile/src/scan.js'
import devCmd from '../pkg/cli/src/cmd/dev.js'
import siteCmd from '../pkg/cli/src/cmd/site.js'
import { docRead, lsBuild } from '../pkg/site/src/catalog.js'
import { SITE_RELOAD_PATH } from '../pkg/site/src/const.js'
import { mdBrief } from '../ui/markdown/_.js'
import { FAVICON_LI, fileCheck, siteFixture } from './helper/file.js'

const siteRoot = siteFixture(),
  checkPublic = async (get) => {
    const ico = await get('/favicon.ico')
    expect(ico.headers.get('content-type')).toContain('image/x-icon')
    expect(new Uint8Array(await ico.arrayBuffer()).slice(0, 4)).toEqual(
      new Uint8Array([0, 0, 1, 0])
    )
    await get('/robots.txt')
    await get('/site.webmanifest')
  },
  ROOT_DIR = resolve(import.meta.dirname, '..'),
  pageBuild = () =>
    siteCmd(siteRoot()).setExt('.html').setSuffix('').setWriteHistory(false),
  responseExpect = async (base, path, status = 200) => {
    const res = await fetch(base + path)
    expect(res.status, path).toBe(status)
    return res
  },
  expectDoc = async (res) => {
    const page = await res.json()
    expect(Array.isArray(page)).toBe(true)
    expect(page[0]).toBe(2)
  }

describe('site', () => {
  test('production side data survives an aborted navigation and retries failed reads', async () => {
    const dir = join(siteRoot(), 'site/data'),
      driver = join(dir, 'fixture.js'),
      source = await read(join(dir, 'prod.js')),
      common = await import(join(dir, 'common.js')),
      started = Promise.withResolvers()
    write(driver, source.replace('@webc.site/meta', './fixtureMeta.js'))
    write(
      join(dir, 'fixtureMeta.js'),
      [
        "export const LANG_LI = ['zh'], ROUTE_LI = [], FROM_IDX = 0, LH_PACK = 1,",
        "PFX_LI = [''], PFX_DATA = 0,",
        `LANG_HASH_LI = [['', 'data:text/javascript,export%20default%20[[null,"docs","blog"],[]]']]`
      ].join('\n')
    )
    const {
        default: [, sideLoad]
      } = await import(driver),
      ac = new AbortController()
    using fetchSide = spyOn(common, 'jsonFetch')
      .mockImplementationOnce((_, signal) => {
        started.resolve()
        return new Promise((_, reject) => {
          signal.addEventListener('abort', () => reject(signal.reason))
        })
      })
      .mockResolvedValueOnce([RT_OK, ['docs']])
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValueOnce([RT_NET_ERR, 503])
      .mockResolvedValueOnce([RT_OK, ['blog']])
    const first = sideLoad('zh', 1, ac.signal)
    await started.promise
    const second = sideLoad('zh', 1)
    ac.abort()
    await expect(first).rejects.toThrow()
    expect(await second).toEqual(['docs'])
    expect(await sideLoad('zh', 1)).toEqual(['docs'])
    await expect(sideLoad('zh', 2)).rejects.toThrow('offline')
    await expect(sideLoad('zh', 2)).rejects.toThrow('503')
    expect(await sideLoad('zh', 2)).toEqual(['blog'])
    expect(fetchSide).toHaveBeenCalledTimes(5)
  })

  test('compScan, lsBuild, and docRead discover UI components and fallback cleanly', async () => {
    const ui_root = join(ROOT_DIR, 'ui'),
      comp_li = compScan(ui_root),
      entry_li = [...new Bun.Glob('*/_.{js,styl}').scanSync({ cwd: ui_root })]
        .filter((file) => !file.startsWith('_'))
        .map((file) => file.split('/')[0])
    expect(comp_li.map(({ name }) => name)).toEqual(
      [...new Set(entry_li)].sort()
    )
    expect(
      comp_li.filter(({ kind }) => kind === 'style').map(({ name }) => name)
    ).toEqual(['Badge', 'Bg', 'Btn', 'DocGrid', 'DocRail', 'Lg', 'Load'])
    for (const { name, kind, has_demo, has_styl } of comp_li) {
      const visual = /^[A-Z]/.test(name) && !name.endsWith('.hix')
      expect(has_styl, name).toBe(visual)
      if (visual) expect(has_demo, name).toBe(true)
      else expect(kind, name).toBe('js')
    }

    const zh_ls = await lsBuild(ui_root, 'zh', 'zh', comp_li),
      missing_ls = await lsBuild(ui_root, 'xx', 'zh', comp_li)
    expect(zh_ls.length).toBe(comp_li.length)
    expect(zh_ls.find(([name]) => name === 'math')[2]).toBe(1)
    expect(zh_ls.find(([n]) => n === '$i18n')?.[1]).toContain('词典')
    expect(zh_ls.find(([n]) => n === 'I18n')?.[1]).toContain('多语言')
    expect(missing_ls).toEqual(zh_ls)

    const en_doc = await docRead(join(ui_root, 'Box'), 'en', 'zh'),
      missing_doc = await docRead(join(ui_root, 'Box'), 'xx', 'zh'),
      lang_li = langScan(ui_root, [join(ROOT_DIR, 'site')], 'zh', comp_li)
    expect(lang_li).toContain('zh')
    expect(lang_li).toContain('en')
    expect(mdBrief(en_doc)[0].length).toBeGreaterThan(0)
    expect(mdBrief(missing_doc)[0]).toBe(
      mdBrief(await docRead(join(ui_root, 'Box'), 'zh', 'zh'))[0]
    )
  })

  test('page build serves localized HTML, component packages and extensionless assets', async () => {
    const expected_cnt = compScan(join(ROOT_DIR, 'ui')).length,
      res = await pageBuild().setPreview(true).setPort(0).build()

    try {
      expect(res.comp_li.length).toBe(expected_cnt)
      expect(res.any_math).toBe(true)
      expect(res.dedup_cnt).toBeGreaterThan(0)
      expect(res.lang_hash_li.length).toBe(res.lang_li.length)

      const html_404 = await read(join(res.out_dir, '404.html'))
      expect(html_404).toContain('name="robots" content="noindex"')
      expect(html_404).toContain('id="Nav"')
      expect(html_404).toContain('id="Http404Host"')
      expect(html_404).not.toContain('rel="canonical"')
      expect(html_404).not.toContain('hreflang=')
      expect(await read(join(res.out_dir, 'sitemap.xml'))).not.toContain('/404')
      fileCheck(
        res.out_dir,
        [
          'robots.txt',
          ...FAVICON_LI,
          ...res.lang_li.map((lang) => lang + '/index.html'),
          'en/ui/index.html',
          'zh/ui/index.html',
          'zh/ui/Copy.html',
          'zh/blog/2026/release.html',
          'zh/rss.xml',
          'zh/blog/rss.xml',
          'en/blog/rss.xml',
          'c/Copy.js'
        ],
        ['.favicon.hash']
      )
      const catalog = await read(join(res.out_dir, 'zh/ui/index.html')),
        tab_group = catalog.split('id="cat_tab"')[1].split('</section>')[0]
      expect(catalog).toContain('href="#cat_tab"')
      expect(tab_group).toContain('标签切换')
      expect(
        [...tab_group.matchAll(/class="Name">([^<]+)/g)].map(([, name]) => name)
      ).toEqual(['TabBase', 'Tab', 'TabLine', 'CmdTab'])
      const manifest = JSON.parse(
        await read(join(res.out_dir, 'c/dl/manifest.json'))
      )
      expect(manifest.comp.Copy.i18n.from).toBe('zh')

      // Flat extensionless CDN directory: no nested subdirs, no dots in hashed keys
      const cdn_files = readdirSync(res.cdn_out_dir)
      expect(cdn_files).toHaveLength(res.emit_cnt)
      expect(cdn_files.every((f) => !f.includes('.'))).toBe(true)

      // Browser bundle must emit separate <link rel="stylesheet"> and <script type="module"> even without extensions
      const zh_idx = res.lang_li.indexOf('zh'),
        [zh_i18n_key, zh_pack_key] = res.lang_hash_li[zh_idx],
        zh_home_html = await read(join(res.out_dir, 'zh', 'index.html')),
        app_js_match = zh_home_html.match(
          /<script type="module" src="\/a\/([^"]+)"><\/script>/
        ),
        app_css_match = zh_home_html.match(
          /<link rel="stylesheet" href="\/a\/([^"]+)">/
        )
      expect(app_js_match).toBeTruthy()
      expect(app_css_match).toBeTruthy()
      expect(app_js_match[1]).not.toBe(app_css_match[1])
      const app_js_src = await read(join(res.cdn_out_dir, app_js_match[1]))
      expect(app_js_src).toContain('serviceWorker')
      expect(app_js_src).toContain('/S.js')
      expect(app_js_src).not.toContain('$i18n(')
      expect(app_js_src).not.toContain('pug-lexer')
      expect(app_js_src).not.toContain('pug-parser')
      expect(app_js_src).not.toContain('webc:i18n')
      expect(app_js_src).not.toContain('webc.app')

      // Redirect stub script must be minimal (<1.5KB)
      const root_stub = await read(join(res.out_dir, 'index.html')),
        script_body = root_stub.split('<script>')[1].split('</script>')[0]
      expect(script_body).toContain('localStorage.getItem')
      expect(Buffer.byteLength(script_body)).toBeLessThan(1536)
      expect(Buffer.byteLength(root_stub)).toBeLessThan(10240)
      expect(root_stub).toContain('hreflang="x-default"')

      // Math CSS link emitted ONLY on math page (/zh/about.html), NOT on /zh/doc/dev.html
      const about_html = await read(join(res.out_dir, 'zh', 'about.html')),
        dev_html = await read(join(res.out_dir, 'zh', 'doc', 'dev.html'))
      expect(res.font_math_key).toBe(
        'https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css'
      )
      expect(about_html).toContain(
        '<link rel="stylesheet" href="https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css" data-webc-math="1">'
      )
      expect(about_html).toContain('<math')
      expect(dev_html).not.toContain('18s@0.2.26/m.css')
      expect(dev_html).not.toContain('<math')

      // HTTP preview checks including extensionless MIME headers for JS / JSON
      const get = responseExpect.bind(
          null,
          'http://127.0.0.1:' + res.server.port
        ),
        r_home = await get('/zh/')
      await get('/zh/doc/dev.html')
      const r_ui_ls = await get('/zh/ui/'),
        r_copy = await get('/zh/ui/Copy.html'),
        r_rss = await get('/zh/blog/rss.xml'),
        r_sitemap = await get('/sitemap.xml')
      await checkPublic(get)
      const worker = await get('/S.js'),
        code = await worker.text()
      expect(worker.headers.get('content-type')).toContain('javascript')
      expect(code).toContain('respondWith')
      expect(code.length).toBeLessThan(
        (await read(join(ROOT_DIR, 'public/S.js'))).length
      )
      const r_i18n = await get('/a/' + zh_i18n_key),
        r_pack = await get('/a/' + zh_pack_key),
        r_404 = await get('/zh/no-such-page.html', 404),
        home_html = await r_home.text(),
        ar_html = await read(join(res.out_dir, 'ar', 'index.html'))
      expect(home_html).not.toMatch(/favicon|apple-touch-icon|rel="icon"/)
      expect(home_html).toContain('href="/site.webmanifest"')
      expect(home_html).toContain('<html lang="zh" dir="ltr"')
      expect(ar_html).toContain('<html lang="ar" dir="rtl"')
      expect(home_html).toContain('<section class="HomePage Center PageStack">')
      expect(home_html).toContain('<nav class="NavMenu"')
      expect(home_html).toContain(
        '<link rel="modulepreload" href="/a/' + zh_pack_key + '">'
      )
      expect(home_html).not.toMatch(/<article class="Md Prose"><h1>WebC<\/h1>/)
      expect(await r_ui_ls.text()).toContain('Copy')
      expect(await r_copy.text()).toContain('class="BtnC Back"')
      expect(await r_rss.text()).toContain('<rss version="2.0"')
      expect(await r_sitemap.text()).toContain('xhtml:link')
      expect(r_i18n.headers.get('content-type')).toContain('javascript')
      expect(r_pack.headers.get('content-type')).toContain('javascript')

      // Load zh pack ESM array and fetch one page JSON + SIDE_UI_LS JSON via content hash
      const pack_txt = await r_pack.text(),
        [side_hash_li, page_hash_li] = JSON.parse(
          pack_txt.replace(/^export default /, '')
        ),
        r_ls = await get('/a/' + side_hash_li[3]),
        dev_r_idx = res.route_li.indexOf('doc/dev'),
        r_dev_json = await get('/a/' + page_hash_li[dev_r_idx])

      expect(r_ls.headers.get('content-type')).toContain('application/json')
      expect((await r_ls.json()).length).toBe(expected_cnt)
      expect(r_dev_json.headers.get('content-type')).toContain(
        'application/json'
      )
      await expectDoc(r_dev_json)

      expect(await r_404.text()).toContain('id="Http404Host"')
    } finally {
      res.server.stop(true)
    }
  }, 60000)

  test('siteBuild invokes custom emit callback with CDN prefix and zero local CDN disk writes', async () => {
    const uploaded = new Map(),
      res = await pageBuild()
        .setOut('dist/emit')
        .setPublish(null)
        .setCdnPrefix('https://cdn.webc.test/')
        .setEmit(async (buf, kind, ext, hash_key) => {
          const key = 'u_' + hash_key + ext
          uploaded.set(key, [kind, buf.length])
          return 'https://cdn.webc.test/' + key
        })
        .build(),
      home_html = await read(join(res.out_dir, 'zh', 'index.html'))

    expect(uploaded.size).toBe(res.emit_cnt)
    expect(home_html).toContain('https://cdn.webc.test/u_')
    expect(existsSync(join(res.out_dir, 'a'))).toBe(false)
  }, 60000)

  test('development server renders pages and serves live data and dictionaries', async () => {
    const expected_cnt = compScan(join(ROOT_DIR, 'ui')).length,
      srv = await devCmd({
        cwd: siteRoot(),
        port: 0,
        host: '127.0.0.1'
      })
    try {
      const get = responseExpect.bind(null, srv.web.urls[0].replace(/\/$/, '')),
        r_stub = await get('/'),
        r_zh = await get('/zh/')
      await get('/zh/doc/dev')
      await get('/zh/doc/dev.html')
      const index = await (await get('/zh/ui/')).text(),
        feedback = index.split('id="cat_feedback"')[1].split('</section>')[0]
      expect(index.match(/href="\/zh\/ui\/Confirm"/g)).toHaveLength(1)
      expect(feedback).toContain('href="/zh/ui/Confirm"')
      const r_copy = await get('/zh/ui/Copy'),
        r_about = await get('/zh/about'),
        r_side_ls = await get('/_d/zh/_3'),
        r_page_dev = await get('/_d/zh/doc/dev')
      await checkPublic(get)
      await get('/_d/zh/no-such-page', 404)
      await get('/sitemap.xml')
      await get('/zh/blog/rss.xml')
      const r_nt = await get('/_i18n/site/zh.js'),
        r_demo_dev = await get('/_i18n/ui/Input/demo/zh.js'),
        r_toast_dev = await get('/_i18n/ui/Toast/zh.js'),
        r_dev_404_en = await get('/en/no-such-page', 404),
        r_dev_404_root = await get('/no-such-page', 404)

      // Limit each full-site preview to one persistent connection per tab.
      const entry = await (await get('/static/js/app.js')).text()
      expect(entry).toContain(SITE_RELOAD_PATH)
      expect(entry).not.toContain('/S.js')
      expect(entry).not.toContain('/_i18n_watch')
      expect(await r_stub.text()).toContain('location.replace')
      expect(await r_zh.text()).toContain(
        '<script id="W" type="application/json">'
      )
      expect(await r_copy.text()).toContain('data-comp="Copy"')
      expect(await (await get('/zh/ui/$i18n')).text()).toContain(
        'data-comp="$i18n"'
      )
      expect(await r_about.text()).toContain(
        'https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css'
      )
      expect((await r_side_ls.json()).length).toBe(expected_cnt)
      await expectDoc(r_page_dev)
      expect(await r_nt.text()).toContain('WebC')
      expect(await r_demo_dev.text()).toContain('邮箱')
      const toast_txt = await r_toast_dev.text()
      expect(toast_txt).toContain('关闭')
      expect(toast_txt).not.toContain('操作成功')
      expect(await r_dev_404_en.text()).toContain('id="Http404Host"')
      expect(await r_dev_404_root.text()).toContain('id="Http404Host"')
    } finally {
      await srv.web.server.close()
    }
  }, 30000)
})

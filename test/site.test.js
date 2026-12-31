import { gunzipSync } from 'node:zlib'
import { describe, expect, test } from 'bun:test'
import {
  existsSync,
  readFileSync,
  readdirSync,
  rmSync,
  unlinkSync
} from 'node:fs'
import { join, resolve } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import viewBind from '../pkg/site/src/runtime/view.js'
import sideReader from '../pkg/site/src/data/side.js'
import { compScan, langScan } from '../pkg/compile/src/scan.js'
import dlCmd from '../pkg/cli/src/cmd/dl.js'
import devCmd from '../pkg/cli/src/cmd/dev.js'
import siteCmd from '../pkg/cli/src/cmd/site.js'
import { lsBuild } from '../pkg/site/src/catalog.js'
import { SITE_RELOAD_PATH } from '../pkg/site/src/const.js'
import { routeScan } from '../pkg/site/src/route.js'
import { confLoad } from '../pkg/site/src/conf.js'
import { siteFixture } from './helper/file.js'
import { moduleRead } from './helper/pack.js'
import { VIEW_DOC, P_VIEW, SIDE_UI_LS } from '../pkg/site/src/proto.js'
import { frontParse } from '../ui/markdown/front.js'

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
  checkIndex = async (get) => {
    const root = await (await get('/llms.txt')).text(),
      index = await (await get('/en/llms.txt')).text(),
      md = await get('/en/ui/Copy.md'),
      doc = await (await get('/zh/doc/guide/dev.md')).text(),
      map = await (await get('/sitemap.xml')).text(),
      gzip = await get('/zh/sitemap.xml.gz'),
      xml = gunzipSync(await gzip.arrayBuffer()).toString()
    expect(root).toContain('https://webc.site/en/llms.txt')
    expect(root.indexOf('/en/llms.txt')).toBeLessThan(
      root.indexOf('/zh/llms.txt')
    )
    expect(index).toContain('[Copy](https://webc.site/en/ui/Copy.md)')
    expect(index).not.toContain('/en/blog.md')
    expect(md.headers.get('content-type')).toContain('text/markdown')
    expect(await md.text()).toContain('Copy(')
    expect(doc).toContain('https://webc.site/zh/doc/guide/styl.md')
    expect(doc).toContain('https://webc.site/zh/ui/Lg.md')
    expect(map).toContain('<sitemapindex')
    expect(map).toContain('https://webc.site/zh/sitemap.xml.gz')
    expect(gzip.headers.get('content-type')).toBe('application/gzip')
    expect(xml).toContain('<loc>https://webc.site/zh/ui/Copy</loc>')
    expect(xml).toContain('hreflang="en" href="https://webc.site/en/ui/Copy"')
    expect(xml).not.toContain('<loc>https://webc.site/en/')
    expect(xml).not.toContain('/404')
    await get('/zh/ui.md', 404)
  },
  ROOT_DIR = resolve(import.meta.dirname, '..'),
  pageBuild = () => siteCmd(siteRoot()).setSuffix('').setWriteHistory(false),
  responseExpect = async (base, path, status = 200) => {
    const res = await fetch(base + path)
    expect(res.status, path).toBe(status)
    return res
  },
  draftFixtureMake = (root) => {
    const dir = join(root, 'ui/DraftFixture')
    write(join(dir, '_.js'), 'export default () => {}\n')
    write(join(dir, 'i18n/zh/_.nt'), 'hidden: 草稿词条')
    write(
      join(dir, 'i18n/zh/README.md'),
      '---\npublish: false\n---\n\n# 草稿演示组件\n\n仅在开发模式展示。\n'
    )
    return () => rmSync(dir, { recursive: true, force: true })
  },
  expectDoc = async (res) => {
    const page = await res.json()
    expect(page[P_VIEW]).toBe(VIEW_DOC)
  }

describe('site', () => {
  test('hydration and navigation share a view import and retry failures', async () => {
    const first = Promise.withResolvers(),
      page = [VIEW_DOC],
      mod = [() => {}, () => []],
      request_li = [],
      [initial, load] = viewBind(
        {},
        (id) => {
          request_li.push(id)
          return request_li.length === 1 ? first.promise : Promise.resolve(mod)
        },
        () => {}
      )
    const hydration = initial(page, []),
      visit = load(page)
    expect(visit).toBe(first.promise)
    first.reject(Error('offline'))
    await expect(hydration).rejects.toThrow('offline')
    await expect(visit).rejects.toThrow('offline')
    expect(await load(page)).toBe(mod)
    expect(await load([VIEW_DOC, 'Another document'])).toBe(mod)
    expect(request_li).toEqual([VIEW_DOC, VIEW_DOC])
  })

  test('a search and a navigation share side data and cancel independently', async () => {
    const start = Promise.withResolvers(),
      release = Promise.withResolvers(),
      search = new AbortController(),
      route = new AbortController(),
      [read] = sideReader()
    let calls = 0
    using server = Bun.serve({
      hostname: '127.0.0.1',
      port: 0,
      async fetch() {
        ++calls
        start.resolve()
        await release.promise
        return Response.json(['docs'])
      }
    })
    const url = server.url.href,
      first = read(url, route.signal)
    await start.promise
    const second = read(url, search.signal)
    route.abort()
    release.resolve()
    await expect(first).rejects.toHaveProperty('name', 'AbortError')
    expect(await second).toEqual(['docs'])
    expect(await read(url, search.signal)).toEqual(['docs'])
    expect(calls).toBe(1)
  })

  test('a cancelled last reader, missing asset and failed request all allow retries', async () => {
    const [read] = sideReader(),
      route = new AbortController(),
      signal = new AbortController().signal,
      started = Promise.withResolvers(),
      stopped = Promise.withResolvers()
    let calls = 0
    using server = Bun.serve({
      hostname: '127.0.0.1',
      port: 0,
      async fetch(req) {
        ++calls
        if (calls === 1) {
          req.signal.addEventListener('abort', () => stopped.resolve(), {
            once: true
          })
          started.resolve()
          await stopped.promise
        }
        if (calls === 2) return new Response(null, { status: 404 })
        if (calls === 3) return new Response(null, { status: 503 })
        return Response.json(['blog'])
      }
    })
    const url = server.url.href,
      first = read(url, route.signal)
    await started.promise
    route.abort()
    await expect(first).rejects.toHaveProperty('name', 'AbortError')
    await stopped.promise
    expect(await read(url, signal)).toBeNull()
    await expect(read(url, signal)).rejects.toThrow('503')
    expect(await read(url, signal)).toEqual(['blog'])
  })

  test('component catalogs use the localized sources from route discovery', async () => {
    const ui_root = join(ROOT_DIR, 'ui'),
      comp_li = compScan(ui_root)
    const conf = await confLoad({ cwd: siteRoot() }),
      route = routeScan(conf),
      zh_ls = await lsBuild(conf.ui_root, 'zh', route.comp_li)
    expect(zh_ls.length).toBe(comp_li.length)
    expect(zh_ls.map(([name]) => name)).toEqual(comp_li.map(({ name }) => name))
    const en_ls = await lsBuild(conf.ui_root, 'en', route.comp_li)
    expect(en_ls).not.toEqual(zh_ls)
    expect(
      langScan(ui_root, [join(ROOT_DIR, 'site')], 'zh', comp_li)
    ).toContain('en')
  })

  test('published components cannot pull drafts through nested dynamic imports', async () => {
    const root = siteRoot(),
      dropDraft = draftFixtureMake(root),
      dir = join(root, 'ui/ActiveFixture'),
      bridge = join(root, 'ui/_bridge'),
      previous = join(root, 'dist/site/page/index.html'),
      failure = /ActiveFixture -> DraftFixture/
    write(previous, 'previous')
    write(join(dir, '_.js'), "export { load } from './js/load.js'")
    write(
      join(dir, 'js/load.js'),
      'export const load = () => import(`../../DraftFixture/_.js`)'
    )
    try {
      await expect(pageBuild().build()).rejects.toThrow(failure)
      await expect(dlCmd({ cwd: root })).rejects.toThrow(failure)
      write(
        join(dir, 'js/load.js'),
        "export { load } from '../../_bridge/_.js'"
      )
      write(
        join(bridge, '_.js'),
        "export { default as load } from '../DraftFixture/_.js'"
      )
      await expect(pageBuild().build()).rejects.toThrow(
        /ActiveFixture -> _bridge -> DraftFixture/
      )
      expect(await read(previous)).toBe('previous')
      expect(
        routeScan(await confLoad({ cwd: root })).comp_li.some(
          (c) => c.name === 'DraftFixture'
        )
      ).toBe(true)
    } finally {
      dropDraft()
      rmSync(bridge, { recursive: true, force: true })
      rmSync(dir, { recursive: true })
    }
  })

  test('missing translations fail together before cleaning the last release', async () => {
    const root = siteRoot(),
      file = join(root, 'i18n/zh/missing.md'),
      previous = join(root, 'dist/site/page/index.html')
    write(previous, 'previous')
    write(file, '# Missing')
    try {
      await expect(pageBuild().build()).rejects.toThrow(
        /i18n\/ar\/missing.md[\s\S]*i18n\/en\/missing.md/
      )
      expect(await read(previous)).toBe('previous')
    } finally {
      unlinkSync(file)
    }
  })

  test('missing dictionary entries also stop the build before cleaning', async () => {
    const root = siteRoot(),
      file = join(root, 'site/i18n/zh/_.nt'),
      source = await read(file),
      previous = join(root, 'dist/site/page/index.html')
    write(previous, 'previous')
    write(file, source + '\nmissing_test: Test\n')
    try {
      await expect(pageBuild().build()).rejects.toThrow(
        /ar: .*missing_test[\s\S]*en: .*missing_test/
      )
      expect(await read(previous)).toBe('previous')
    } finally {
      write(file, source)
    }
  })

  test('late component failure leaves both published directories intact', async () => {
    const root = siteRoot(),
      out = join(root, 'prev-page'),
      cdn = join(root, 'prev-cdn')
    write(join(out, 'page/index.html'), 'previous')
    write(join(cdn, 'asset'), 'previous')
    await expect(
      pageBuild()
        .setOut(out)
        .setCdnOut(cdn)
        .setPublish(() => {
          throw Error('component build failed')
        })
        .build()
    ).rejects.toThrow('component build failed')
    for (const [dir, name] of [
      [join(out, 'page'), 'index.html'],
      [cdn, 'asset']
    ]) {
      expect(readdirSync(dir)).toEqual([name])
      expect(await read(join(dir, name))).toBe('previous')
    }
    expect(
      [...readdirSync(root), ...readdirSync(out)].some((name) =>
        name.includes('.stage-')
      )
    ).toBe(false)
  }, 30000)

  test('page build serves localized HTML, component packages and extensionless assets', async () => {
    const root = siteRoot(),
      draft_file = join(root, 'i18n/zh/private.md'),
      dropDraft = draftFixtureMake(root)
    write(draft_file, '---\npublish: false\n---\n# Private draft')
    const all_comp_li = compScan(join(root, 'ui')),
      published_cnt = all_comp_li.filter(({ dir }) => {
        const readme = join(dir, 'i18n/zh/README.md')
        return (
          !existsSync(readme) ||
          frontParse(readFileSync(readme, 'utf8')).meta.publish
        )
      }).length,
      res = await pageBuild().setPreview(true).setPort(0).build()

    try {
      expect(res.comp_li.length).toBe(published_cnt)
      expect(published_cnt).toBeLessThan(all_comp_li.length)
      expect(res.comp_li).not.toContain('DraftFixture')
      expect(res.comp_li).toContain('Text3d')
      expect(res.comp_li).toContain('Stage3d')
      expect(res.route_li).not.toContain('ui/DraftFixture')
      expect(res.route_li).not.toContain('doc/private')
      expect(res.any_math).toBe(true)
      expect(res.lang_hash_li.length).toBe(res.lang_li.length)

      const html_404 = await read(join(res.out_dir, '404.html'))
      expect(html_404).toContain('name="robots" content="noindex"')
      expect(html_404).not.toContain('rel="canonical"')
      expect(html_404).not.toContain('hreflang=')
      expect(html_404).not.toContain('modulepreload')
      expect(await read(join(res.out_dir, 'sitemap.xml'))).not.toContain('/404')
      const manifest = JSON.parse(
        await read(join(res.out_dir, 'c/dl/manifest.json'))
      )
      expect(res.route_li).toContain('ui/Captcha3d')
      expect(res.route_li).not.toContain('ui/Captcha.api')
      for (const lang of res.lang_li) {
        const html = await read(join(res.out_dir, lang, 'ui/Captcha.html'))
        expect(html).not.toContain('Captcha.api')
        expect(html).toContain('/ui/Captcha3d')
      }
      expect(Object.keys(manifest.comp)).toEqual(res.comp_li)
      expect(manifest.comp.DraftFixture).toBeUndefined()
      for (const { deps } of Object.values(manifest.comp))
        for (const name of deps) expect(manifest.comp[name], name).toBeDefined()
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

      // Redirect stub script must be minimal (<1.5KB)
      const root_stub = await read(join(res.out_dir, 'index.html')),
        script_body = root_stub.split('<script>')[1].split('</script>')[0]
      expect(Buffer.byteLength(script_body)).toBeLessThan(1536)
      expect(Buffer.byteLength(root_stub)).toBeLessThan(10240)
      expect(root_stub).toContain('hreflang="x-default"')

      // Math CSS link emitted ONLY on math page (/zh/about.html), NOT on /zh/doc/guide/dev.html
      const about_html = await read(join(res.out_dir, 'zh', 'about.html')),
        dev_html = await read(
          join(res.out_dir, 'zh', 'doc', 'guide', 'dev.html')
        )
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
        r_home = await get('/zh')
      await get('/zh/doc/guide/dev.html')
      const r_ui_ls = await get('/zh/ui'),
        r_copy = await get('/zh/ui/Copy.html'),
        r_rss = await get('/zh/blog/rss.xml')
      await checkPublic(get)
      const worker = await get('/S.js'),
        code = await worker.text()
      expect(worker.headers.get('content-type')).toContain('javascript')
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
      expect(home_html).not.toContain('modulepreload')
      expect(home_html).not.toContain('/a/' + zh_i18n_key)
      expect(home_html).not.toContain('/a/' + zh_pack_key)
      const ui_ls_html = await r_ui_ls.text()
      expect(ui_ls_html).toContain('href="/zh/ui/Copy"')
      expect(ui_ls_html).toContain('href="/zh/ui/Text3d"')
      expect(ui_ls_html).not.toContain('href="/zh/ui/DraftFixture"')
      await get('/zh/ui/Text3d')
      await get('/zh/ui/DraftFixture', 404)
      await get('/zh/doc/private', 404)
      expect(await r_copy.text()).toContain('hreflang="en"')
      expect(await r_rss.text()).toContain('<rss version="2.0"')
      await checkIndex(get)
      const zh_index = await (await get('/zh/llms.txt')).text()
      expect(zh_index).toContain('/zh/doc/guide/dev.md')
      expect(zh_index).toContain('/zh/ui/Text3d.md')
      expect(zh_index).not.toContain('private.md')
      expect(zh_index).not.toContain('DraftFixture')
      const zh_sm_xml = gunzipSync(
        await (await get('/zh/sitemap.xml.gz')).arrayBuffer()
      ).toString()
      expect(zh_sm_xml).not.toContain('DraftFixture')
      expect(zh_sm_xml).not.toContain('private')
      expect(home_html).toContain(
        'hreflang="x-default" href="https://webc.site/en"'
      )
      expect(r_i18n.headers.get('content-type')).toContain('javascript')
      expect(r_pack.headers.get('content-type')).toContain('javascript')

      // Load zh pack ESM array and fetch one page JSON + SIDE_UI_LS JSON via content hash
      const [side_hash_li, page_hash_li] = await moduleRead(
          await r_pack.text()
        ),
        r_ls = await get('/a/' + side_hash_li[SIDE_UI_LS]),
        dev_r_idx = res.route_li.indexOf('doc/guide/dev'),
        r_dev_json = await get('/a/' + page_hash_li[dev_r_idx])

      expect(r_ls.headers.get('content-type')).toContain('application/json')
      expect((await r_ls.json()).length).toBe(published_cnt)
      expect(r_dev_json.headers.get('content-type')).toContain(
        'application/json'
      )
      await expectDoc(r_dev_json)

      expect(await r_404.text()).toContain('id="Http404Host"')
    } finally {
      res.server.stop(true)
      dropDraft()
      unlinkSync(draft_file)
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
    const root = siteRoot(),
      draft_file = join(root, 'i18n/zh/private.md'),
      dropDraft = draftFixtureMake(root)
    write(draft_file, '---\npublish: false\n---\n# Private draft')
    const expected_cnt = compScan(join(root, 'ui')).length,
      srv = await devCmd({
        cwd: root,
        port: 0,
        host: '127.0.0.1'
      })
    try {
      const get = responseExpect.bind(null, srv.web.urls[0].replace(/\/$/, '')),
        r_stub = await get('/'),
        r_zh = await get('/zh/')
      await get('/zh/doc/guide/dev')
      await get('/zh/doc/guide/dev.html')
      const index = await (await get('/zh/ui')).text(),
        feedback = index.split('id="cat_feedback"')[1].split('</section>')[0],
        cat_js = index.split('id="cat_js"')[1].split('</section>')[0]
      expect(index.match(/href="\/zh\/ui\/Confirm"/g)).toHaveLength(1)
      expect(feedback).toContain('href="/zh/ui/Confirm"')
      expect(cat_js).toContain('Card Draft')
      expect(cat_js).toContain('href="/zh/ui/DraftFixture"')
      expect(cat_js).toContain('草稿演示组件')
      expect(cat_js).toContain('未发布')
      const r_copy = await get('/zh/ui/Copy'),
        draft_html = await (await get('/zh/ui/DraftFixture')).text(),
        private_html = await (await get('/zh/doc/private')).text(),
        user_conf = await (await get('/zh/ui/UserConf')).text(),
        i18n = await (await get('/zh/ui/$i18n')).text(),
        r_about = await get('/zh/about'),
        r_side_ls = await get('/_d/zh/_3'),
        r_page_dev = await get('/_d/zh/doc/guide/dev')
      await get('/en/doc/private', 404)
      expect(draft_html).toContain('未发布')
      expect(draft_html).toContain('草稿演示组件')
      expect(draft_html).toContain('<article class="Md">')
      expect(private_html).toContain('未发布')
      expect(private_html).toContain('Private draft')
      const dev_llms = await (await get('/zh/llms.txt')).text(),
        dev_sm = gunzipSync(
          await (await get('/zh/sitemap.xml.gz')).arrayBuffer()
        ).toString()
      expect(dev_llms).not.toContain('private')
      expect(dev_llms).not.toContain('DraftFixture')
      expect(dev_sm).not.toContain('private')
      expect(dev_sm).not.toContain('DraftFixture')
      await checkPublic(get)
      await get('/_d/zh/no-such-page', 404)
      await checkIndex(get)
      await get('/zh/blog/rss.xml')
      const r_nt = await get('/_i18n/site/zh.js'),
        r_demo_dev = await get('/_i18n/ui/Input/demo/zh.js'),
        r_toast_dev = await get('/_i18n/ui/Toast/zh.js'),
        r_dev_404_en = await get('/en/no-such-page', 404),
        r_dev_404_root = await get('/no-such-page', 404)

      const events = await get(SITE_RELOAD_PATH)
      await events.body.cancel()
      expect(events.headers.get('content-type')).toContain('text/event-stream')
      expect((await r_stub.text()).length).toBeGreaterThan(0)
      expect(await r_zh.text()).not.toContain('id="W"')
      expect(await r_copy.text()).toContain('data-comp="Copy"')
      // The server must provide a mount target exactly when the client loads a demo.
      expect(user_conf).toContain('id="DemoMount"')
      expect(user_conf.split('class="SkeletonRow"').length - 1).toBe(1)
      expect(i18n).toContain('data-comp="$i18n"')
      expect(i18n).not.toContain('id="DemoMount"')
      expect(await r_about.text()).toContain(
        'https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css'
      )
      expect((await r_side_ls.json()).length).toBe(expected_cnt)
      await expectDoc(r_page_dev)
      for (const response of [r_nt, r_demo_dev, r_toast_dev]) {
        const dict = await moduleRead(await response.text())
        expect(Object.keys(dict).length).toBeGreaterThan(0)
      }
      expect(await r_dev_404_en.text()).toContain('id="Http404Host"')
      expect(await r_dev_404_root.text()).toContain('id="Http404Host"')
    } finally {
      await srv.web.server.close()
      dropDraft()
      unlinkSync(draft_file)
    }
  }, 30000)
})

test('readers without a signal share the same side data as cancellable consumers', async () => {
  const [read] = sideReader()
  let calls = 0
  using server = Bun.serve({
    hostname: '127.0.0.1',
    port: 0,
    fetch: () => {
      ++calls
      return Response.json(['shared'])
    }
  })
  const url = server.url.href,
    ac = new AbortController(),
    values = await Promise.all([read(url), read(url, ac.signal)])
  expect(values).toEqual([['shared'], ['shared']])
  expect(await read(url)).toEqual(['shared'])
  ac.abort()
  await expect(read(url, ac.signal)).rejects.toBe(ac.signal.reason)
  expect(calls).toBe(1)
})

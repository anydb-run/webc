import { afterEach, describe, expect, test } from 'bun:test'
import { existsSync, mkdtempSync, readdirSync, rmSync } from 'node:fs'
import { join, resolve } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { compScan, langScan } from '../pkg/compile/src/scan.js'
import devCmd from '../pkg/cli/src/cmd/dev.js'
import siteCmd from '../pkg/cli/src/cmd/site.js'
import { docRead, lsBuild } from '../pkg/site/src/catalog.js'
import { SITE_RELOAD_PATH } from '../pkg/site/src/const.js'
import { mdBrief } from '../ui/markdown/_.js'
import { makeDomShim } from './helper/dom.js'

const ROOT_DIR = resolve(import.meta.dirname, '..')

afterEach(() => {
  delete globalThis.document
})

describe('SSG site discovery, ui/Md renderer, dev server, and static build', () => {
  test('compScan, lsBuild, and docRead discover UI components and fallback cleanly', async () => {
    const ui_root = join(ROOT_DIR, 'ui'),
      comp_li = compScan(ui_root),
      names = comp_li.map((c) => c.name)

    expect(comp_li.length).toBeGreaterThanOrEqual(40)
    expect(names).toContain('Input')
    expect(names).toContain('Captcha')
    expect(names).toContain('I18n')
    expect(names).toContain('dom')
    expect(names).toContain('pjax')
    expect(names).not.toContain('route')
    expect(
      comp_li.every((c) =>
        c.kind === 'js' ? !c.has_styl : c.has_demo && c.has_styl
      )
    ).toBe(true)
    for (const style_name of ['Lg', 'Bg', 'Btn', 'Badge', 'DocGrid', 'Load']) {
      const sc = comp_li.find((c) => c.name === style_name)
      expect(sc?.kind).toBe('style')
      expect(sc?.has_export).toBe(false)
      expect(sc?.has_default).toBe(false)
    }

    const zh_ls = await lsBuild(ui_root, 'zh', 'zh'),
      missing_ls = await lsBuild(ui_root, 'xx', 'zh')
    expect(zh_ls.length).toBe(comp_li.length)
    expect(zh_ls.find(([n]) => n === 'I18n')?.[1]).toContain('多语言')
    expect(missing_ls).toEqual(zh_ls)

    const en_doc = await docRead(join(ui_root, 'Box'), 'en', 'zh'),
      missing_doc = await docRead(join(ui_root, 'Box'), 'xx', 'zh'),
      lang_li = langScan(ui_root, [join(ROOT_DIR, 'site')], 'zh')
    expect(lang_li).toContain('zh')
    expect(lang_li).toContain('en')
    expect(mdBrief(en_doc)[0].length).toBeGreaterThan(0)
    expect(mdBrief(missing_doc)[0]).toBe(
      mdBrief(await docRead(join(ui_root, 'Box'), 'zh', 'zh'))[0]
    )
  })

  test('mdRender in ui/Md parses headings, lists, code blocks, and filters unsafe links', async () => {
    const dom = makeDomShim()
    globalThis.document = dom

    const tmp_dir = mkdtempSync(join(ROOT_DIR, '.cache-md-test-'))
    try {
      const { cpSync } = await import('node:fs')
      write(
        join(tmp_dir, 'code-stub.js'),
        'export default () => [() => {}, () => {}]\n'
      )
      write(join(tmp_dir, 'copy-stub.js'), 'export default () => () => {}\n')
      cpSync(join(ROOT_DIR, 'ui', 'markdown'), join(tmp_dir, 'markdown'), {
        recursive: true
      })
      cpSync(join(ROOT_DIR, 'ui', 'dom'), join(tmp_dir, 'dom'), {
        recursive: true,
        filter: (p) => !p.includes('/demo') && !p.includes('/i18n')
      })
      const md_src = (await read(join(ROOT_DIR, 'ui', 'Md', '_.js')))
        .replace(/^import '\.\/_\.styl'\r?\n?/m, '')
        .replace(/^import '\.\.\/Lg\/_\.js'\r?\n?/m, '')
        .replaceAll(
          "'../Code/_.js'",
          JSON.stringify(join(tmp_dir, 'code-stub.js'))
        )
        .replaceAll(
          "'../Copy/_.js'",
          JSON.stringify(join(tmp_dir, 'copy-stub.js'))
        )
      write(join(tmp_dir, 'Md', '_.js'), md_src)
      const { mdRender, mdSplit } = await import(join(tmp_dir, 'Md', '_.js'))

      const md =
          '# Sample Title\n\n' +
          '## Usage\n\n' +
          'Install `pkg` or visit [site](https://webc.site) and [xss](javascript:alert(1)).\n\n' +
          '- First item\n' +
          '- Second item\n\n' +
          '```js\nconst x = 1\n```\n',
        [brief, body] = mdSplit(md)

      expect(brief).toBe('Sample Title')
      expect(body.startsWith('## Usage')).toBe(true)

      const host = dom.makeNode('div'),
        code_li = []
      let unmounted = 0
      const un = mdRender(host, md, (box, text, lang) => {
        code_li.push([text, lang])
        const pre = dom.makeNode('pre')
        pre.textContent = text
        box.append(pre)
        return [
          () => {},
          () => {
            ++unmounted
          }
        ]
      })

      expect(host.children.some((c) => c.tagName === 'H2')).toBe(true)
      expect(host.children.some((c) => c.tagName === 'UL')).toBe(true)
      expect(code_li).toEqual([['const x = 1', 'js']])

      const p_node = host.children.find((c) => c.tagName === 'P')
      expect(
        p_node.children.some((c) => c.attrs.get('href') === 'https://webc.site')
      ).toBe(true)
      expect(
        p_node.children.some((c) =>
          c.attrs.get('href')?.startsWith('javascript:')
        )
      ).toBe(false)

      un()
      expect(unmounted).toBe(1)
    } finally {
      rmSync(tmp_dir, { recursive: true, force: true })
    }
  })

  test('siteBuild produces multi-lang static HTML, on-demand MathML/WOFF2, redirect stubs, RSS, sitemap, favicons, and preview HTTP', async () => {
    const expected_cnt = compScan(join(ROOT_DIR, 'ui')).length,
      rel_out = join('.cache', 'test-site-ssg-out'),
      rel_cache = join('.cache', 'test-site-ssg-cache')
    rmSync(join(ROOT_DIR, rel_out), { recursive: true, force: true })
    rmSync(join(ROOT_DIR, rel_cache), { recursive: true, force: true })

    let res = null
    try {
      res = await siteCmd({
        cwd: ROOT_DIR,
        out: rel_out,
        ext: '.html',
        cache_dir: rel_cache,
        write_history: false,
        preview: true,
        port: 0
      })

      expect(res.comp_li.length).toBe(expected_cnt)
      expect(res.any_math).toBe(true)
      expect(existsSync(join(res.out_dir, 'index.html'))).toBe(true)
      expect(existsSync(join(res.out_dir, '404.html'))).toBe(true)
      const html_404 = await read(join(res.out_dir, '404.html'))
      expect(html_404).toContain('name="robots" content="noindex"')
      expect(html_404).toContain('id="Nav"')
      expect(html_404).toContain('id="Http404Host"')
      expect(html_404).not.toContain('rel="canonical"')
      expect(html_404).not.toContain('hreflang=')
      expect(existsSync(join(res.out_dir, 'sitemap.xml'))).toBe(true)
      expect(await read(join(res.out_dir, 'sitemap.xml'))).not.toContain('/404')
      expect(existsSync(join(res.out_dir, 'robots.txt'))).toBe(true)
      expect(existsSync(join(res.out_dir, '.favicon.hash'))).toBe(false)
      expect(existsSync(join(res.out_dir, 'favicon.ico'))).toBe(true)
      expect(existsSync(join(res.out_dir, 'favicon.svg'))).toBe(true)
      expect(existsSync(join(res.out_dir, 'favicon-96x96.png'))).toBe(true)
      expect(existsSync(join(res.out_dir, 'apple-touch-icon.png'))).toBe(true)
      expect(
        existsSync(join(res.out_dir, 'web-app-manifest-192x192.png'))
      ).toBe(true)
      expect(
        existsSync(join(res.out_dir, 'web-app-manifest-512x512.png'))
      ).toBe(true)
      expect(existsSync(join(res.out_dir, 'site.webmanifest'))).toBe(true)
      expect(existsSync(join(res.out_dir, 'font', 'math.woff2'))).toBe(true)

      expect(existsSync(join(res.out_dir, 'zh', 'index.html'))).toBe(true)
      expect(existsSync(join(res.out_dir, 'en', 'index.html'))).toBe(true)
      expect(existsSync(join(res.out_dir, 'zh', 'doc', 'dev.html'))).toBe(true)
      expect(existsSync(join(res.out_dir, 'zh', 'ui', 'index.html'))).toBe(true)
      expect(existsSync(join(res.out_dir, 'zh', 'ui', 'Copy.html'))).toBe(true)
      expect(existsSync(join(res.out_dir, 'zh', 'about.html'))).toBe(true)
      expect(
        existsSync(join(res.out_dir, 'zh', 'blog', '2026', 'release.html'))
      ).toBe(true)
      expect(existsSync(join(res.out_dir, 'zh', 'rss.xml'))).toBe(true)
      expect(existsSync(join(res.out_dir, 'zh', 'blog', 'rss.xml'))).toBe(true)
      expect(existsSync(join(res.out_dir, 'en', 'blog', 'rss.xml'))).toBe(true)
      expect(existsSync(join(res.out_dir, 'ls', 'zh.json'))).toBe(true)
      expect(existsSync(join(res.out_dir, 'c', 'Copy.js'))).toBe(true)

      const manifest_json = JSON.parse(
        await read(join(res.out_dir, 'i18n', 'manifest.json'))
      )
      expect(Object.keys(manifest_json.manifest)).toContain('site')
      expect(Object.keys(manifest_json.manifest)).toContain('ui/Copy')
      expect(Object.keys(manifest_json.manifest)).not.toContain('ui/Input/demo')
      expect(Object.keys(manifest_json.manifest)).not.toContain('ui/Toast/demo')
      expect(manifest_json.manifest['ui/Toast'].keys).toEqual({ close: 0 })
      expect(
        existsSync(join(res.out_dir, 'i18n', 'demo', 'Input', 'zh.js'))
      ).toBe(true)
      expect(
        existsSync(join(res.out_dir, 'i18n', 'demo', 'Toast', 'zh.js'))
      ).toBe(true)

      const js_dir = join(res.out_dir, 'static', 'js'),
        js_files = readdirSync(js_dir, { recursive: true }).filter((f) =>
          String(f).endsWith('.js')
        ),
        bundle_txt = (
          await Promise.all(js_files.map((f) => read(join(js_dir, String(f)))))
        ).join('\n')
      expect(bundle_txt).not.toContain('$i18n(')
      expect(bundle_txt).toContain('i18nReg')
      expect(bundle_txt).toContain('i18nComp')

      // Redirect stub script must be minimal (<1.5KB) and not include math.woff2
      const root_stub = await read(join(res.out_dir, 'index.html')),
        script_body =
          root_stub.split('<script>')[1]?.split('</script>')[0] || ''
      expect(Buffer.byteLength(script_body)).toBeLessThan(1536)
      expect(Buffer.byteLength(root_stub)).toBeLessThan(10240)
      expect(root_stub).toContain('hreflang="x-default"')
      expect(root_stub).toContain('localStorage.getItem')

      // Math WOFF2 and <math> emitted ONLY on math page (/zh/about.html), NOT on /zh/doc/dev.html
      const about_html = await read(join(res.out_dir, 'zh', 'about.html')),
        dev_html = await read(join(res.out_dir, 'zh', 'doc', 'dev.html'))
      expect(about_html).toContain('/font/math.woff2')
      expect(about_html).toContain('<math')
      expect(dev_html).not.toContain('math.woff2')
      expect(dev_html).not.toContain('<math')

      // HTTP preview checks
      const base_url = 'http://127.0.0.1:' + res.server.port,
        r_home = await fetch(base_url + '/zh/'),
        r_doc = await fetch(base_url + '/zh/doc/dev.html'),
        r_ui_ls = await fetch(base_url + '/zh/ui/'),
        r_copy = await fetch(base_url + '/zh/ui/Copy.html'),
        r_rss = await fetch(base_url + '/zh/blog/rss.xml'),
        r_sitemap = await fetch(base_url + '/sitemap.xml'),
        r_robots = await fetch(base_url + '/robots.txt'),
        r_font = await fetch(base_url + '/font/math.woff2'),
        r_ls = await fetch(base_url + '/ls/zh.json'),
        r_demo_nt = await fetch(base_url + '/i18n/demo/Input/zh.js'),
        r_404 = await fetch(base_url + '/zh/no-such-page.html')

      expect(r_home.status).toBe(200)
      const home_html = await r_home.text()
      expect(home_html).toContain('<section class="HomePage Center">')
      expect(home_html).toContain('<nav class="NavMenu"')
      expect(home_html).not.toMatch(/<article class="Md"><h1>WebC<\/h1>/)
      expect(r_doc.status).toBe(200)
      expect(r_ui_ls.status).toBe(200)
      expect(await r_ui_ls.text()).toContain('Copy')
      expect(r_copy.status).toBe(200)
      expect(await r_copy.text()).toContain('class="BtnC Back"')
      expect(r_rss.status).toBe(200)
      expect(await r_rss.text()).toContain('<rss version="2.0"')
      expect(r_sitemap.status).toBe(200)
      expect(await r_sitemap.text()).toContain('xhtml:link')
      expect(r_robots.status).toBe(200)
      expect(r_font.status).toBe(200)
      expect(r_ls.status).toBe(200)
      expect((await r_ls.json()).length).toBe(expected_cnt)
      expect(r_demo_nt.status).toBe(200)
      expect(await r_demo_nt.text()).toContain('邮箱')
      expect(r_404.status).toBe(404)
      expect(await r_404.text()).toContain('id="Http404Host"')
    } finally {
      res?.server?.stop(true)
      rmSync(join(ROOT_DIR, rel_out), { recursive: true, force: true })
      rmSync(join(ROOT_DIR, rel_cache), { recursive: true, force: true })
    }
  }, 15000)

  test('devCmd without component starts SSG dev server serving localized pages, redirects, RSS, sitemap, and SSE reload', async () => {
    const expected_cnt = compScan(join(ROOT_DIR, 'ui')).length,
      rel_cache = join('.cache', 'test-dev-cache')
    rmSync(join(ROOT_DIR, rel_cache), { recursive: true, force: true })
    let srv = null
    try {
      srv = await devCmd({
        cwd: ROOT_DIR,
        cache_dir: rel_cache,
        port: 0,
        host: '127.0.0.1'
      })
      const base_url = srv.web.urls[0].replace(/\/$/, ''),
        r_stub = await fetch(base_url + '/'),
        r_zh = await fetch(base_url + '/zh/'),
        r_doc_clean = await fetch(base_url + '/zh/doc/dev'),
        r_doc_html = await fetch(base_url + '/zh/doc/dev.html'),
        r_copy = await fetch(base_url + '/zh/ui/Copy'),
        r_about = await fetch(base_url + '/zh/about'),
        r_ls = await fetch(base_url + '/ls/zh.json'),
        r_sitemap = await fetch(base_url + '/sitemap.xml'),
        r_rss = await fetch(base_url + '/zh/blog/rss.xml'),
        r_nt = await fetch(base_url + '/_i18n/site/zh.js'),
        r_demo_dev = await fetch(base_url + '/_i18n/ui/Input/demo/zh.js'),
        r_toast_dev = await fetch(base_url + '/_i18n/ui/Toast/zh.js'),
        r_dev_404_en = await fetch(base_url + '/en/no-such-page'),
        r_dev_404_root = await fetch(base_url + '/no-such-page')

      expect(r_stub.status).toBe(200)
      expect(await r_stub.text()).toContain('location.replace')
      expect(r_zh.status).toBe(200)
      expect(await r_zh.text()).toContain(SITE_RELOAD_PATH)
      expect(r_doc_clean.status).toBe(200)
      expect(r_doc_html.status).toBe(200)
      expect(r_copy.status).toBe(200)
      expect(await r_copy.text()).toContain('data-comp="Copy"')
      expect(r_about.status).toBe(200)
      expect(await r_about.text()).toContain('/font/math.woff2')
      expect(r_ls.status).toBe(200)
      expect((await r_ls.json()).length).toBe(expected_cnt)
      expect(r_sitemap.status).toBe(200)
      expect(r_rss.status).toBe(200)
      expect(r_nt.status).toBe(200)
      expect(await r_nt.text()).toContain('WebC')
      expect(r_demo_dev.status).toBe(200)
      expect(await r_demo_dev.text()).toContain('邮箱')
      expect(r_toast_dev.status).toBe(200)
      const toast_txt = await r_toast_dev.text()
      expect(toast_txt).toContain('关闭')
      expect(toast_txt).not.toContain('操作成功')
      expect(r_dev_404_en.status).toBe(404)
      expect(await r_dev_404_en.text()).toContain('id="Http404Host"')
      expect(r_dev_404_root.status).toBe(404)
      expect(await r_dev_404_root.text()).toContain('id="Http404Host"')
    } finally {
      await srv?.web?.server?.close()
      rmSync(join(ROOT_DIR, rel_cache), { recursive: true, force: true })
    }
  })
})

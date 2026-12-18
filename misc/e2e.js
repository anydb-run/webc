#!/usr/bin/env -S bun
import { mkdtempDisposableSync } from 'node:fs'
import { join, resolve } from 'node:path'
import devCmd from '../pkg/cli/src/cmd/dev.js'
import { jsParse } from '../pkg/compile/src/ast.js'
import { init as siteBuild } from '../pkg/site/src/build.js'
import siteCopy from '../test/helper/site.js'
import { cdpLaunch } from './cdp.js'

const ROOT_DIR = resolve(import.meta.dirname, '..'),
  // Snapshot tuple indices returned by SNAP_EXPR
  S_PATH = 0,
  S_LANG = 1,
  S_TITLE = 2,
  S_H1 = 3,
  S_NAV = 4,
  S_SIDE = 5,
  S_TOC = 6,
  S_CARD_CNT = 7,
  S_MD_LEN = 8,
  S_MATH = 9,
  S_404 = 10,
  S_OVERFLOW = 11,
  assert = (cond, msg) => {
    if (!cond) throw new Error('E2E ASSERT FAILED: ' + msg)
  },
  // Capture normalized page snapshot tuple for SSR vs CSR differential comparison
  SNAP_EXPR =
    '(() => {' +
    'const txt = (el) => (el ? el.textContent.trim().replace(/\\s+/g, " ") : "");' +
    'const nav_l = document.getElementById("NavL");' +
    'const main = document.querySelector("main.SiteMain");' +
    'const nav_li = [...(nav_l?.querySelectorAll("a") || [])].map((a) => [a.getAttribute("href"), a.className.trim(), txt(a)]);' +
    'const side_li = [...(main?.querySelectorAll("aside a.MenuItem, aside a.TlCard") || [])].map((a) => [a.getAttribute("href"), a.className.trim(), txt(a)]);' +
    'const toc_li = [...(main?.querySelectorAll("aside.Toc a.MenuItem") || [])].map((a) => [a.getAttribute("href"), a.className.trim(), txt(a)]);' +
    'const card_cnt = (main?.querySelectorAll(".CardLi a.Card") || []).length;' +
    'return [location.pathname, document.documentElement.getAttribute("lang"), document.title, txt(main?.querySelector("h1")), nav_li, side_li, toc_li, card_cnt, txt(main?.querySelector("article.Md")).length, Boolean(main?.querySelector("math")), Boolean(main?.querySelector("#Http404Host")), document.documentElement.scrollWidth > window.innerWidth + 1];' +
    '})()',
  waitFor = async (evalJs, condition, label) => {
    const deadline = performance.now() + 5000
    while (!(await evalJs(condition))) {
      if (performance.now() >= deadline)
        throw new Error(
          'Timed out waiting for ' +
            label +
            ' at ' +
            (await evalJs('location.pathname'))
        )
      await Bun.sleep(16)
    }
  },
  routeWait = (evalJs, path) => {
    const out = path
      .replace(/^\/[^/]+\//, '')
      .replace(/\.html$/, '')
      .replace(/(^|\/)$/, '$1index')
    return waitFor(
      evalJs,
      'location.pathname === ' +
        JSON.stringify(path) +
        ' && document.documentElement.dataset.out === ' +
        JSON.stringify(out),
      path
    )
  },
  clickAndWait = async (evalJs, selector, path) => {
    const clicked = await evalJs(
      '(() => { const el = document.querySelector(' +
        JSON.stringify(selector) +
        '); if (!el) return false; el.click(); return true; })()'
    )
    assert(clicked, 'element not found for click: ' + selector)
    await routeWait(evalJs, path)
  },
  linkClick = (evalJs, path) =>
    evalJs(
      '(() => {const a = document.createElement("a"); a.href = ' +
        JSON.stringify(path) +
        '; document.body.append(a); a.click(); a.remove()})()'
    ),
  suiteRun = async (label, base_url, pageOpen, ext = '.html') => {
    console.log('\n[E2E]', label, base_url)
    const [nav, evalJs, resize, statsGet, statsClear, pageClose] =
      await pageOpen(1280, 800)

    try {
      const route_li = [
          '/zh/',
          '/zh/doc/dev' + ext,
          '/zh/doc/styl' + ext,
          '/zh/blog/',
          '/zh/blog/2026/release' + ext,
          '/zh/blog/2026/markdown' + ext,
          '/zh/ui/',
          '/zh/ui/Copy' + ext,
          '/zh/ui/Auth.hix' + ext,
          '/zh/ui/Captcha.hix' + ext,
          '/zh/ui/Input' + ext,
          '/zh/ui/DocGrid' + ext,
          '/zh/ui/Search' + ext,
          '/zh/about' + ext
        ],
        ssr_map = new Map(),
        ready = () =>
          waitFor(
            evalJs,
            'Boolean(document.querySelector("#NavR .I18nBtn"))',
            'navigation'
          )

      // Pass 1: Direct SSR HTML load for every route + desktop/mobile layout check
      for (const path of route_li) {
        statsClear()
        await nav(base_url + path)
        await ready()
        const snap = await evalJs(SNAP_EXPR),
          [err_li, req_li, fail_li] = statsGet(),
          local_bad_li = req_li.filter(
            ([u, st]) => u.startsWith(base_url) && st >= 400
          )

        assert(
          err_li.length === 0,
          label + ' SSR ' + path + ' runtime err: ' + err_li.join(' | ')
        )
        assert(
          local_bad_li.length === 0,
          label + ' SSR ' + path + ' HTTP err: ' + JSON.stringify(local_bad_li)
        )
        assert(
          fail_li.filter(([u]) => u.startsWith(base_url)).length === 0,
          label + ' SSR ' + path + ' load fail: ' + JSON.stringify(fail_li)
        )
        assert(!snap[S_OVERFLOW], label + ' desktop overflow on ' + path)
        if (path === '/zh/ui/') {
          assert(!snap[S_H1], label + ' unexpected component index heading')
          assert(
            snap[S_TITLE] === '全部组件 · WebC',
            label + ' wrong index title'
          )
        } else assert(snap[S_H1].length > 0, label + ' missing h1 on ' + path)
        ssr_map.set(path, snap)

        if (path.startsWith('/zh/ui/') && path !== '/zh/ui/') {
          const code =
            'document.querySelector(\'#InstallMount code[data-lang="js"]\')'
          await waitFor(evalJs, 'Boolean(' + code + ')', 'online import')
          const snippet = await evalJs(code + '.textContent'),
            name = await evalJs(
              'document.getElementById("DemoPage").dataset.comp'
            )
          jsParse(snippet, name + '.js')
          assert(snippet.includes('/' + name + ".js'"), 'wrong URL for ' + name)
        }

        if (path === '/zh/ui/DocGrid' + ext) {
          await waitFor(
            evalJs,
            'Boolean(document.querySelector(".DocGridDemo .DocGrid"))',
            'nested document grid'
          )
          // The two fixed rails used to squeeze the middle track down to zero.
          await resize(1101, 800)
          assert(
            await evalJs(
              '(() => {' +
                'const grid = document.querySelector(".DocGridDemo .DocGrid");' +
                'const [side, main, toc] = grid.children;' +
                'return side.offsetWidth && toc.offsetWidth && main.clientWidth >= main.scrollWidth && grid.scrollWidth <= grid.clientWidth' +
                '})()'
            ),
            label + ' nested document grid overflow'
          )
        }
        await resize(390, 844)
        if (path === '/zh/blog/2026/markdown' + ext) {
          const aligned = await evalJs(`(() => {
            const list = document.createElement('ol')
            list.innerHTML = '<li>A</li><li><p>B</p></li>'
            document.querySelector('article.Md').append(list)
            const [tight, loose] = list.children
            const ok = tight.offsetHeight > 0 && tight.offsetHeight === loose.offsetHeight
            list.remove()
            return ok
          })()`)
          assert(aligned, label + ' list number must share the first line')
        }
        if (path === '/zh/ui/Search' + ext) {
          await waitFor(
            evalJs,
            'Boolean(document.querySelector("#DemoMount .SearchBtn"))',
            'Search demo'
          )
          await evalJs(
            'document.querySelector("#DemoMount .SearchBtn").click()'
          )
          await waitFor(
            evalJs,
            'Boolean(document.querySelector(".SearchList .Card"))',
            'search results'
          )
          const filtered = await evalJs(`(() => {
            const input = document.querySelector('.SearchIpt'),
              clear = document.querySelector('.ClearBtn'),
              empty = document.querySelector('.SearchEmpty')
            if (clear.offsetWidth || empty.offsetWidth) return false
            input.value = 'missing-result-1234'
            input.dispatchEvent(new Event('input'))
            if (!clear.offsetWidth || !empty.offsetWidth) return false
            clear.click()
            return !input.value && !clear.offsetWidth && !empty.offsetWidth &&
              document.activeElement === input
          })()`)
          assert(filtered, label + ' search clear and empty states')
        }
        if (path === '/zh/ui/Input' + ext) {
          await waitFor(
            evalJs,
            'document.querySelector(".Sandbox .Input>input") !== null',
            'Input demo'
          )
          await evalJs(
            'Array.from(document.querySelectorAll(".Sandbox .Input>input"), input => {' +
              'input.value = "filled";' +
              'input.nextElementSibling.textContent = "long-label".repeat(32)' +
              '})'
          )
        }
        const mob_ov = await evalJs(
          'document.documentElement.scrollWidth > 390'
        )
        assert(!mob_ov, label + ' mobile overflow on ' + path)
        await resize(1280, 800)
      }
      console.log(
        '  [ok] SSR direct load & desktop/mobile layout:',
        route_li.length,
        'routes'
      )

      // Pass 2: Client-side navigation + SSR/CSR differential equality + zero HTML reload
      await nav(base_url + '/zh/')
      await ready()
      statsClear()

      const assertNoHtmlReload = (step) => {
          const [err_li, req_li] = statsGet(),
            doc_req_li = req_li.filter(
              ([u, , , t]) => u.startsWith(base_url) && t === 'Document'
            ),
            bad_req_li = req_li.filter(
              ([u, st]) => u.startsWith(base_url) && st >= 400
            )
          assert(
            err_li.length === 0,
            label + ' CSR ' + step + ' runtime err: ' + err_li.join(' | ')
          )
          assert(
            doc_req_li.length === 0,
            label +
              ' CSR ' +
              step +
              ' triggered HTML reload: ' +
              JSON.stringify(doc_req_li)
          )
          assert(
            bad_req_li.length === 0,
            label + ' CSR ' + step + ' HTTP err: ' + JSON.stringify(bad_req_li)
          )
        },
        assertMatchesSsr = async (path, step) => {
          const csr = await evalJs(SNAP_EXPR),
            ssr = ssr_map.get(path)
          for (const [idx, field] of [
            [S_PATH, 'path'],
            [S_LANG, 'language'],
            [S_H1, 'heading'],
            [S_TITLE, 'title'],
            [S_NAV, 'navigation'],
            [S_SIDE, 'sidebar'],
            [S_TOC, 'outline'],
            [S_CARD_CNT, 'cards'],
            [S_MATH, 'math']
          ]) {
            const actual = JSON.stringify(csr[idx]),
              expected = JSON.stringify(ssr[idx])
            assert(
              actual === expected,
              label +
                ' ' +
                step +
                ' ' +
                field +
                ' mismatch, CSR=' +
                actual +
                ', SSR=' +
                expected
            )
          }
          assert(
            Math.abs(csr[S_MD_LEN] - ssr[S_MD_LEN]) <= 4,
            label +
              ' ' +
              step +
              ' md len mismatch: ' +
              csr[S_MD_LEN] +
              ' vs ' +
              ssr[S_MD_LEN]
          )
          assert(!csr[S_OVERFLOW], label + ' ' + step + ' desktop overflow')
        }

      // Home -> Doc (dev)
      await clickAndWait(
        evalJs,
        '#NavMenu a[data-key="nav_doc"]',
        '/zh/doc/dev' + ext
      )
      assertNoHtmlReload('home->doc/dev')
      await assertMatchesSsr('/zh/doc/dev' + ext, 'home->doc/dev')

      // Mark #NavMenu and DocSide to prove in-place DOM reuse across same-view nav
      await evalJs(
        '(window.__navMenu = document.getElementById("NavMenu"), window.__docSide = document.querySelector("aside.DocSide"), true)'
      )

      // Doc (dev) -> Doc (styl)
      await clickAndWait(
        evalJs,
        'aside.DocSide a[href*="/zh/doc/styl"]',
        '/zh/doc/styl' + ext
      )
      assertNoHtmlReload('doc/dev->doc/styl')
      await assertMatchesSsr('/zh/doc/styl' + ext, 'doc/dev->doc/styl')
      const doc_reused = await evalJs(
        'window.__navMenu === document.getElementById("NavMenu") && window.__docSide === document.querySelector("aside.DocSide")'
      )
      assert(doc_reused, label + ' expected #NavMenu & aside.DocSide reused')

      // Doc -> Blog index
      await clickAndWait(evalJs, '#NavMenu a[data-key="blog"]', '/zh/blog/')
      assertNoHtmlReload('doc->blog')
      await assertMatchesSsr('/zh/blog/', 'doc->blog')

      // Verify desktop-only auto highlight on first blog card
      const desk_bdr = await evalJs(
        'getComputedStyle(document.querySelector("#BlogSide .TlYear:first-child .TlCard:first-child")).borderTopStyle'
      )
      assert(
        desk_bdr === 'double',
        label + ' desktop first blog card borderTopStyle=' + desk_bdr
      )
      await resize(390, 844)
      const mob_bdr = await evalJs(
        'getComputedStyle(document.querySelector("#BlogSide .TlYear:first-child .TlCard:first-child")).borderTopStyle'
      )
      assert(
        mob_bdr === 'solid',
        label + ' mobile first blog card borderTopStyle=' + mob_bdr
      )
      await resize(1280, 800)

      // Mark #BlogSide to prove in-place reuse across blog posts
      await evalJs(
        '(window.__blogSide = document.getElementById("BlogSide"), true)'
      )

      // Blog index -> Blog post (markdown)
      await clickAndWait(
        evalJs,
        '#BlogTimeline a[href*="blog/2026/markdown"]',
        '/zh/blog/2026/markdown' + ext
      )
      assertNoHtmlReload('blog->markdown')
      await assertMatchesSsr('/zh/blog/2026/markdown' + ext, 'blog->markdown')
      const blog_reused = await evalJs(
        'window.__blogSide === document.getElementById("BlogSide")'
      )
      assert(blog_reused, label + ' expected #BlogSide reused in place')

      // Verify blog post #NavL: desktop keeps NavList; mobile shows Back.Mob + folded NavMenuBtn
      const blog_nav_expr =
          '(() => {' +
          'const b = document.querySelector("#NavL a.Back.Mob");' +
          'const l = document.querySelector("#NavMenu .NavList");' +
          'const m = document.querySelector("#NavMenu .NavMenuBtn");' +
          'return [b ? getComputedStyle(b).display : "missing", l ? getComputedStyle(l).display : "missing", m ? getComputedStyle(m).display : "missing", Boolean(document.querySelector(".BlogBack"))];' +
          '})()',
        blog_desk_nav = await evalJs(blog_nav_expr)
      assert(
        blog_desk_nav[0] === 'none' &&
          blog_desk_nav[1] !== 'none' &&
          blog_desk_nav[2] === 'none' &&
          blog_desk_nav[3] === false,
        label + ' blog desktop #NavL mismatch: ' + JSON.stringify(blog_desk_nav)
      )

      await resize(390, 844)
      const blog_mob_nav = await evalJs(blog_nav_expr)
      assert(
        blog_mob_nav[0] !== 'none' &&
          blog_mob_nav[1] === 'none' &&
          blog_mob_nav[2] !== 'none',
        label + ' blog mobile #NavL mismatch: ' + JSON.stringify(blog_mob_nav)
      )
      await clickAndWait(evalJs, '#NavL a.Back.Mob', '/zh/blog/')
      assertNoHtmlReload('blog/markdown->blog(mob-back)')
      await resize(1280, 800)

      // Blog -> UI catalog -> UI detail (Copy) -> Back to UI catalog
      await clickAndWait(evalJs, '#NavMenu a[data-key="ui"]', '/zh/ui/')
      assertNoHtmlReload('blog->ui')
      await assertMatchesSsr('/zh/ui/', 'blog->ui')

      await clickAndWait(
        evalJs,
        '.CardLi a[href*="/zh/ui/Copy"]',
        '/zh/ui/Copy' + ext
      )
      assertNoHtmlReload('ui->ui/Copy')
      await assertMatchesSsr('/zh/ui/Copy' + ext, 'ui->ui/Copy')
      await waitFor(
        evalJs,
        'Boolean(document.querySelector("#InstallMount .Tab"))',
        'Copy installation tabs'
      )
      await resize(390, 844)
      const fits = await evalJs(
        '(() => {' +
          'const nav = document.querySelector("#InstallMount .TabNav");' +
          'const text = nav.querySelector(".TabBtn.A .ValTxt");' +
          'text.textContent = "long-domain".repeat(32);' +
          'return nav.scrollWidth <= nav.clientWidth && text.clientWidth > 0 && text.scrollWidth > text.clientWidth' +
          '})()'
      )
      assert(fits, label + ' long command option overflowed mobile tabs')
      await resize(1280, 800)

      await clickAndWait(evalJs, '#NavL a.Back', '/zh/ui/')
      assertNoHtmlReload('ui/Copy->ui')
      await assertMatchesSsr('/zh/ui/', 'ui/Copy->ui')

      // UI detail (Bar) -> slow route -> verify .Bar.Show & history back/forward
      await clickAndWait(
        evalJs,
        '.CardLi a[href*="/zh/ui/Bar"]',
        '/zh/ui/Bar' + ext
      )
      assertNoHtmlReload('ui->ui/Bar')
      const bar_title = await evalJs(
        'document.querySelector("main h1")?.textContent?.trim()'
      )
      assert(bar_title === 'Bar', label + ' expected h1 Bar, got ' + bar_title)

      // Hold the next request until the progress bar appears, then release it.
      await evalJs(
        '(() => { const orig = window.fetch; window.fetch = async (...args) => {' +
          'window.fetch = orig; await new Promise(resolve => window.releaseFetch = resolve);' +
          'return orig(...args) } })()'
      )
      await linkClick(evalJs, '/zh/about' + ext)
      await waitFor(
        evalJs,
        'Boolean(window.releaseFetch) && document.querySelectorAll(".Bar.Show").length === 1',
        'one progress bar'
      )
      await evalJs('window.releaseFetch()')
      await routeWait(evalJs, '/zh/about' + ext)
      await waitFor(
        evalJs,
        '!document.querySelector(".Bar")',
        'progress bar removal'
      )
      assertNoHtmlReload('ui/Bar->about(slow)')
      await assertMatchesSsr('/zh/about' + ext, 'ui/Bar->about(slow)')

      await evalJs('(history.back(), true)')
      await routeWait(evalJs, '/zh/ui/Bar' + ext)
      await evalJs('(history.forward(), true)')
      await routeWait(evalJs, '/zh/about' + ext)

      const math_ok = await evalJs(
        'Boolean(document.querySelector("math") && document.head.querySelector("style[data-webc-math]"))'
      )
      assert(math_ok, label + ' lazy math style not injected on /zh/about CSR')
      console.log(
        '  [ok] CSR diff equality, zero HTML reload, in-place reuse, slow Bar, & history back/forward'
      )

      // Pass 3: In-place language switch (zh -> en) via I18n popup
      await evalJs('(document.querySelector("#NavR .I18nBtn")?.click(), true)')
      await waitFor(
        evalJs,
        'Boolean(document.querySelector(".Box .LangBtn"))',
        'language options'
      )
      await evalJs(
        '[...document.querySelectorAll(".Box .LangBtn")].find(el => el.textContent.trim() === "English").click()'
      )
      await routeWait(evalJs, '/en/about' + ext)
      const en_snap = await evalJs(SNAP_EXPR)
      assert(
        en_snap[S_LANG] === 'en',
        label + ' lang switch failed, lang=' + en_snap[S_LANG]
      )
      assert(
        en_snap[S_PATH].startsWith('/en/about'),
        label + ' lang switch URL mismatch: ' + en_snap[S_PATH]
      )
      assert(
        en_snap[S_NAV].some(([, , t]) => t === 'Home' || t === 'Docs'),
        label +
          ' nav did not translate to en: ' +
          JSON.stringify(en_snap[S_NAV])
      )
      console.log('  [ok] Live language switch zh -> en')

      // Pass 4: In-place 404 via invalid internal link -> click Home -> back to normal page
      statsClear()
      await linkClick(evalJs, '/en/definitely-not-exist' + ext)
      await waitFor(
        evalJs,
        'Boolean(document.querySelector("#Http404Host"))',
        '404 page'
      )
      const nf_snap = await evalJs(SNAP_EXPR),
        [nf_err_li, nf_req_li] = statsGet()
      assert(
        nf_snap[S_404],
        label + ' invalid internal link did not render #Http404Host in place'
      )
      assert(
        nf_snap[S_PATH].includes('definitely-not-exist'),
        label + ' 404 URL not updated: ' + nf_snap[S_PATH]
      )
      assert(
        nf_err_li.length === 0,
        label + ' 404 CSR err: ' + nf_err_li.join(' | ')
      )
      assert(
        nf_req_li.filter(
          ([u, , , t]) => u.startsWith(base_url) && t === 'Document'
        ).length === 0,
        label + ' 404 CSR triggered full HTML reload'
      )

      await clickAndWait(evalJs, '#Http404Host a.Btn.Main', '/en/')
      const home_after_404 = await evalJs(SNAP_EXPR)
      assert(
        !home_after_404[S_404],
        label + ' failed to leave 404 back to home'
      )
      assert(
        home_after_404[S_PATH] === '/en/',
        label + ' 404 home target mismatch: ' + home_after_404[S_PATH]
      )
      console.log('  [ok] In-place 404 & smooth recovery to home')

      // Pass 5: Direct 404 HTML access -> smooth recovery to home
      await nav(base_url + '/en/missing-direct-url')
      await ready()
      const direct_404 = await evalJs(SNAP_EXPR)
      assert(direct_404[S_404], label + ' direct 404 missing #Http404Host')
      assert(
        direct_404[S_LANG] === 'en',
        label + ' direct 404 lang mismatch: ' + direct_404[S_LANG]
      )
      await clickAndWait(evalJs, '#Http404Host a.Btn.Main', '/en/')
      assert(
        !(await evalJs(SNAP_EXPR))[S_404],
        label + ' direct 404 failed to navigate home'
      )
      console.log('  [ok] Direct 404 HTML language detection & recovery')
    } finally {
      await pageClose()
    }
  },
  main = async () => {
    using project = mkdtempDisposableSync(join(ROOT_DIR, '.cache-ui-e2e-'))
    const cwd = project.path
    siteCopy(cwd)
    const [pageOpen, cdpClose] = await cdpLaunch()
    let prod_res = null,
      dev_srv = null
    try {
      prod_res = await siteBuild(cwd)
        .setExt('.html')
        .setSuffix('')
        .setWriteHistory(false)
        .setPreview(true)
        .setPort(0)
        .build()
      await suiteRun(
        'PROD(extensionless-hash)',
        'http://127.0.0.1:' + prod_res.server.port,
        pageOpen,
        '.html'
      )

      dev_srv = await devCmd({
        cwd,
        port: 0,
        host: '127.0.0.1'
      })
      await suiteRun(
        'DEV',
        dev_srv.web.urls[0].replace(/\/$/, ''),
        pageOpen,
        ''
      )

      console.log('\n[E2E] ALL PASSED')
    } finally {
      prod_res?.server?.stop(true)
      await dev_srv?.web?.server?.close()
      await cdpClose()
    }
  }

await main()

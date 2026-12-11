#!/usr/bin/env -S bun
import { rmSync } from 'node:fs'
import { join, resolve } from 'node:path'
import devCmd from '../pkg/cli/src/cmd/dev.js'
import siteCmd from '../pkg/cli/src/cmd/site.js'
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
  sleep = (ms) => new Promise((r) => setTimeout(r, ms)),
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
  clickAndWait = async (
    evalJs,
    selector,
    expect_path_part,
    timeout_ms = 4000
  ) => {
    const clicked = await evalJs(
      '(() => { const el = document.querySelector(' +
        JSON.stringify(selector) +
        '); if (!el) return false; el.click(); return true; })()'
    )
    assert(clicked, 'element not found for click: ' + selector)
    const deadline = Date.now() + timeout_ms
    while (Date.now() < deadline) {
      const cur = await evalJs('location.pathname')
      if (cur.includes(expect_path_part)) {
        await sleep(180)
        return
      }
      await sleep(40)
    }
    throw new Error(
      'Timed out waiting for path containing ' +
        expect_path_part +
        ', got ' +
        (await evalJs('location.pathname'))
    )
  },
  // Run full 6-rule headless verification suite against any live site URL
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
          '/zh/about' + ext
        ],
        ssr_map = new Map()

      // Pass 1: Direct SSR HTML load for every route + desktop/mobile layout check
      for (const path of route_li) {
        statsClear()
        await nav(base_url + path, 260)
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
        assert(snap[S_H1].length > 0, label + ' missing h1 on ' + path)
        ssr_map.set(path, snap)

        await resize(390, 844)
        await sleep(60)
        const mob_ov = await evalJs(
          'document.documentElement.scrollWidth > window.innerWidth + 1'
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
      await nav(base_url + '/zh/', 300)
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
          assert(
            csr[S_H1] === ssr[S_H1],
            label +
              ' ' +
              step +
              ' h1 mismatch: ' +
              csr[S_H1] +
              ' !== ' +
              ssr[S_H1]
          )
          assert(
            csr[S_TITLE] === ssr[S_TITLE],
            label +
              ' ' +
              step +
              ' title mismatch: ' +
              csr[S_TITLE] +
              ' !== ' +
              ssr[S_TITLE]
          )
          assert(
            JSON.stringify(csr[S_NAV]) === JSON.stringify(ssr[S_NAV]),
            label +
              ' ' +
              step +
              ' #NavL mismatch:\n  CSR=' +
              JSON.stringify(csr[S_NAV]) +
              '\n  SSR=' +
              JSON.stringify(ssr[S_NAV])
          )
          assert(
            JSON.stringify(csr[S_SIDE]) === JSON.stringify(ssr[S_SIDE]),
            label +
              ' ' +
              step +
              ' sidebar mismatch:\n  CSR=' +
              JSON.stringify(csr[S_SIDE]) +
              '\n  SSR=' +
              JSON.stringify(ssr[S_SIDE])
          )
          assert(
            JSON.stringify(csr[S_TOC]) === JSON.stringify(ssr[S_TOC]),
            label +
              ' ' +
              step +
              ' TOC mismatch:\n  CSR=' +
              JSON.stringify(csr[S_TOC]) +
              '\n  SSR=' +
              JSON.stringify(ssr[S_TOC])
          )
          assert(
            csr[S_CARD_CNT] === ssr[S_CARD_CNT],
            label +
              ' ' +
              step +
              ' card count mismatch: ' +
              csr[S_CARD_CNT] +
              ' !== ' +
              ssr[S_CARD_CNT]
          )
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
        '/zh/doc/dev'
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
        '/zh/doc/styl'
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
      await sleep(60)
      const mob_bdr = await evalJs(
        'getComputedStyle(document.querySelector("#BlogSide .TlYear:first-child .TlCard:first-child")).borderTopStyle'
      )
      assert(
        mob_bdr === 'solid',
        label + ' mobile first blog card borderTopStyle=' + mob_bdr
      )
      await resize(1280, 800)
      await sleep(60)

      // Mark #BlogSide to prove in-place reuse across blog posts
      await evalJs(
        '(window.__blogSide = document.getElementById("BlogSide"), true)'
      )

      // Blog index -> Blog post (markdown)
      await clickAndWait(
        evalJs,
        '#BlogTimeline a[href*="blog/2026/markdown"]',
        '/zh/blog/2026/markdown'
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
      await sleep(60)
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
      await sleep(60)

      // Blog -> UI catalog -> UI detail (Copy) -> Back to UI catalog
      await clickAndWait(evalJs, '#NavMenu a[data-key="ui"]', '/zh/ui/')
      assertNoHtmlReload('blog->ui')
      await assertMatchesSsr('/zh/ui/', 'blog->ui')

      await clickAndWait(
        evalJs,
        '.CardLi a[href*="/zh/ui/Copy"]',
        '/zh/ui/Copy'
      )
      assertNoHtmlReload('ui->ui/Copy')
      await assertMatchesSsr('/zh/ui/Copy' + ext, 'ui->ui/Copy')
      const has_cmd_tab = await evalJs(
        'Boolean(document.querySelector("#InstallMount .Tab"))'
      )
      assert(has_cmd_tab, label + ' CmdTab not mounted on /zh/ui/Copy CSR')

      await clickAndWait(evalJs, '#NavL a.Back', '/zh/ui/')
      assertNoHtmlReload('ui/Copy->ui')
      await assertMatchesSsr('/zh/ui/', 'ui/Copy->ui')

      // UI detail (Bar) -> slow route -> verify .Bar.Show & history back/forward
      await clickAndWait(evalJs, '.CardLi a[href*="/zh/ui/Bar"]', '/zh/ui/Bar')
      assertNoHtmlReload('ui->ui/Bar')
      const bar_title = await evalJs(
        'document.querySelector("main h1")?.textContent?.trim()'
      )
      assert(bar_title === 'Bar', label + ' expected h1 Bar, got ' + bar_title)

      await evalJs(
        '(() => {' +
          'const orig = window.fetch.bind(window);' +
          'window.__slowDone = false;' +
          'window.fetch = async (...arg_li) => {' +
          '  if (!window.__slowDone) { window.__slowDone = true; await new Promise((r) => setTimeout(r, 320)); }' +
          '  return orig(...arg_li);' +
          '};' +
          'return true;' +
          '})()'
      )
      await evalJs(
        '(() => {' +
          'const a = document.createElement("a");' +
          'a.href = ' +
          JSON.stringify('/zh/about' + ext) +
          ';' +
          'document.body.append(a); a.click(); a.remove(); return true;' +
          '})()'
      )
      await sleep(250)
      const bar_cnt_mid = await evalJs(
        'document.querySelectorAll(".Bar.Show").length'
      )
      assert(
        bar_cnt_mid === 1,
        label + ' expected 1 .Bar.Show on slow route, got ' + bar_cnt_mid
      )
      await sleep(750)
      const bar_cnt_end = await evalJs(
        'document.querySelectorAll(".Bar").length'
      )
      assert(
        bar_cnt_end === 0,
        label + ' expected .Bar removed after nav, got ' + bar_cnt_end
      )
      assertNoHtmlReload('ui/Bar->about(slow)')
      await assertMatchesSsr('/zh/about' + ext, 'ui/Bar->about(slow)')

      await evalJs('(history.back(), true)')
      await sleep(260)
      assert(
        (await evalJs('location.pathname')).includes('/zh/ui/Bar'),
        label + ' history.back did not restore /zh/ui/Bar'
      )
      await evalJs('(history.forward(), true)')
      await sleep(260)
      assert(
        (await evalJs('location.pathname')).includes('/zh/about'),
        label + ' history.forward did not restore /zh/about'
      )

      const math_ok = await evalJs(
        'Boolean(document.querySelector("math") && document.head.querySelector("style[data-webc-math]"))'
      )
      assert(math_ok, label + ' lazy math style not injected on /zh/about CSR')
      console.log(
        '  [ok] CSR diff equality, zero HTML reload, in-place reuse, slow Bar, & history back/forward'
      )

      // Pass 3: In-place language switch (zh -> en) via I18n popup
      await evalJs('(document.querySelector("#NavR .I18nBtn")?.click(), true)')
      await sleep(160)
      const picked_en = await evalJs(
        '(() => {' +
          'const all_li = [...document.querySelectorAll(".Box a, .Box button, .Box div, .Box b")];' +
          'const el = all_li.find((x) => x.textContent.trim() === "English");' +
          'if (!el) return false; el.click(); return true;' +
          '})()'
      )
      assert(picked_en, label + ' could not find English option in I18n modal')
      const lang_deadline = Date.now() + 4000
      while (Date.now() < lang_deadline) {
        if ((await evalJs('location.pathname')).startsWith('/en/')) break
        await sleep(50)
      }
      await sleep(220)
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
      await evalJs(
        '(() => {' +
          'const a = document.createElement("a");' +
          'a.href = ' +
          JSON.stringify('/en/definitely-not-exist' + ext) +
          ';' +
          'document.body.append(a); a.click(); a.remove(); return true;' +
          '})()'
      )
      await sleep(300)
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
      await sleep(160)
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
      await nav(base_url + '/en/missing-direct-url', 280)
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
    const [pageOpen, cdpClose] = await cdpLaunch(),
      rel_out = join('.cache', 'e2e-site-out'),
      rel_cache = join('.cache', 'e2e-site-cache'),
      dev_cache = join('.cache', 'e2e-dev-cache')
    rmSync(join(ROOT_DIR, rel_out), { recursive: true, force: true })
    rmSync(join(ROOT_DIR, rel_cache), { recursive: true, force: true })
    rmSync(join(ROOT_DIR, dev_cache), { recursive: true, force: true })

    let prod_res = null,
      dev_srv = null
    try {
      prod_res = await siteCmd({
        cwd: ROOT_DIR,
        out: rel_out,
        ext: '.html',
        suffix: '',
        cache_dir: rel_cache,
        write_history: false,
        preview: true,
        port: 0
      })
      await suiteRun(
        'PROD(extensionless-hash)',
        'http://127.0.0.1:' + prod_res.server.port,
        pageOpen,
        '.html'
      )

      dev_srv = await devCmd({
        cwd: ROOT_DIR,
        cache_dir: dev_cache,
        port: 0,
        host: '127.0.0.1'
      })
      await suiteRun(
        'DEV',
        dev_srv.web.urls[0].replace(/\/$/, ''),
        pageOpen,
        '.html'
      )

      console.log('\n[E2E] ALL PASSED')
    } finally {
      prod_res?.server?.stop(true)
      await dev_srv?.web?.server?.close()
      await cdpClose()
      rmSync(join(ROOT_DIR, rel_out), { recursive: true, force: true })
      rmSync(join(ROOT_DIR, rel_cache), { recursive: true, force: true })
      rmSync(join(ROOT_DIR, dev_cache), { recursive: true, force: true })
    }
  }

await main()

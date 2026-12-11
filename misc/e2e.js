#!/usr/bin/env -S bun
import { rmSync } from 'node:fs'
import { join, resolve } from 'node:path'
import devCmd from '../pkg/cli/src/cmd/dev.js'
import siteCmd from '../pkg/cli/src/cmd/site.js'
import { cdpLaunch } from './cdp.js'

const ROOT_DIR = resolve(import.meta.dirname, '..'),
  sleep = (ms) => new Promise((r) => setTimeout(r, ms)),
  assert = (cond, msg) => {
    if (!cond) throw new Error('E2E ASSERT FAILED: ' + msg)
  },
  // Capture normalized page snapshot for SSR vs CSR differential comparison
  SNAP_EXPR = `(() => {
    const txt = (el) => (el ? el.textContent.trim().replace(/\\s+/g, ' ') : '')
    const nav_l = document.getElementById('NavL')
    const main = document.querySelector('main.SiteMain')
    const nav_items = [...(nav_l?.querySelectorAll('a') || [])].map((a) => [
      a.getAttribute('href'),
      a.className.trim(),
      txt(a)
    ])
    const side_items = [...(main?.querySelectorAll('aside a.MenuItem, aside a.TlCard') || [])].map((a) => [
      a.getAttribute('href'),
      a.className.trim(),
      txt(a)
    ])
    const toc_items = [...(main?.querySelectorAll('aside.Toc a.MenuItem') || [])].map((a) => [
      a.getAttribute('href'),
      a.className.trim(),
      txt(a)
    ])
    const cards = [...(main?.querySelectorAll('.CardLi a.Card') || [])].map((a) => [
      a.getAttribute('href'),
      txt(a.querySelector('.Name'))
    ])
    return {
      path: location.pathname,
      lang: document.documentElement.getAttribute('lang'),
      title: document.title,
      h1: txt(main?.querySelector('h1')),
      nav_items,
      side_items,
      toc_items,
      cards_cnt: cards.length,
      md_len: txt(main?.querySelector('article.Md')).length,
      has_math: Boolean(main?.querySelector('math')),
      has_404: Boolean(main?.querySelector('#Http404Host')),
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1
    }
  })()`,
  clickAndWait = async (
    evalJs,
    selector,
    expect_path_part,
    timeout_ms = 4000
  ) => {
    const clicked = await evalJs(
      `(() => {
        const el = document.querySelector(${JSON.stringify(selector)})
        if (!el) return false
        el.click()
        return true
      })()`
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
  // Run full 6-rule verification suite against any live site URL (prod preview or dev server)
  runSuite = async (label, base_url, openPage, ext = '.html') => {
    console.log('\n[E2E]', label, base_url)
    const [nav, evalJs, resize, statsGet, statsClear, closePage] =
      await openPage(1280, 800)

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
          local_bad = req_li.filter(
            ([u, st]) => u.startsWith(base_url) && st >= 400
          )

        assert(
          err_li.length === 0,
          label +
            ' SSR ' +
            path +
            ' console/runtime errors: ' +
            err_li.join(' | ')
        )
        assert(
          local_bad.length === 0,
          label + ' SSR ' + path + ' HTTP errors: ' + JSON.stringify(local_bad)
        )
        assert(
          fail_li.filter(([u]) => u.startsWith(base_url)).length === 0,
          label + ' SSR ' + path + ' load failures: ' + JSON.stringify(fail_li)
        )
        assert(!snap.overflow, label + ' desktop overflow on ' + path)
        assert(snap.h1.length > 0, label + ' missing h1 on ' + path)
        ssr_map.set(path, snap)

        // Mobile viewport check (390x844)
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

      // Pass 2: Client-side navigation flow + SSR/CSR differential equality + zero HTML reload
      await nav(base_url + '/zh/', 300)
      statsClear()

      const assertNoHtmlReload = (step) => {
          const [err_li, req_li] = statsGet(),
            doc_reqs = req_li.filter(
              ([u, , , t]) => u.startsWith(base_url) && t === 'Document'
            ),
            bad_reqs = req_li.filter(
              ([u, st]) => u.startsWith(base_url) && st >= 400
            )
          assert(
            err_li.length === 0,
            label + ' CSR ' + step + ' runtime errors: ' + err_li.join(' | ')
          )
          assert(
            doc_reqs.length === 0,
            label +
              ' CSR ' +
              step +
              ' triggered full HTML reload: ' +
              JSON.stringify(doc_reqs)
          )
          assert(
            bad_reqs.length === 0,
            label + ' CSR ' + step + ' HTTP errors: ' + JSON.stringify(bad_reqs)
          )
        },
        assertMatchesSsr = async (path, step) => {
          const csr = await evalJs(SNAP_EXPR),
            ssr = ssr_map.get(path)
          assert(
            csr.h1 === ssr.h1,
            label + ' ' + step + ' h1 mismatch: ' + csr.h1 + ' !== ' + ssr.h1
          )
          assert(
            csr.title === ssr.title,
            label +
              ' ' +
              step +
              ' title mismatch: ' +
              csr.title +
              ' !== ' +
              ssr.title
          )
          assert(
            JSON.stringify(csr.nav_items) === JSON.stringify(ssr.nav_items),
            label +
              ' ' +
              step +
              ' #NavL mismatch:\n  CSR=' +
              JSON.stringify(csr.nav_items) +
              '\n  SSR=' +
              JSON.stringify(ssr.nav_items)
          )
          assert(
            JSON.stringify(csr.side_items) === JSON.stringify(ssr.side_items),
            label +
              ' ' +
              step +
              ' sidebar mismatch:\n  CSR=' +
              JSON.stringify(csr.side_items) +
              '\n  SSR=' +
              JSON.stringify(ssr.side_items)
          )
          assert(
            JSON.stringify(csr.toc_items) === JSON.stringify(ssr.toc_items),
            label +
              ' ' +
              step +
              ' TOC mismatch:\n  CSR=' +
              JSON.stringify(csr.toc_items) +
              '\n  SSR=' +
              JSON.stringify(ssr.toc_items)
          )
          assert(
            csr.cards_cnt === ssr.cards_cnt,
            label +
              ' ' +
              step +
              ' cards count mismatch: ' +
              csr.cards_cnt +
              ' !== ' +
              ssr.cards_cnt
          )
          assert(
            Math.abs(csr.md_len - ssr.md_len) <= 4,
            label +
              ' ' +
              step +
              ' md text len mismatch: ' +
              csr.md_len +
              ' vs ' +
              ssr.md_len
          )
          assert(
            !csr.overflow,
            label + ' ' + step + ' desktop overflow after CSR'
          )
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
      assert(
        doc_reused,
        label +
          ' expected #NavMenu and aside.DocSide DOM nodes to be reused in place'
      )

      // Doc -> Blog index
      await clickAndWait(evalJs, '#NavMenu a[data-key="blog"]', '/zh/blog/')
      assertNoHtmlReload('doc->blog')
      await assertMatchesSsr('/zh/blog/', 'doc->blog')

      // Verify desktop-only auto highlight on first blog card (double border on desktop, solid on mobile)
      const desk_bdr = await evalJs(
        'getComputedStyle(document.querySelector("#BlogSide .TlYear:first-child .TlCard:first-child")).borderTopStyle'
      )
      assert(
        desk_bdr === 'double',
        label +
          ' expected first blog card highlighted on desktop, got borderTopStyle=' +
          desk_bdr
      )
      await resize(390, 844)
      await sleep(60)
      const mob_bdr = await evalJs(
        'getComputedStyle(document.querySelector("#BlogSide .TlYear:first-child .TlCard:first-child")).borderTopStyle'
      )
      assert(
        mob_bdr === 'solid',
        label +
          ' expected first blog card NOT highlighted on mobile, got borderTopStyle=' +
          mob_bdr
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
      assert(
        blog_reused,
        label + ' expected #BlogSide DOM node to be reused in place'
      )

      // Verify blog post #NavL: desktop keeps full NavList & hides Back.Mob; mobile shows Back.Mob + folded NavMenuBtn
      const blog_desk_nav = await evalJs(`(() => {
        const back = document.querySelector('#NavL a.Back.Mob')
        const list = document.querySelector('#NavMenu .NavList')
        const btn = document.querySelector('#NavMenu .NavMenuBtn')
        return [
          back ? getComputedStyle(back).display : 'missing',
          list ? getComputedStyle(list).display : 'missing',
          btn ? getComputedStyle(btn).display : 'missing',
          Boolean(document.querySelector('.BlogBack'))
        ]
      })()`)
      assert(
        blog_desk_nav[0] === 'none' &&
          blog_desk_nav[1] !== 'none' &&
          blog_desk_nav[2] === 'none' &&
          blog_desk_nav[3] === false,
        label +
          ' blog post desktop #NavL mismatch: ' +
          JSON.stringify(blog_desk_nav)
      )

      await resize(390, 844)
      await sleep(60)
      const blog_mob_nav = await evalJs(`(() => {
        const back = document.querySelector('#NavL a.Back.Mob')
        const list = document.querySelector('#NavMenu .NavList')
        const btn = document.querySelector('#NavMenu .NavMenuBtn')
        return [
          back ? getComputedStyle(back).display : 'missing',
          list ? getComputedStyle(list).display : 'missing',
          btn ? getComputedStyle(btn).display : 'missing'
        ]
      })()`)
      assert(
        blog_mob_nav[0] !== 'none' &&
          blog_mob_nav[1] === 'none' &&
          blog_mob_nav[2] !== 'none',
        label +
          ' blog post mobile #NavL mismatch: ' +
          JSON.stringify(blog_mob_nav)
      )
      // Clicking mobile #NavL Back returns smoothly to /zh/blog/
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
      assert(
        has_cmd_tab,
        label + ' CmdTab not mounted on /zh/ui/Copy after CSR'
      )

      await clickAndWait(evalJs, '#NavL a.Back', '/zh/ui/')
      assertNoHtmlReload('ui/Copy->ui')
      await assertMatchesSsr('/zh/ui/', 'ui/Copy->ui')

      // Visit UI detail (Bar) and verify slow-route progress bar (.Bar.Show) + history back/forward
      await clickAndWait(evalJs, '.CardLi a[href*="/zh/ui/Bar"]', '/zh/ui/Bar')
      assertNoHtmlReload('ui->ui/Bar')
      const bar_title = await evalJs(
        'document.querySelector("main h1")?.textContent?.trim()'
      )
      assert(bar_title === 'Bar', label + ' expected h1 Bar, got ' + bar_title)

      await evalJs(`(() => {
        const orig = window.fetch.bind(window)
        window.__slowDone = false
        window.fetch = async (...args) => {
          if (!window.__slowDone) {
            window.__slowDone = true
            await new Promise((r) => setTimeout(r, 320))
          }
          return orig(...args)
        }
        return true
      })()`)
      await evalJs(`(() => {
        const a = document.createElement('a')
        a.href = '/zh/about' + ${JSON.stringify(ext)}
        document.body.append(a)
        a.click()
        a.remove()
        return true
      })()`)
      await sleep(250)
      const bar_cnt_mid = await evalJs(
        'document.querySelectorAll(".Bar.Show").length'
      )
      assert(
        bar_cnt_mid === 1,
        label +
          ' expected 1 visible .Bar.Show on slow route, got ' +
          bar_cnt_mid
      )
      await sleep(750)
      const bar_cnt_end = await evalJs(
        'document.querySelectorAll(".Bar").length'
      )
      assert(
        bar_cnt_end === 0,
        label + ' expected .Bar removed after completion, got ' + bar_cnt_end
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
      assert(
        math_ok,
        label + ' lazy math style/font not injected on /zh/about CSR'
      )

      console.log(
        '  [ok] CSR diff equality, zero HTML reload, in-place reuse, slow Bar, & history back/forward'
      )

      // Pass 3: In-place language switch (zh -> en) via I18n popup
      await evalJs('(document.querySelector("#NavR .I18nBtn")?.click(), true)')
      await sleep(160)
      await clickAndWait(
        evalJs,
        '.Box .Card[data-lang="en"], .Box button[data-lang="en"], .Box [data-code="en"], .Box .Item',
        '/zh/about'
      ).catch(async () => {
        // Fallback: click exact English option by text inside I18n modal
        const picked = await evalJs(`(() => {
          const all = [...document.querySelectorAll('.Box a, .Box button, .Box div, .Box b')]
          const el = all.find((x) => x.textContent.trim() === 'English')
          if (!el) return false
          el.click()
          return true
        })()`)
        assert(picked, label + ' could not find English option in I18n modal')
      })
      const lang_deadline = Date.now() + 4000
      while (Date.now() < lang_deadline) {
        if ((await evalJs('location.pathname')).startsWith('/en/')) break
        await sleep(50)
      }
      await sleep(220)
      const en_snap = await evalJs(SNAP_EXPR)
      assert(
        en_snap.lang === 'en',
        label + ' lang switch failed, lang=' + en_snap.lang
      )
      assert(
        en_snap.path.startsWith('/en/about'),
        label + ' lang switch URL mismatch: ' + en_snap.path
      )
      assert(
        en_snap.nav_items.some(([, , t]) => t === 'Home' || t === 'Docs'),
        label +
          ' nav did not translate to en: ' +
          JSON.stringify(en_snap.nav_items)
      )
      console.log('  [ok] Live language switch zh -> en')

      // Pass 4: In-place 404 via invalid internal link -> click Home button -> back to normal page
      statsClear()
      await evalJs(`(() => {
        const a = document.createElement('a')
        a.id = '__bad_link'
        a.href = '/en/definitely-not-exist' + ${JSON.stringify(ext)}
        document.body.append(a)
        a.click()
        a.remove()
      })()`)
      await sleep(300)
      const nf_snap = await evalJs(SNAP_EXPR)
      assert(
        nf_snap.has_404,
        label + ' invalid internal link did not render #Http404Host in place'
      )
      assert(
        nf_snap.path.includes('definitely-not-exist'),
        label + ' 404 URL not updated: ' + nf_snap.path
      )
      const [nf_errs, nf_reqs] = statsGet()
      assert(
        nf_errs.length === 0,
        label + ' 404 CSR errors: ' + nf_errs.join(' | ')
      )
      assert(
        nf_reqs.filter(
          ([u, , , t]) => u.startsWith(base_url) && t === 'Document'
        ).length === 0,
        label + ' 404 CSR triggered full HTML reload'
      )

      // Click Home inside Http404 to smoothly return to /en/
      await clickAndWait(evalJs, '#Http404Host a.Btn.Main', '/en/')
      await sleep(160)
      const home_after_404 = await evalJs(SNAP_EXPR)
      assert(
        !home_after_404.has_404,
        label + ' failed to leave 404 back to home'
      )
      assert(
        home_after_404.path === '/en/',
        label + ' 404 home target mismatch: ' + home_after_404.path
      )
      console.log('  [ok] In-place 404 & smooth recovery to home')

      // Pass 5: Direct 404 HTML access -> smooth recovery to home
      await nav(base_url + '/en/missing-direct-url', 280)
      const direct_404 = await evalJs(SNAP_EXPR)
      assert(direct_404.has_404, label + ' direct 404 missing #Http404Host')
      assert(
        direct_404.lang === 'en',
        label + ' direct 404 failed to detect /en/ lang: ' + direct_404.lang
      )
      await clickAndWait(evalJs, '#Http404Host a.Btn.Main', '/en/')
      assert(
        !(await evalJs(SNAP_EXPR)).has_404,
        label + ' direct 404 failed to navigate home'
      )
      console.log('  [ok] Direct 404 HTML language detection & recovery')
    } finally {
      await closePage()
    }
  }

const main = async () => {
  const [openPage, cdpClose] = await cdpLaunch(),
    rel_out = join('.cache', 'e2e-site-out'),
    rel_cache = join('.cache', 'e2e-site-cache'),
    dev_cache = join('.cache', 'e2e-dev-cache')
  rmSync(join(ROOT_DIR, rel_out), { recursive: true, force: true })
  rmSync(join(ROOT_DIR, rel_cache), { recursive: true, force: true })
  rmSync(join(ROOT_DIR, dev_cache), { recursive: true, force: true })

  let prod_res = null,
    dev_srv = null
  try {
    // 1. Prod extensionless flat-hash CDN preview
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
    await runSuite(
      'PROD(extensionless-hash)',
      'http://127.0.0.1:' + prod_res.server.port,
      openPage,
      '.html'
    )

    // 2. Dev server live memory JSON + HTML
    dev_srv = await devCmd({
      cwd: ROOT_DIR,
      cache_dir: dev_cache,
      port: 0,
      host: '127.0.0.1'
    })
    await runSuite(
      'DEV',
      dev_srv.web.urls[0].replace(/\/$/, ''),
      openPage,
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

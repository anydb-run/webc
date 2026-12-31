#!/usr/bin/env -S bun
import { mkdtempDisposableSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { join, resolve } from 'node:path'
import { signalGuard } from '../pkg/3d/src/driver/proc.js'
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
  S_SEO = 12,
  assert = (cond, msg) => {
    if (!cond) throw new Error('E2E ASSERT FAILED: ' + msg)
  },
  checkMenuInset = async (evalJs) => {
    assert(
      await evalJs(`(() => {
        const link = document.querySelector('.Directory .MenuItem.A')
        const view = link.closest('.View').getBoundingClientRect()
        const rect = link.getBoundingClientRect()
        return Math.abs((rect.left - view.left) - (view.right - rect.right)) < 1
      })()`),
      'overlay scrollbar shifted the active menu link'
    )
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
    'const seo = Array.from(document.head.querySelectorAll("[data-seo]"), el => el.outerHTML);' +
    'return [location.pathname, document.documentElement.getAttribute("lang"), document.title, txt(main?.querySelector("h1")), nav_li, side_li, toc_li, card_cnt, txt(main?.querySelector("article.Md")).length, Boolean(main?.querySelector("math")), Boolean(main?.querySelector("#Http404Host")), document.documentElement.scrollWidth > window.innerWidth + 1, seo];' +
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
  routeWait = (evalJs, path) =>
    waitFor(
      evalJs,
      'location.pathname === ' +
        JSON.stringify(path) +
        ' && document.querySelector("link[rel=canonical]")?.href.endsWith(location.pathname)',
      path
    ),
  clickAndWait = async (evalJs, selector, path) => {
    const clicked = await evalJs(
      '(() => { const el = document.querySelector(' +
        JSON.stringify(selector) +
        '); if (!el) return false; el.click(); return true; })()'
    )
    assert(clicked, 'element not found for click: ' + selector)
    await routeWait(evalJs, path)
  },
  navClick = (evalJs, path) =>
    clickAndWait(evalJs, '#NavMenu a[href="' + path + '"]', path),
  linkClick = (evalJs, path) =>
    evalJs(
      '(() => {const a = document.createElement("a"); a.href = ' +
        JSON.stringify(path) +
        '; document.body.append(a); a.click(); a.remove()})()'
    ),
  switchLanguage = async (evalJs, lang, path) => {
    await evalJs('document.querySelector("#NavR .I18nBtn").click()')
    const option = 'document.querySelector(".Box .LangBtn[lang=' + lang + ']")'
    await waitFor(evalJs, 'Boolean(' + option + ')', 'language options')
    await evalJs(option + '.click()')
    await routeWait(evalJs, path)
  },
  captchaReady = (run) =>
    waitFor(
      run,
      'Boolean(document.querySelector(".CaptchaDemo .Captcha.ready"))',
      'self-contained captcha demo'
    ),
  suiteRun = async (label, base_url, pageOpen) => {
    console.log('\n[E2E]', label, base_url)
    const [nav, evalJs, resize, statsGet, statsClear, pageClose] =
      await pageOpen(1280, 800)

    try {
      const route_li = [
          '/zh',
          '/zh/doc/guide/dev',
          '/zh/doc/guide/styl',
          '/zh/blog',
          '/zh/blog/2026/release',
          '/zh/blog/2026/markdown',
          '/zh/ui',
          '/zh/ui/Copy',
          '/zh/ui/Auth',
          '/zh/ui/Captcha',
          '/zh/ui/Input',
          '/zh/ui/Load',
          '/zh/ui/DocGrid',
          '/zh/ui/Search',
          '/zh/about'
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
        if (path === '/zh/ui/Captcha') await captchaReady(evalJs)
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
        if (path !== '/zh/ui')
          assert(snap[S_H1].length > 0, label + ' missing h1 on ' + path)
        ssr_map.set(path, snap)

        if (path === '/zh') {
          // Exercise both fallback states independently of the browser's GPU.
          const visible = await evalJs(`(() => {
            const hero = document.querySelector('.Hero').cloneNode(true),
              mark = hero.querySelector('.HeroMark'),
              word = hero.querySelector('.Word3d'),
              title = word.querySelector('span')
            document.body.append(hero)
            word.classList.remove('Ready')
            mark.classList.add('Ready')
            mark.querySelector('.StageFallback')?.remove()
            const text = title.offsetWidth > 1
            mark.classList.remove('Ready')
            const image = document.createElement('img')
            image.className = 'StageFallback'
            mark.append(image)
            const fallback = title.offsetWidth > 1 && image.offsetWidth === mark.clientWidth
            hero.remove()
            return text && fallback
          })()`)
          assert(visible, label + ' missing fallback mark or title')
        }

        if (path.startsWith('/zh/ui/')) {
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

        if (path === '/zh/doc/guide/dev') {
          await waitFor(
            evalJs,
            'Boolean(document.querySelector(".DocSide .View .MenuItem.A"))',
            'document navigation hydration'
          )
          // Keep this check independent of the sticky rail's height transition.
          await evalJs(
            'document.querySelector(".DocSide").style.transition = "none"'
          )
          await resize(1280, 280)
          await waitFor(
            evalJs,
            'Boolean(document.querySelector(".DocSide .ScrollBar"))',
            'overflowing document navigation'
          )
          await checkMenuInset(evalJs)
          const top = await evalJs(`(() => {
            const view = document.querySelector('.DocSide .View')
            const link = view.querySelector('a[href="/zh/doc/guide/i18n"]')
            view.scrollTop = link.getBoundingClientRect().top - view.getBoundingClientRect().top + view.scrollTop - 20
            return view.scrollTop
          })()`)
          await waitFor(
            evalJs,
            'Boolean(document.querySelector(".DocSide .ScrollBar.Moving"))',
            'visible document scrollbar'
          )
          await clickAndWait(
            evalJs,
            '.DocSide a[href="/zh/doc/guide/i18n"]',
            '/zh/doc/guide/i18n'
          )
          const restored = await evalJs(
            'document.querySelector(".DocSide .View").scrollTop'
          )
          assert(
            top > 0 && restored === top,
            label + ' first navigation lost the sidebar scroll position'
          )
        }

        if (path === '/zh/ui/Load') {
          await waitFor(
            evalJs,
            'Boolean(document.querySelector(".LoadDemo .LoadBar"))',
            'progress preview'
          )
          const follows = await evalJs(`(() => {
            const demo = document.querySelector('.LoadDemo'),
              bar = demo.querySelector('.LoadBar'),
              skeleton = demo.querySelector('.Skeleton'),
              row = skeleton.querySelector('.SkeletonRow'),
              animated = () => skeleton.getAnimations({ subtree: true }).length
            if (skeleton.getAnimations().length) return false
            if (matchMedia('(prefers-reduced-motion: reduce)').matches)
              return !bar.getAnimations().length && !animated()
            if (!bar.getAnimations().length || !animated()) return false
            const follows = (direction, rtl) => {
              const style = getComputedStyle(row, '::before'),
                origin = parseFloat(style.transformOrigin)
              return getComputedStyle(bar).animationDirection === direction &&
                Math.abs(origin - (rtl ? parseFloat(style.width) : 0)) < 1
            }
            demo.dir = 'rtl'
            const rtl = follows('reverse', true)
            bar.dir = skeleton.dir = 'ltr'
            const ltr = follows('normal', false)
            bar.removeAttribute('dir')
            skeleton.removeAttribute('dir')
            demo.removeAttribute('dir')
            return rtl && ltr
          })()`)
          assert(
            follows,
            label +
              ' progress and skeleton must follow local direction and motion preferences'
          )
        }

        if (path === '/zh/ui/DocGrid') {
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
        if (path === '/zh/blog/2026/markdown') {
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
        if (path === '/zh/ui/Search') {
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
            const active = () => document.querySelector('.SearchList .Card.A')
            if (active()) return false
            input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }))
            if (active() !== document.querySelector('.SearchList .Card')) return false
            input.value = 'missing-result-1234'
            input.dispatchEvent(new Event('input'))
            if (!clear.offsetWidth || !empty.offsetWidth) return false
            clear.click()
            return !active() && !input.value && !clear.offsetWidth && !empty.offsetWidth &&
              document.activeElement === input
          })()`)
          assert(filtered, label + ' search clear and empty states')
        }
        if (path === '/zh/ui/Input') {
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
        if (path === '/zh/doc/guide/dev' || path === '/zh/ui') {
          await waitFor(
            evalJs,
            'document.querySelector("#NavR .DirectoryBtn")?.offsetWidth > 0',
            'mobile directory button'
          )
          assert(
            await evalJs(`(() => {
              const content = document.querySelector('.DocMain article, .IndexPage .Card')
              const button = document.querySelector('#NavR .DirectoryBtn')
              return button.getAttribute('aria-label') && !button.textContent.trim() &&
                button.offsetWidth === button.offsetHeight &&
                content.getBoundingClientRect().top < innerHeight / 2 &&
                !document.querySelector('.Directory').offsetHeight
            })()`),
            label + ' mobile directory layout or accessible name'
          )
          await evalJs('document.querySelector(".DirectoryBtn").click()')
          await waitFor(
            evalJs,
            'document.querySelector(".Directory .BoxBody .MenuItem.A")?.offsetHeight > 0',
            'active mobile directory link'
          )
          assert(
            await evalJs(`(() => {
              const card = document.querySelector('.Directory .BoxCard')
              return card.offsetHeight === innerHeight && card.offsetWidth === innerWidth
            })()`),
            label + ' mobile directory should fill the viewport'
          )
          await resize(390, 320)
          await waitFor(
            evalJs,
            'document.querySelector(".Directory .ScrollBar")?.offsetHeight > 0',
            'scrollable directory'
          )
          await checkMenuInset(evalJs)
          await evalJs('document.querySelector(".Directory .X").click()')
          assert(
            await evalJs('document.activeElement.matches(".DirectoryBtn")'),
            label + ' directory did not restore focus'
          )
          if (path === '/zh/ui') {
            assert(
              await evalJs(`(() => {
                document.querySelector('.DirectoryBtn').click()
                const link = document.querySelectorAll('#Categories .MenuItem')[1]
                link.focus()
                link.click()
                return document.activeElement === document.querySelector(link.hash + ' h2')
              })()`),
              label + ' category selection should focus its heading'
            )
          } else {
            assert(
              await evalJs(
                'getComputedStyle(document.querySelector(".DocMain article")).fontSize === "16px"'
              ),
              label + ' article text size'
            )
          }
          await evalJs('document.querySelector(".DirectoryBtn").click()')
          await resize(761, 800)
          await waitFor(
            evalJs,
            '!document.querySelector(".DirectoryBtn").offsetWidth && document.querySelector(".Directory").offsetWidth > 0 && !document.querySelector(".Directory .FullBox")',
            'desktop sidebar after mobile directory'
          )
          await resize(390, 844)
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
      await nav(base_url + '/zh')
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
            [S_MATH, 'math'],
            [S_SEO, 'search metadata']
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
      await navClick(evalJs, '/zh/doc')
      await clickAndWait(
        evalJs,
        '.DocSide a[href="/zh/doc/guide/dev"]',
        '/zh/doc/guide/dev'
      )
      assertNoHtmlReload('home->doc/dev')
      await assertMatchesSsr('/zh/doc/guide/dev', 'home->doc/dev')

      // Keep one scroll viewport across template patches.
      await evalJs(
        '(window.__navMenu = document.getElementById("NavMenu"), window.__docView = document.querySelector(".DocSide .View"), true)'
      )

      // Doc (dev) -> Doc (styl)
      await evalJs(`document.querySelector('.Pager a[rel="next"]').focus()`)
      await clickAndWait(
        evalJs,
        '.Pager a[rel="next"][href="/zh/doc/guide/styl"]',
        '/zh/doc/guide/styl'
      )
      assert(
        await evalJs(
          `Boolean(document.querySelector('.Pager a[rel="prev"][href="/zh/doc/guide/dev"]'))`
        ),
        label + ' missing return link to previous article'
      )
      assert(
        await evalJs('document.activeElement.matches(".DocMain h1")'),
        label + ' pagination left focus below the new article'
      )
      assertNoHtmlReload('doc/dev->doc/styl')
      await assertMatchesSsr('/zh/doc/guide/styl', 'doc/dev->doc/styl')
      const doc_reused = await evalJs(`
        window.__navMenu === document.getElementById("NavMenu") &&
        window.__docView === document.querySelector(".DocSide .View") &&
        window.__docView.contains(document.querySelector(".DocSide .MenuItem.A"))
      `)
      assert(doc_reused, label + ' expected navigation and viewport reuse')

      // Doc -> Blog index
      await navClick(evalJs, '/zh/blog')
      assertNoHtmlReload('doc->blog')
      await assertMatchesSsr('/zh/blog', 'doc->blog')
      assert(
        await evalJs(
          '!window.__docView.isConnected && !!document.querySelector("#BlogSide .View #BlogTimeline")'
        ),
        label + ' expected a separate timeline viewport'
      )

      await evalJs(`document.querySelector('.TagFilter .Val').click(),
        document.querySelector('.TagFilter [data-val="math"]').click()`)
      const filtered = `[...document.querySelectorAll('#BlogSide .TlCard')].filter(a=>a.getClientRects().length).map(a=>a.pathname)`
      assert(
        (await evalJs(filtered)).join() === '/zh/blog/2026/markdown',
        label + ' blog tag selection'
      )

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
      assert(
        (await evalJs(filtered)).join() === '/zh/blog/2026/markdown',
        label + ' blog filter lost on navigation'
      )
      await switchLanguage(evalJs, 'en', '/en/blog/2026/markdown')
      assert(
        (await evalJs(filtered)).join() === '/en/blog/2026/markdown',
        label + ' stale blog filter on language change'
      )
      await evalJs(`document.querySelector('.TagFilter .Val').click(),
        document.querySelector('.TagFilter [data-val=""]').click()`)
      assert((await evalJs(filtered)).length > 1, label + ' filter reset')
      await switchLanguage(evalJs, 'zh', '/zh/blog/2026/markdown')
      await assertMatchesSsr('/zh/blog/2026/markdown', 'blog->markdown')
      const blog_reused = await evalJs(
        'window.__blogSide === document.getElementById("BlogSide")'
      )
      assert(blog_reused, label + ' expected #BlogSide reused in place')

      // Verify blog post #NavL: desktop keeps NavList; mobile replaces the site menu with Back
      const blog_nav_expr =
          '(() => {' +
          'const b = document.querySelector("#NavL a.Back.Mob");' +
          'const l = document.querySelector("#NavMenu .NavList");' +
          'const m = document.querySelector("#NavMenu");' +
          'return [b ? getComputedStyle(b).display : "missing", l ? getComputedStyle(l).display : "missing", m ? getComputedStyle(m).display : "missing", Boolean(document.querySelector(".BlogBack"))];' +
          '})()',
        blog_desk_nav = await evalJs(blog_nav_expr)
      assert(
        blog_desk_nav[0] === 'none' &&
          blog_desk_nav[1] !== 'none' &&
          blog_desk_nav[2] !== 'none' &&
          blog_desk_nav[3] === false,
        label + ' blog desktop #NavL mismatch: ' + JSON.stringify(blog_desk_nav)
      )

      await resize(390, 844)
      const blog_mob_nav = await evalJs(blog_nav_expr)
      assert(
        blog_mob_nav[0] !== 'none' && blog_mob_nav[2] === 'none',
        label + ' blog mobile #NavL mismatch: ' + JSON.stringify(blog_mob_nav)
      )
      await clickAndWait(evalJs, '#NavL a.Back.Mob', '/zh/blog')
      assertNoHtmlReload('blog/markdown->blog(mob-back)')
      await resize(1280, 800)

      // Blog -> UI catalog -> UI detail (Copy) -> Back to UI catalog
      await navClick(evalJs, '/zh/ui')
      assertNoHtmlReload('blog->ui')
      await assertMatchesSsr('/zh/ui', 'blog->ui')

      await clickAndWait(
        evalJs,
        '.CardLi a[href*="/zh/ui/Copy"]',
        '/zh/ui/Copy'
      )
      assertNoHtmlReload('ui->ui/Copy')
      await assertMatchesSsr('/zh/ui/Copy', 'ui->ui/Copy')
      await waitFor(
        evalJs,
        'Boolean(document.querySelector("#InstallMount .Tab"))',
        'Copy installation tabs'
      )
      const detail_nav = `(() => {
        const visible = Array.from(document.querySelectorAll('#NavL a, #NavL button'))
          .filter(el => el.offsetWidth)
        return visible.length === 1 && visible[0].matches('a.Back') &&
          ['.SearchBtn', '.I18nBtn', '.LinkMenuBtn'].every(selector =>
            document.querySelector('#NavR ' + selector)?.offsetWidth > 0
          ) && !document.querySelector('#NavR .DirectoryBtn')
      })()`
      assert(await evalJs(detail_nav), label + ' desktop component navigation')
      await resize(390, 844)
      assert(await evalJs(detail_nav), label + ' mobile component navigation')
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

      await clickAndWait(evalJs, '#NavL a.Back', '/zh/ui')
      assertNoHtmlReload('ui/Copy->ui')
      await assertMatchesSsr('/zh/ui', 'ui/Copy->ui')

      // UI detail (Bar) -> slow route -> verify .Bar.Show & history back/forward
      await clickAndWait(evalJs, '.CardLi a[href*="/zh/ui/Bar"]', '/zh/ui/Bar')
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
      await linkClick(evalJs, '/zh/about')
      await waitFor(
        evalJs,
        'Boolean(window.releaseFetch) && document.querySelectorAll(".Bar.Show").length === 1',
        'one progress bar'
      )
      await evalJs('window.releaseFetch()')
      await routeWait(evalJs, '/zh/about')
      await waitFor(
        evalJs,
        '!document.querySelector(".Bar")',
        'progress bar removal'
      )
      assertNoHtmlReload('ui/Bar->about(slow)')
      await assertMatchesSsr('/zh/about', 'ui/Bar->about(slow)')

      await evalJs('(history.back(), true)')
      await routeWait(evalJs, '/zh/ui/Bar')
      await evalJs('(history.forward(), true)')
      await routeWait(evalJs, '/zh/about')

      const math_ok = await evalJs(
        'Boolean(document.querySelector("math") && document.head.querySelector("style[data-webc-math]"))'
      )
      assert(math_ok, label + ' lazy math style not injected on /zh/about CSR')
      console.log(
        '  [ok] CSR diff equality, zero HTML reload, in-place reuse, slow Bar, & history back/forward'
      )

      await switchLanguage(evalJs, 'en', '/en/about')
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
        en_snap[S_NAV].some(
          ([, , text], i) => text !== ssr_map.get('/zh/about')[S_NAV][i][2]
        ),
        label +
          ' nav did not translate to en: ' +
          JSON.stringify(en_snap[S_NAV])
      )
      assert(
        await evalJs(`document.querySelector('link[rel="canonical"]').href.endsWith('/en/about') &&
          document.querySelector('link[type="text/markdown"]').href.endsWith('/en/about.md')`),
        label + ' stale canonical or Markdown URL after language switch'
      )
      console.log('  [ok] Live language switch zh -> en')

      // Pass 4: In-place 404 via invalid internal link -> click Home -> back to normal page
      statsClear()
      await linkClick(evalJs, '/en/definitely-not-exist')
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

      assert(
        await evalJs(`!document.querySelector('link[rel="canonical"]') &&
          document.querySelector('meta[name="robots"]').content === 'noindex'`),
        label + ' 404 metadata mismatch'
      )
      await clickAndWait(evalJs, '#Http404Host a.Btn.Main', '/en')
      const home_after_404 = await evalJs(SNAP_EXPR)
      assert(
        !home_after_404[S_404],
        label + ' failed to leave 404 back to home'
      )
      assert(
        home_after_404[S_PATH] === '/en',
        label + ' 404 home target mismatch: ' + home_after_404[S_PATH]
      )
      console.log('  [ok] In-place 404 & smooth recovery to home')

      // Pass 5: Direct 404 HTML access -> live lang switch (including RTL) -> smooth recovery to home
      await nav(base_url + '/en/missing-direct-url')
      await ready()
      const direct_404 = await evalJs(SNAP_EXPR)
      assert(direct_404[S_404], label + ' direct 404 missing #Http404Host')
      assert(
        direct_404[S_LANG] === 'en',
        label + ' direct 404 lang mismatch: ' + direct_404[S_LANG]
      )
      for (const [next_lang, want_dir] of [
        ['zh', 'ltr'],
        ['ar', 'rtl'],
        ['en', 'ltr']
      ]) {
        await evalJs('document.querySelector("#NavR .I18nBtn").click()')
        const opt =
          'document.querySelector(".Box .LangBtn[lang=' + next_lang + ']")'
        await waitFor(evalJs, 'Boolean(' + opt + ')', '404 lang ' + next_lang)
        await evalJs(opt + '.click()')
        await waitFor(
          evalJs,
          'document.documentElement.lang === ' +
            JSON.stringify(next_lang) +
            ' && document.documentElement.dir === ' +
            JSON.stringify(want_dir) +
            ' && document.querySelector("#Http404Host a.Btn.Main")?.getAttribute("href") === ' +
            JSON.stringify('/' + next_lang) +
            ' && document.querySelector("#NavL a.NavLink")?.getAttribute("href") === ' +
            JSON.stringify('/' + next_lang),
          '404 live switch to ' + next_lang
        )
        assert(
          await evalJs(`(() => {
            const host = document.querySelector('#Http404Host'),
              home = host.querySelector('a.Btn').getBoundingClientRect(),
              title = host.querySelector('h1').getBoundingClientRect()
            return home.width > 0 && home.left === title.left && home.right === title.right
          })()`),
          label + ' 404 home button and title misaligned in ' + next_lang
        )
      }
      await clickAndWait(evalJs, '#Http404Host a.Btn.Main', '/en')
      assert(
        !(await evalJs(SNAP_EXPR))[S_404],
        label + ' direct 404 failed to navigate home'
      )
      console.log(
        '  [ok] Direct 404 HTML language detection, RTL switch & recovery'
      )
    } finally {
      await pageClose()
    }
  },
  offlineCheck = async (cwd, pageOpen) => {
    const { out_dir } = await siteBuild(cwd)
        .setMode('app')
        .setWriteHistory(false)
        .setOut('dist/offline')
        .build(),
      [nav, run, resize, stats, , close] = await pageOpen(390, 844)
    try {
      await nav(pathToFileURL(join(out_dir, 'index.html')).href + '#/zh/blog')
      await waitFor(
        run,
        'Boolean(document.querySelector("#BlogTimeline .TlCard"))',
        'offline initial render'
      )
      await run('document.querySelector("#NavMenu .NavMenuBtn").click()')
      await waitFor(
        run,
        'Boolean(document.querySelector(".NavDrawer a"))',
        'offline navigation'
      )
      await run(`document.querySelector('.NavDrawer a[href="/zh/ui"]').click()`)
      await waitFor(
        run,
        'location.hash === "#/zh/ui" && Boolean(document.querySelector(".CardLi .Card"))',
        'offline catalog'
      )
      await resize(1280, 800)
      await run('history.back()')
      await waitFor(
        run,
        'location.hash === "#/zh/blog" && Boolean(document.querySelector("#BlogTimeline .TlCard"))',
        'offline back'
      )
      await run('location.hash = "#/zh/ui/Captcha"')
      await captchaReady(run)
      const [errors, requests, failed] = stats()
      assert(
        !errors.length &&
          !failed.length &&
          !requests.some(([url]) => url.startsWith('http')),
        'offline app requested external resources or failed ' +
          JSON.stringify([errors, failed])
      )
      console.log(
        '  [ok] Offline file, navigation, desktop history and captcha worker'
      )
    } finally {
      await close()
    }
  },
  main = async () => {
    using project = mkdtempDisposableSync(join(ROOT_DIR, '.cache-ui-e2e-'))
    const cwd = project.path
    siteCopy(cwd)
    await using stack = new AsyncDisposableStack()
    stack.defer(signalGuard(() => stack.disposeAsync()))
    const [pageOpen, cdpClose] = await cdpLaunch()
    stack.defer(cdpClose)
    await offlineCheck(cwd, pageOpen)
    const prod_res = await siteBuild(cwd)
      .setSuffix('')
      .setWriteHistory(false)
      .setPreview(true)
      .setPort(0)
      .build()
    stack.defer(() => prod_res?.server?.stop(true))
    await suiteRun(
      'PROD(extensionless-hash)',
      'http://127.0.0.1:' + prod_res.server.port,
      pageOpen
    )

    const dev_srv = await devCmd({
      cwd,
      port: 0,
      host: '127.0.0.1'
    })
    stack.defer(() => dev_srv?.web?.server?.close())
    await suiteRun('DEV', dev_srv.web.urls[0].replace(/\/$/, ''), pageOpen)

    console.log('\n[E2E] ALL PASSED')
  }

await main()

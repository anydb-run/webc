import { afterEach, describe, expect, test } from 'bun:test'
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import read from '@1-/read'
import addCmd from '../pkg/cli/src/cmd/add.js'
import dlCmd from '../pkg/cli/src/cmd/dl.js'
import pubCmd from '../pkg/cli/src/cmd/pub.js'
import { i18nReset } from '../pkg/i18n/src/state.js'

const makeDom = () => {
    const nodeMake = (tag) => {
        const listener_map = new Map(),
          words = () => (el.className || '').split(/\s+/).filter(Boolean),
          el = {
            tagName: tag.toUpperCase(),
            className: '',
            textContent: '',
            style: {},
            attrs: new Map(),
            children: [],
            parentNode: null,
            ownerDocument: null,
            rel: '',
            href: '',
            classList: {
              toggle: (cls, force) => {
                const set = new Set(words()),
                  on = force === undefined ? !set.has(cls) : Boolean(force)
                if (on) set.add(cls)
                else set.delete(cls)
                el.className = [...set].join(' ')
                return on
              }
            },
            append: (...child_li) => {
              for (let i = 0; i < child_li.length; ++i) {
                child_li[i].parentNode = el
                child_li[i].ownerDocument = doc
                el.children.push(child_li[i])
              }
            },
            insertBefore: (child, ref) => {
              child.parentNode = el
              child.ownerDocument = doc
              const idx = ref ? el.children.indexOf(ref) : -1
              if (idx === -1) el.children.push(child)
              else el.children.splice(idx, 0, child)
            },
            removeChild: (child) => {
              const idx = el.children.indexOf(child)
              if (idx !== -1) {
                el.children.splice(idx, 1)
                child.parentNode = null
              }
            },
            remove: () => el.parentNode?.removeChild(el),
            replaceChildren: (...child_li) => {
              for (const child of [...el.children]) el.removeChild(child)
              el.append(...child_li)
            },
            setAttribute: (k, v) => el.attrs.set(k, v),
            removeAttribute: (k) => el.attrs.delete(k),
            addEventListener: (evt, fn, opt) => {
              if (!listener_map.has(evt)) listener_map.set(evt, new Set())
              listener_map.get(evt).add(fn)
              opt?.signal?.addEventListener?.(
                'abort',
                () => listener_map.get(evt)?.delete(fn),
                { once: true }
              )
            },
            removeEventListener: (evt, fn) => listener_map.get(evt)?.delete(fn),
            emit: (evt, evt_obj = {}) => {
              const fn_set = listener_map.get(evt)
              if (!fn_set) return
              for (const fn of fn_set) fn(evt_obj)
            }
          }
        return el
      },
      head = nodeMake('head'),
      body = nodeMake('body'),
      doc = {
        head,
        body,
        createElement: nodeMake
      }
    head.ownerDocument = doc
    body.ownerDocument = doc
    return doc
  },
  waitTick = () => new Promise((done) => setTimeout(done, 15))

afterEach(() => {
  i18nReset()
  delete globalThis.document
  delete globalThis[Symbol.for('webc:i18n')]
  delete globalThis[Symbol.for('webc:css')]
})

describe('2-step build (dl -> pub) and zero-npm webc add', () => {
  test('dlCmd builds readable zero-npm components and pubCmd builds CDN package purely from dl_dir', async () => {
    const tmp = mkdtempSync(join(tmpdir(), 'webc-dl-pub-'))
    try {
      const dl_dir = join(tmp, 'dl'),
        pub_dir = join(tmp, 'pub'),
        dl_res = await dlCmd({
          cwd: process.cwd(),
          out: dl_dir,
          from_lang: 'zh'
        })

      expect(dl_res.comp_li).toEqual([
        'Back',
        'Badge',
        'Bg',
        'Box',
        'Btn',
        'Card',
        'CmdTab',
        'Code',
        'Copy',
        'DocGrid',
        'H1',
        'I18n',
        'Lg',
        'Md',
        'Menu',
        'Nav',
        'NavMenu',
        'O',
        'Pop',
        'Scroll',
        'Search',
        'Select',
        'Side',
        'Tab',
        'Timeline',
        'Toast',
        'Toc',
        'key',
        'lazyMount',
        'link',
        'markdown',
        'math',
        'outTap',
        'pjax',
        'route',
        'rx',
        'scrollHide',
        'scrollSpy',
        'store'
      ])
      expect(existsSync(join(dl_dir, 'Copy/_.js'))).toBe(true)
      expect(existsSync(join(dl_dir, 'Copy/_.css'))).toBe(true)
      expect(existsSync(join(dl_dir, 'Menu/_.js'))).toBe(true)
      expect(existsSync(join(dl_dir, 'Menu/_.css'))).toBe(true)
      expect(existsSync(join(dl_dir, 'Toc/_.js'))).toBe(true)
      expect(existsSync(join(dl_dir, 'Timeline/_.js'))).toBe(true)
      expect(existsSync(join(dl_dir, 'Timeline/svg/archive.svg'))).toBe(true)
      expect(existsSync(join(dl_dir, 'CmdTab/_.js'))).toBe(true)
      expect(existsSync(join(dl_dir, 'Badge/_.css'))).toBe(true)
      expect(existsSync(join(dl_dir, 'DocGrid/_.css'))).toBe(true)
      expect(existsSync(join(dl_dir, 'scrollHide/_.js'))).toBe(true)
      expect(existsSync(join(dl_dir, 'scrollHide/_.css'))).toBe(false)
      expect(existsSync(join(dl_dir, 'scrollSpy/_.js'))).toBe(true)
      expect(existsSync(join(dl_dir, 'scrollSpy/_.css'))).toBe(false)
      expect(existsSync(join(dl_dir, 'lazyMount/_.js'))).toBe(true)
      expect(existsSync(join(dl_dir, 'lazyMount/_.css'))).toBe(false)
      expect(existsSync(join(dl_dir, 'rx/_.js'))).toBe(true)
      expect(existsSync(join(dl_dir, 'rx/_.css'))).toBe(false)
      expect(existsSync(join(dl_dir, 'route/_.js'))).toBe(true)
      expect(existsSync(join(dl_dir, 'route/_.css'))).toBe(false)
      expect(existsSync(join(dl_dir, 'Copy/i18n/zh.js'))).toBe(true)
      expect(existsSync(join(dl_dir, 'Copy/i18n/en.js'))).toBe(true)
      expect(existsSync(join(dl_dir, 'Scroll/cursor/grab.svg'))).toBe(true)
      expect(existsSync(join(dl_dir, 'math/font/math.woff2'))).toBe(true)
      expect(existsSync(join(dl_dir, 'markdown/_.js'))).toBe(true)
      expect(existsSync(join(dl_dir, '_/web.js'))).toBe(true)
      expect(existsSync(join(dl_dir, '_/i18n.js'))).toBe(true)
      expect(existsSync(join(dl_dir, '_/css.js'))).toBe(true)

      const copy_dl_src = await read(join(dl_dir, 'Copy/_.js'))
      expect(copy_dl_src).toContain('../_/web.js')
      expect(copy_dl_src).toContain('../_/i18n.js')
      expect(copy_dl_src).toContain('cssLoad')

      const pub_res = await pubCmd({
        dl_dir,
        cwd: tmp,
        out: pub_dir,
        name: '@webc.site/ui',
        version: '0.2.0'
      })
      expect(pub_res.comp_li).toEqual(dl_res.comp_li)
      expect(existsSync(join(pub_dir, 'dl/manifest.json'))).toBe(true)
      expect(existsSync(join(pub_dir, 'Copy.js'))).toBe(true)
      expect(existsSync(join(pub_dir, 'Menu.js'))).toBe(true)
      expect(existsSync(join(pub_dir, 'Toc.js'))).toBe(true)
      expect(existsSync(join(pub_dir, 'Timeline.js'))).toBe(true)
      expect(existsSync(join(pub_dir, 'CmdTab.js'))).toBe(true)
      expect(existsSync(join(pub_dir, 'Badge.js'))).toBe(true)
      expect(existsSync(join(pub_dir, 'DocGrid.js'))).toBe(true)
      expect(existsSync(join(pub_dir, 'scrollHide.js'))).toBe(true)
      expect(existsSync(join(pub_dir, 'scrollSpy.js'))).toBe(true)
      expect(existsSync(join(pub_dir, 'lazyMount.js'))).toBe(true)
      expect(existsSync(join(pub_dir, 'rx.js'))).toBe(true)
      expect(existsSync(join(pub_dir, 'route.js'))).toBe(true)
      expect(existsSync(join(pub_dir, 'math.js'))).toBe(true)
      expect(existsSync(join(pub_dir, 'markdown.js'))).toBe(true)
      expect(existsSync(join(pub_dir, 'font/math.woff2'))).toBe(true)
      expect(existsSync(join(pub_dir, 'i18n/Copy/zh.js'))).toBe(true)

      const md_pub_src = await read(join(pub_dir, 'markdown.js'))
      expect(md_pub_src).toContain('./math.js')
      expect(md_pub_src).not.toContain('../math/_.js')
      expect(existsSync(join(pub_dir, 'i18n/Copy/en.js'))).toBe(true)
      expect(readdirSync(join(pub_dir, 'svg')).length).toBeGreaterThan(0)

      const pub_pkg = JSON.parse(await read(join(pub_dir, 'package.json')))
      expect(pub_pkg.name).toBe('@webc.site/ui')
      expect(pub_pkg.version).toBe('0.2.0')

      const copy_pub_src = await read(join(pub_dir, 'Copy.js'))
      expect(copy_pub_src).not.toContain('cssLoad')
      expect(copy_pub_src).toContain('./_/css.js')
      expect(copy_pub_src).toContain('./i18n/Copy/')

      // Execute built Step 2 URL component (Copy.js) live without npm or bundler
      const doc = makeDom()
      globalThis.document = doc
      const { default: CopyPub } = await import(
          pathToFileURL(join(pub_dir, 'Copy.js')).href
        ),
        { langSet } = await import(
          pathToFileURL(join(pub_dir, '_/i18n.js')).href
        ),
        un = CopyPub(doc.body, () => 'https://webc.site')

      await waitTick()
      const pop = doc.body.children[0].children[0],
        btn = pop.children[0].children[0],
        tip = pop.children[1].children[0]
      expect(tip.textContent).toBe('复制')
      expect(btn.attrs.get('aria-label')).toBe('复制')
      expect(
        doc.head.children.some(
          (el) => el.tagName === 'STYLE' && el.textContent.includes('.Copy')
        )
      ).toBe(true)

      langSet('en')
      await waitTick()
      expect(tip.textContent).toBe('Copy')
      expect(btn.attrs.get('aria-label')).toBe('Copy')
      un()
    } finally {
      rmSync(tmp, { recursive: true, force: true })
    }
  })

  test('addCmd downloads zero-npm components from local dl_dir and HTTP CDN mirror with cache.csv edit protection', async () => {
    const tmp = mkdtempSync(join(tmpdir(), 'webc-add-'))
    let server = null
    try {
      const pub_dir = join(tmp, 'pub'),
        dl_res = await dlCmd({ cwd: process.cwd(), out: join(tmp, 'dl') })
      await pubCmd({
        dl_dir: dl_res.out_dir,
        cwd: tmp,
        out: pub_dir,
        name: '@webc.site/ui',
        version: '0.2.0'
      })

      // 1. Install I18n from local dl_dir with --lang zh filter
      const local_app = join(tmp, 'local-app'),
        res_local = await addCmd({
          comp_li: ['I18n'],
          cwd: local_app,
          from: dl_res.out_dir,
          out: 'src/ui',
          lang_li: ['zh']
        })
      expect(res_local.comp_li).toEqual(['Box', 'Btn', 'I18n', 'Lg', 'Scroll'])
      expect(existsSync(join(local_app, 'package.json'))).toBe(false)
      expect(existsSync(join(local_app, 'src/ui/I18n/i18n/zh.js'))).toBe(true)
      expect(existsSync(join(local_app, 'src/ui/I18n/i18n/en.js'))).toBe(false)
      expect(existsSync(join(local_app, 'src/ui/Scroll/cursor/grab.svg'))).toBe(
        true
      )

      // Execute downloaded standalone I18n/_.js directly
      const doc = makeDom()
      globalThis.document = doc
      const { default: I18nInstalled } = await import(
          pathToFileURL(join(local_app, 'src/ui/I18n/_.js')).href
        ),
        un_i18n = I18nInstalled(doc.body, ['zh', 'en'])
      await waitTick()
      expect(
        doc.head.children.some(
          (el) => el.tagName === 'LINK' && el.href.endsWith('/I18n/_.css')
        )
      ).toBe(true)
      un_i18n()

      // 2. Serve pub_dir over HTTP and test npm CDN download + cache.csv + edit protection
      server = Bun.serve({
        port: 0,
        fetch(req) {
          const { pathname } = new URL(req.url),
            prefix = '/npm/@webc.site/ui',
            ver_prefix = '/npm/@webc.site/ui@0.2.0/'
          if (pathname === prefix + '/package.json') {
            return Response.json(
              JSON.parse(readFileSync(join(pub_dir, 'package.json'), 'utf8'))
            )
          }
          if (pathname.startsWith(ver_prefix)) {
            const rel = pathname.slice(ver_prefix.length),
              full = join(pub_dir, rel)
            if (existsSync(full)) return new Response(Bun.file(full))
          }
          return new Response('Not Found', { status: 404 })
        }
      })

      const http_app = join(tmp, 'http-app'),
        base_url = 'http://127.0.0.1:' + server.port,
        cdnFetch = (url, init) => {
          const parsed = new URL(url)
          return fetch(base_url + parsed.pathname, init)
        },
        res_cdn = await addCmd({
          comp_li: ['Copy'],
          cwd: http_app,
          out: 'ui',
          fetchFn: cdnFetch,
          cdn_li: ['mock.cdn']
        })
      expect(res_cdn.comp_li).toEqual(['Btn', 'Copy', 'Lg', 'Pop'])
      expect(existsSync(join(http_app, 'ui/cache.csv'))).toBe(true)
      expect(existsSync(join(http_app, 'ui/Copy/i18n/en.js'))).toBe(true)

      // Rerun without edits: all files skipped
      const res_skip = await addCmd({
        comp_li: ['Copy'],
        cwd: http_app,
        out: 'ui',
        fetchFn: cdnFetch,
        cdn_li: ['mock.cdn']
      })
      expect(res_skip.written_li).toEqual([])
      expect(res_skip.skipped_li.length).toBeGreaterThan(0)

      // Edit Copy/_.css locally: protected in kept_li until --force
      writeFileSync(join(http_app, 'ui/Copy/_.css'), '.Copy{color:blue}\n')
      const res_kept = await addCmd({
        comp_li: ['Copy'],
        cwd: http_app,
        out: 'ui',
        fetchFn: cdnFetch,
        cdn_li: ['mock.cdn']
      })
      expect(res_kept.kept_li).toEqual(['Copy/_.css'])
      expect(readFileSync(join(http_app, 'ui/Copy/_.css'), 'utf8')).toBe(
        '.Copy{color:blue}\n'
      )

      // Overwrite with force: true
      const res_force = await addCmd({
        comp_li: ['Copy'],
        cwd: http_app,
        out: 'ui',
        force: true,
        fetchFn: cdnFetch,
        cdn_li: ['mock.cdn']
      })
      expect(res_force.written_li).toContain('Copy/_.css')

      // Direct Stage-2 URL install (<origin>/Copy.js -> auto resolves dl/)
      const direct_app = join(tmp, 'direct-app'),
        res_url = await addCmd({
          comp_li: [base_url + '/npm/@webc.site/ui@0.2.0/Copy.js'],
          cwd: direct_app,
          out: 'ui'
        })
      expect(res_url.comp_li).toEqual(['Btn', 'Copy', 'Lg', 'Pop'])
      expect(existsSync(join(direct_app, 'ui/Copy/_.js'))).toBe(true)
    } finally {
      server?.stop(true)
      rmSync(tmp, { recursive: true, force: true })
    }
  })
})

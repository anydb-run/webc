import { afterEach, describe, expect, test } from 'bun:test'
import { existsSync, mkdtempSync, readdirSync, rmSync } from 'node:fs'
import { join, resolve } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import devCmd from '../pkg/cli/src/cmd/dev.js'
import siteCmd from '../pkg/cli/src/cmd/site.js'
import { RELOAD_PATH, pluginLynxReload } from '../pkg/rsbuild/src/lynxReload.js'
import {
  briefFromMd,
  docRead,
  lsBuild,
  siteCompScan
} from '../pkg/rsbuild/src/site.js'

const ROOT_DIR = resolve(import.meta.dirname, '..'),
  PKG_WEB = join(ROOT_DIR, 'pkg', 'web', 'src', 'dom.js'),
  makeDomShim = () => {
    const makeNode = (tag) => {
      const el = {
        tagName: tag.toUpperCase(),
        className: '',
        textContent: '',
        style: {},
        attrs: new Map(),
        children: [],
        parentNode: null,
        append: (...child_li) => {
          for (const child of child_li) {
            child.parentNode = el
            el.children.push(child)
          }
        },
        removeChild: (child) => {
          const idx = el.children.indexOf(child)
          if (idx !== -1) {
            el.children.splice(idx, 1)
            child.parentNode = null
          }
        },
        setAttribute: (k, v) => el.attrs.set(k, v),
        removeAttribute: (k) => el.attrs.delete(k)
      }
      return el
    }
    return {
      createElement: (tag) => makeNode(tag),
      makeNode
    }
  }

afterEach(() => {
  delete globalThis.document
})

describe('showcase site discovery, markdown renderer, dev server, and static build', () => {
  test('siteCompScan, lsBuild, and docRead discover components and fallback gracefully', async () => {
    const ui_root = join(ROOT_DIR, 'ui'),
      comp_li = siteCompScan(ui_root)

    expect(comp_li.map((c) => c.name)).toEqual([
      'Back',
      'Bg',
      'Box',
      'Btn',
      'Card',
      'Code',
      'Copy',
      'H1',
      'I18n',
      'Lg',
      'Md',
      'Nav',
      'O',
      'Pop',
      'Scroll',
      'Search',
      'Select',
      'Tab',
      'Toast',
      'key',
      'outTap',
      'route',
      'rx',
      'scrollHide',
      'store'
    ])
    expect(
      comp_li.every((c) =>
        c.kind === 'js' ? !c.has_demo && !c.has_styl : c.has_demo && c.has_styl
      )
    ).toBe(true)

    const zh_ls = await lsBuild(ui_root, 'zh', 'zh'),
      missing_ls = await lsBuild(ui_root, 'xx', 'zh')
    expect(zh_ls.length).toBe(25)
    expect(zh_ls.find(([n]) => n === 'I18n')?.[1]).toContain('多语言')
    expect(missing_ls).toEqual(zh_ls)

    const en_doc = await docRead(join(ui_root, 'Box'), 'en', 'zh'),
      missing_doc = await docRead(join(ui_root, 'Box'), 'xx', 'zh')
    expect(briefFromMd(en_doc).length).toBeGreaterThan(0)
    expect(briefFromMd(missing_doc)).toBe(
      briefFromMd(await docRead(join(ui_root, 'Box'), 'zh', 'zh'))
    )
  })

  test('mdRender in ui/Md parses headings, lists, code blocks, and filters unsafe links', async () => {
    const dom = makeDomShim()
    globalThis.document = dom

    const tmp_dir = mkdtempSync(join(ROOT_DIR, '.cache-md-test-'))
    try {
      write(
        join(tmp_dir, 'code-stub.js'),
        'export default () => [() => {}, () => {}]\n'
      )
      const md_src = (await read(join(ROOT_DIR, 'ui', 'Md', '_.js')))
        .replace(/^import '\.\/_\.styl'\n?/m, '')
        .replaceAll("'@webc.site/web'", JSON.stringify(PKG_WEB))
        .replaceAll(
          "'../Code/_.js'",
          JSON.stringify(join(tmp_dir, 'code-stub.js'))
        )
      write(join(tmp_dir, 'md.js'), md_src)
      const { mdRender, mdSplit } = await import(join(tmp_dir, 'md.js'))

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

      expect(host.children.some((c) => c.className === 'MdH2')).toBe(true)
      expect(host.children.some((c) => c.className === 'MdUl')).toBe(true)
      expect(code_li).toEqual([['const x = 1', 'js']])

      const p_node = host.children.find((c) => c.className === 'MdP')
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

  test('siteBuild builds standalone static site with split chunks, SPA 404, ls, doc, and preview HTTP', async () => {
    const rel_out = join('.cache', 'test-site-out'),
      rel_cache = join('.cache', 'test-site-cache')
    rmSync(join(ROOT_DIR, rel_out), { recursive: true, force: true })
    rmSync(join(ROOT_DIR, rel_cache), { recursive: true, force: true })
    let res = null
    try {
      res = await siteCmd({
        cwd: ROOT_DIR,
        out: rel_out,
        cache_dir: rel_cache,
        preview: true,
        port: 0
      })

      expect(res.comp_li).toEqual([
        'Back',
        'Bg',
        'Box',
        'Btn',
        'Card',
        'Code',
        'Copy',
        'H1',
        'I18n',
        'Lg',
        'Md',
        'Nav',
        'O',
        'Pop',
        'Scroll',
        'Search',
        'Select',
        'Tab',
        'Toast',
        'key',
        'outTap',
        'route',
        'rx',
        'scrollHide',
        'store'
      ])
      expect(existsSync(join(res.out_dir, 'index.html'))).toBe(true)
      expect(existsSync(join(res.out_dir, '404.html'))).toBe(true)
      expect(existsSync(join(res.out_dir, 'ls', 'zh.json'))).toBe(true)
      expect(existsSync(join(res.out_dir, 'ls', 'en.json'))).toBe(true)
      expect(existsSync(join(res.out_dir, 'doc', 'I18n', 'zh.md'))).toBe(true)
      expect(existsSync(join(res.out_dir, 'doc', 'Scroll', 'en.md'))).toBe(true)

      const manifest_json = JSON.parse(
        await read(join(res.out_dir, 'i18n', 'manifest.json'))
      )
      expect(Object.keys(manifest_json.manifest).sort()).toEqual([
        'site',
        'ui/Back',
        'ui/Box',
        'ui/Copy',
        'ui/I18n',
        'ui/Search',
        'ui/Toast'
      ])

      const js_dir = join(res.out_dir, 'static', 'js'),
        js_files = readdirSync(js_dir, { recursive: true }).filter((f) =>
          String(f).endsWith('.js')
        ),
        bundle_txt = (
          await Promise.all(js_files.map((f) => read(join(js_dir, String(f)))))
        ).join('\n')

      expect(js_files.length > 1).toBe(true)
      expect(bundle_txt).not.toContain('$i18n(')
      expect(bundle_txt).toContain('i18nReg')

      const base_url = 'http://127.0.0.1:' + res.server.port,
        r_home = await fetch(base_url + '/'),
        r_deep = await fetch(base_url + '/I18n'),
        r_ls = await fetch(base_url + '/ls/zh.json'),
        r_doc = await fetch(base_url + '/doc/I18n/en.md'),
        r_js_doc = await fetch(base_url + '/doc/scrollHide/zh.md'),
        r_rx_doc = await fetch(base_url + '/doc/rx/zh.md'),
        r_i18n = await fetch(base_url + '/i18n/' + manifest_json.lang_map.zh)

      expect(r_home.status).toBe(200)
      expect(await r_home.text()).toContain('<script')
      expect(r_deep.status).toBe(200)
      expect(await r_deep.text()).toContain('<script')
      expect(r_ls.status).toBe(200)
      expect((await r_ls.json()).length).toBe(25)
      expect(r_doc.status).toBe(200)
      expect(await r_doc.text()).toContain('I18n(')
      expect(r_js_doc.status).toBe(200)
      expect(await r_js_doc.text()).toContain('scrollHide')
      expect(r_rx_doc.status).toBe(200)
      expect(await r_rx_doc.text()).toContain('val(')
      expect(r_i18n.status).toBe(200)
      expect(await r_i18n.text()).toContain('export default')
    } finally {
      res?.server?.stop(true)
      rmSync(join(ROOT_DIR, rel_out), { recursive: true, force: true })
      rmSync(join(ROOT_DIR, rel_cache), {
        recursive: true,
        force: true
      })
    }
  })

  test('devCmd without component starts showcase dev server serving /ls, /doc, /_i18n, and SPA fallback', async () => {
    const rel_cache = join('.cache', 'test-dev-cache')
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
        r_home = await fetch(base_url + '/', {
          headers: { Accept: 'text/html' }
        }),
        r_deep = await fetch(base_url + '/I18n', {
          headers: { Accept: 'text/html' }
        }),
        r_ls = await fetch(base_url + '/ls/zh.json'),
        r_doc = await fetch(base_url + '/doc/Copy/en.md'),
        r_nt = await fetch(base_url + '/_i18n/site/zh.js')

      expect(r_home.status).toBe(200)
      expect(await r_home.text()).toContain('<script')
      expect(r_deep.status).toBe(200)
      expect(await r_deep.text()).toContain('<script')
      expect(r_ls.status).toBe(200)
      const ls_json = await r_ls.json()
      expect(ls_json.map(([n]) => n)).toEqual([
        'Back',
        'Bg',
        'Box',
        'Btn',
        'Card',
        'Code',
        'Copy',
        'H1',
        'I18n',
        'Lg',
        'Md',
        'Nav',
        'O',
        'Pop',
        'Scroll',
        'Search',
        'Select',
        'Tab',
        'Toast',
        'key',
        'outTap',
        'route',
        'rx',
        'scrollHide',
        'store'
      ])
      expect(r_doc.status).toBe(200)
      expect(await r_doc.text()).toContain('Copy(')
      expect(r_nt.status).toBe(200)
      expect(await r_nt.text()).toContain('WebC')
    } finally {
      await srv?.web?.server?.close()
      rmSync(join(ROOT_DIR, rel_cache), {
        recursive: true,
        force: true
      })
    }
  })

  test('routeInit passes go into synchronous initial onRoute without TDZ ReferenceError', async () => {
    const { routeInit } = await import('../ui/route/_.js'),
      prev_loc = globalThis.location,
      prev_hist = globalThis.history,
      prev_add = globalThis.addEventListener,
      prev_rm = globalThis.removeEventListener,
      win_map = new Map(),
      doc_map = new Map()

    globalThis.location = { pathname: '/', origin: 'http://127.0.0.1' }
    globalThis.history = {
      pushState: (_s, _t, url) => {
        globalThis.location.pathname = url
      }
    }
    globalThis.addEventListener = (type, fn, opt) => {
      win_map.set(type, fn)
      opt?.signal?.addEventListener?.('abort', () => win_map.delete(type), {
        once: true
      })
    }
    globalThis.removeEventListener = (type, fn) => {
      if (win_map.get(type) === fn) win_map.delete(type)
    }
    globalThis.document = {
      addEventListener: (type, fn, opt) => {
        doc_map.set(type, fn)
        opt?.signal?.addEventListener?.('abort', () => doc_map.delete(type), {
          once: true
        })
      },
      removeEventListener: (type, fn) => {
        if (doc_map.get(type) === fn) doc_map.delete(type)
      }
    }

    try {
      const seen_li = []
      let init_go = null
      const [, un] = routeInit((path, go) => {
        seen_li.push([path, typeof go])
        init_go = go
      })

      expect(seen_li).toEqual([['', 'function']])
      expect(win_map.has('popstate')).toBe(true)
      expect(doc_map.has('click')).toBe(true)

      init_go('/I18n')
      expect(globalThis.location.pathname).toBe('/I18n')
      expect(seen_li).toEqual([
        ['', 'function'],
        ['I18n', 'function']
      ])

      un()
      expect(win_map.has('popstate')).toBe(false)
      expect(doc_map.has('click')).toBe(false)
    } finally {
      if (prev_loc === undefined) delete globalThis.location
      else globalThis.location = prev_loc
      if (prev_hist === undefined) delete globalThis.history
      else globalThis.history = prev_hist
      if (prev_add === undefined) delete globalThis.addEventListener
      else globalThis.addEventListener = prev_add
      if (prev_rm === undefined) delete globalThis.removeEventListener
      else globalThis.removeEventListener = prev_rm
    }
  })

  test('pluginLynxReload serves SSE endpoint and pushes reload on incremental rebuild', () => {
    const plug = pluginLynxReload(),
      mw_li = [],
      compile_done_li = []

    plug.setup({
      onBeforeStartDevServer: (cb) =>
        cb({
          server: {
            middlewares: {
              use: (fn) => mw_li.push(fn)
            }
          }
        }),
      onDevCompileDone: (cb) => compile_done_li.push(cb)
    })

    const chunk_li = [],
      close_cb_li = []
    mw_li[0](
      {
        url: RELOAD_PATH,
        on: (evt, fn) => evt === 'close' && close_cb_li.push(fn)
      },
      {
        writeHead: () => {},
        write: (s) => chunk_li.push(s)
      },
      () => {}
    )

    expect(chunk_li).toEqual(['retry: 1000\n\n'])
    compile_done_li[0]({ isFirstCompile: true })
    expect(chunk_li.length).toBe(1)

    compile_done_li[0]({
      isFirstCompile: false,
      stats: { hasErrors: () => false }
    })
    expect(chunk_li).toEqual(['retry: 1000\n\n', 'data: reload\n\n'])

    close_cb_li[0]()
    compile_done_li[0]({
      isFirstCompile: false,
      stats: { hasErrors: () => false }
    })
    expect(chunk_li.length).toBe(2)
  })
})

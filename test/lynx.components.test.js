import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  test
} from 'bun:test'
import { cpSync, existsSync, mkdtempSync, rmSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join, resolve } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import { CODE } from '@i18n.site/lang/CODE.js'
import read from '@1-/read'
import write from '@3-/write'
import { compileNt } from '../pkg/compile/src/nt.js'
import { i18nTransform } from '../pkg/compile/src/transform.js'
import { i18nApply, i18nReset, langConf } from '../pkg/i18n/src/state.js'
import { btsI18nBind, mtsI18nBind } from '../pkg/lynx/src/bridge.js'
import { MSG_I18N_LOAD } from '../pkg/lynx/src/const.js'
import { pageInit, renderFlagSet } from '../pkg/lynx/src/page.js'
import { $btn, $div, $toggle, eventDispatch } from '../pkg/lynx/src/papi.js'
import { rsbuildConf } from '../pkg/rsbuild/src/plugin.js'
import lynxCss from '../pkg/rsbuild/src/target/lynxCss.js'
import { lynxWrapCode } from '../pkg/cli/src/lib/tpl.js'

const ROOT_DIR = resolve(import.meta.dirname, '..'),
  { createRsbuild } = createRequire(
    join(ROOT_DIR, 'pkg', 'cli', 'package.json')
  )('@rsbuild/core'),
  PKG_LYNX = join(ROOT_DIR, 'pkg', 'lynx', 'src', 'papi.js'),
  PKG_LYNX_CLIP = join(ROOT_DIR, 'pkg', 'lynx', 'src', 'clip.js'),
  PKG_LYNX_SCROLL = join(ROOT_DIR, 'pkg', 'lynx', 'src', 'scroll.js'),
  PKG_I18N = join(ROOT_DIR, 'pkg', 'i18n', 'src', 'state.js'),
  tick = () => sleep(15),
  stageLynx = (code) =>
    code
      .replace(/^import '\.\/_\.styl'\n?/m, '')
      .replaceAll("'@webc.site/web/clip.js'", JSON.stringify(PKG_LYNX_CLIP))
      .replaceAll("'@webc.site/web/scroll.js'", JSON.stringify(PKG_LYNX_SCROLL))
      .replaceAll("'@webc.site/web'", JSON.stringify(PKG_LYNX))
      .replaceAll("'@webc.site/i18n'", JSON.stringify(PKG_I18N)),
  makeLynxEnv = () => {
    let next_id = 1,
      flush_count = 0
    const clip_li = [],
      nodeMake = (tag, props = {}) => ({
        id: next_id++,
        tag,
        classes: '',
        attrs: { ...props },
        style: {},
        events: new Map(),
        children: []
      }),
      page = nodeMake('page')

    globalThis.__GetElementUniqueID = (el) => el.id
    globalThis.__CreatePage = () => page
    globalThis.__CreateView = () => nodeMake('view')
    globalThis.__CreateText = () => nodeMake('text')
    globalThis.__CreateRawText = (text) => nodeMake('raw-text', { text })
    globalThis.__CreateImage = () => nodeMake('image')
    globalThis.__CreateScrollView = () => nodeMake('scroll-view')
    globalThis.__CreateElement = (tag) => nodeMake(tag)
    globalThis.__SetClasses = (el, cls) => {
      el.classes = cls
    }
    globalThis.__SetAttribute = (el, k, v) => {
      el.attrs[k] = v
    }
    globalThis.__SetInlineStyles = (el, s) => {
      if (s && typeof s === 'object') Object.assign(el.style, s)
    }
    globalThis.__AppendElement = (parent, child) => {
      parent.children.push(child)
    }
    globalThis.__InsertElementBefore = (parent, child, ref) => {
      const idx = ref ? parent.children.indexOf(ref) : -1
      if (idx === -1) parent.children.push(child)
      else parent.children.splice(idx, 0, child)
    }
    globalThis.__RemoveElement = (parent, child) => {
      const idx = parent.children.indexOf(child)
      if (idx !== -1) parent.children.splice(idx, 1)
    }
    globalThis.__AddEvent = (el, type, name, token) => {
      const key = type + ':' + name
      if (token === undefined) el.events.delete(key)
      else el.events.set(key, token)
    }
    globalThis.__FlushElementTree = () => {
      ++flush_count
    }
    globalThis.NativeModules = {
      bridge: {
        send: (ch, payload) => clip_li.push([ch, payload])
      }
    }

    return { page, clip_li, getFlushCount: () => flush_count }
  },
  hasCls = (node, cls) =>
    String(node.classes || '')
      .split(/\s+/)
      .includes(cls),
  findCls = (root, cls) => {
    const out_li = [],
      walk = (n) => {
        if (hasCls(n, cls)) out_li.push(n)
        for (const c of n.children || []) walk(c)
      }
    walk(root)
    return out_li
  },
  textOf = (root) => {
    if (root.tag === 'raw-text') return root.attrs.text ?? ''
    return (root.children || []).map(textOf).join('')
  },
  emitEvt = (node, name, evt = {}) => {
    const token = node.events.get('bindEvent:' + name)
    if (!token) return false
    eventDispatch(token, evt)
    return true
  }

const MOD_LI = [
    'Lg',
    'Bg',
    'Btn',
    'Badge',
    'DocGrid',
    'Back',
    'Box',
    'Card',
    'CmdTab',
    'Code',
    'Copy',
    'H1',
    'I18n',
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
    'rx',
    'scrollHide',
    'scrollSpy',
    'store'
  ],
  mod = {}

let tmp_dir = '',
  json_by_lang = {},
  lang_li = []

beforeAll(async () => {
  tmp_dir = mkdtempSync(join(ROOT_DIR, '.cache-lynx-test-'))
  const prod = await compileNt({
    dir_li: ['ui'],
    cwd: ROOT_DIR,
    target: 'lynx',
    mode: 'prod'
  })
  json_by_lang = Object.fromEntries(prod.asset_li.map((a) => [a.lang, a.code]))
  lang_li = prod.asset_li.map((a) => a.lang).sort()

  for (const name of MOD_LI) {
    const src_dir = join(ROOT_DIR, 'ui', name),
      dst_dir = join(tmp_dir, name)
    cpSync(src_dir, dst_dir, {
      recursive: true,
      filter: (p) => !p.includes('/demo') && !p.includes('/i18n')
    })
    const rel = join('ui', name, '_.js'),
      meta = prod.manifest['ui/' + name]
    let src = await read(join(ROOT_DIR, rel))
    if (meta && src.includes('$i18n')) {
      src = i18nTransform(src, rel, 'ui/' + name, meta.keys, true, meta.id).code
    }
    write(join(dst_dir, '_.js'), stageLynx(src))
  }

  for (const name of MOD_LI) {
    mod[name] = await import(join(tmp_dir, name, '_.js'))
  }
})

afterAll(() => {
  if (tmp_dir) rmSync(tmp_dir, { recursive: true, force: true })
})

afterEach(() => {
  i18nReset()
  for (const key of [
    '__GetElementUniqueID',
    '__CreatePage',
    '__CreateView',
    '__CreateText',
    '__CreateRawText',
    '__CreateImage',
    '__CreateScrollView',
    '__CreateElement',
    '__SetClasses',
    '__SetAttribute',
    '__SetInlineStyles',
    '__AppendElement',
    '__InsertElementBefore',
    '__RemoveElement',
    '__AddEvent',
    '__FlushElementTree',
    'NativeModules'
  ]) {
    delete globalThis[key]
  }
})

describe('Lynx PAPI component runtime & full bundle compatibility', () => {
  test('all cross-platform ui/ components mount, handle events, switch i18n over MTS/BTS, and unmount without Web globals', async () => {
    const prev_doc = globalThis.document,
      prev_win = globalThis.window,
      prev_ls = globalThis.localStorage

    delete globalThis.document
    delete globalThis.window
    delete globalThis.localStorage

    try {
      expect(globalThis.document).toBeUndefined()
      expect(globalThis.window).toBeUndefined()
      expect(globalThis.localStorage).toBeUndefined()

      const env = makeLynxEnv()
      renderFlagSet(true)
      pageInit(env.page)

      const mts_bus = new Map(),
        bts_bus = new Map(),
        un_mts = mtsI18nBind((type, fn) => {
          mts_bus.set(type, fn)
          return () => mts_bus.delete(type)
        }, i18nApply),
        un_bts = btsI18nBind(
          {
            onMessage: (type, fn) => {
              bts_bus.set(type, fn)
              return () => bts_bus.delete(type)
            },
            sendMessage: (type, data) => mts_bus.get(type)?.(data)
          },
          { zh: 'https://cdn.test/zh.json', en: 'https://cdn.test/en.json' },
          async (url) => ({
            json: async () =>
              JSON.parse(
                url.endsWith('en.json') ? json_by_lang.en : json_by_lang.zh
              )
          })
        ),
        btsSwitch = async (lang) => {
          await bts_bus.get(MSG_I18N_LOAD)?.({ lang })
          await tick()
        }

      langConf({
        lang_li,
        lang: 'zh',
        prod_load: async (code) => JSON.parse(json_by_lang[code])
      })

      // 1. Style primitives & pure JS utilities
      const un_lg = mod.Lg.default(),
        un_bg = mod.Bg.default(),
        un_btn = mod.Btn.default(),
        rx_sig = mod.rx.val(2),
        rx_dbl = mod.rx.calc([rx_sig], (n) => n * 2),
        rx_seen = [],
        un_rx = mod.rx.bind(rx_dbl, (v) => rx_seen.push(v))
      rx_sig[1](5)
      expect(rx_seen).toEqual([4, 10])
      expect(mod.store.storeRead('k')).toBe('')
      mod.store.storeWrite('k', 'v')
      expect(mod.outTap.onOutTap(env.page, () => {})).toBeFunction()

      const lynx_btn = $btn('Btn'),
        lynx_tog = $div('Nav Custom')
      expect(lynx_btn.tag).toBe('view')
      expect($toggle(lynx_tog, 'Hide', true)).toBe(true)
      expect(hasCls(lynx_tog, 'Custom')).toBe(true)
      expect(hasCls(lynx_tog, 'Hide')).toBe(true)
      expect($toggle(lynx_tog, 'Hide', false)).toBe(false)
      expect(lynx_tog.classes).toBe('Nav Custom')
      expect($toggle(lynx_tog, 'Active')).toBe(true)
      expect($toggle(lynx_tog, 'Active')).toBe(false)

      // 2. Copy + Pop + NativeModules clipboard + MTS/BTS i18n
      const un_copy = mod.Copy.default(env.page, () => 'https://webc.site')
      renderFlagSet(false)
      await tick()
      const copy_btn = findCls(env.page, 'BtnIco')[0],
        copy_tip = findCls(env.page, 'PopTip')[0],
        copy_pop = findCls(env.page, 'Pop')[0]
      expect(copy_btn.attrs['aria-label']).toBe('复制')
      expect(textOf(copy_tip)).toBe('复制')
      expect(emitEvt(copy_btn, 'tap')).toBe(true)
      expect(env.clip_li).toEqual([['clipboard:write', 'https://webc.site']])
      expect(hasCls(copy_pop, 'A')).toBe(true)
      expect(hasCls(copy_pop, 'Done')).toBe(true)
      expect(textOf(copy_tip)).toBe('复制成功')

      await btsSwitch('en')
      expect(copy_btn.attrs['aria-label']).toBe('Copy')
      expect(textOf(copy_tip)).toBe('Copy successful')
      await btsSwitch('zh')

      // 3. Back & Box & Toast
      let back_count = 0
      const un_back = mod.Back.default(env.page, '/home', () => ++back_count)
      await tick()
      const back_el = findCls(env.page, 'Back')[0]
      expect(back_el.attrs['aria-label']).toBe('返回')
      expect(emitEvt(back_el, 'tap')).toBe(true)
      expect(back_count).toBe(1)

      let box_closed = 0
      const close_box = mod.Box.default(
        () => {},
        env.page,
        'Wide',
        () => ++box_closed
      )
      await tick()
      const box_el = findCls(env.page, 'Box')[0],
        box_x = findCls(box_el, 'X')[0]
      expect(box_x.attrs['aria-label']).toBe('关闭')
      expect(emitEvt(box_x, 'tap')).toBe(true)
      expect(box_closed).toBe(1)
      close_box()

      const close_t1 = mod.Toast.toast('Lynx Toast', 0, env.page),
        close_t2 = mod.Toast.toastErr('Lynx Err', 0, env.page)
      await tick()
      expect(findCls(env.page, 'Toast').length).toBe(2)
      const toast_x = findCls(findCls(env.page, 'Toast')[0], 'X')[0]
      expect(toast_x.attrs['aria-label']).toBe('关闭')
      expect(emitEvt(toast_x, 'tap')).toBe(true)
      expect(hasCls(findCls(env.page, 'Toast')[0], 'Out')).toBe(true)
      close_t1(true)
      close_t2(true)
      expect(findCls(env.page, 'ToastStack').length).toBe(0)

      // 4. Scroll (scroll-view + inline thumb styles) & Nav + scrollHide
      const [scroll_inner, un_scroll, sync_scroll] = mod.Scroll.default(
          env.page,
          'v',
          'DemoScroll'
        ),
        scroll_root = findCls(env.page, 'DemoScroll')[0],
        scroll_view = findCls(scroll_root, 'View')[0]
      expect(scroll_view.tag).toBe('scroll-view')
      expect(scroll_view.attrs['scroll-orientation']).toBe('vertical')
      expect(scroll_view.attrs['scroll-bar-enable']).toBe(false)
      emitEvt(scroll_view, 'scroll', {
        detail: { scrollHeight: 800, clientHeight: 200, scrollTop: 120 }
      })
      const si = findCls(scroll_root, 'Si')[0]
      expect(si.style.height).toBe('50px')
      sync_scroll()

      const nav_sv = env.page.children[0],
        [, , un_nav] = mod.Nav.default(scroll_inner, nav_sv)
      emitEvt(nav_sv, 'scroll', { detail: { scrollTop: 120 } })
      expect(hasCls(findCls(scroll_inner, 'Nav')[0], 'Hide')).toBe(true)
      emitEvt(nav_sv, 'scroll', { detail: { scrollTop: 20 } })
      expect(hasCls(findCls(scroll_inner, 'Nav')[0], 'Hide')).toBe(false)

      // 5. Tab & Select & Card & H1 & O & Code & Md
      const tab_vals = [],
        [setTab, un_tab] = mod.Tab.default(
          env.page,
          [
            ['a', 'Tab A', () => () => {}],
            ['b', 'Tab B', () => () => {}]
          ],
          'a',
          (v) => tab_vals.push(v),
          'persist_ignored_in_lynx'
        )
      expect(emitEvt(findCls(env.page, 'TabBtn')[1], 'tap')).toBe(true)
      expect(tab_vals).toEqual(['b'])
      expect(hasCls(findCls(env.page, 'TabBtn')[1], 'A')).toBe(true)
      setTab('a')

      const sel_vals = [],
        {
          setOpts,
          getVal,
          unmount: un_sel
        } = mod.Select.default(env.page, ['bun', 'npx'], 'bun', (v) =>
          sel_vals.push(v)
        )
      expect(emitEvt(findCls(env.page, 'Val')[0], 'tap')).toBe(true)
      expect(hasCls(findCls(env.page, 'Select')[0], 'Open')).toBe(true)
      expect(emitEvt(findCls(env.page, 'Opt')[1], 'tap')).toBe(true)
      expect(getVal()).toBe('npx')
      expect(sel_vals).toEqual(['npx'])
      setOpts([
        ['bun', 'Bun'],
        ['deno', 'Deno']
      ])
      expect(textOf(findCls(env.page, 'ValTxt')[0])).toBe('Bun')

      const card_picks = [],
        [setCards, un_card] = mod.Card.default(
          env.page,
          [['Btn', 'Button', '/Btn']],
          (it) => card_picks.push(it[0])
        )
      setCards([
        ['Copy', 'Copy btn', '/Copy'],
        ['Pop', 'Popover', '/Pop']
      ])
      expect(emitEvt(findCls(env.page, 'Card')[1], 'tap')).toBe(true)
      expect(card_picks).toEqual(['Pop'])

      const [setTitle, setBrief, un_h1] = mod.H1.default(
          env.page,
          'Title',
          'Sub'
        ),
        [setO, un_o] = mod.O.default(env.page, 'Section'),
        [setCode, un_code] = mod.Code.default(env.page, 'const a = 1', 'js'),
        [setMd, un_md] = mod.Md.default(env.page, '# Head\n\nParagraph')
      setTitle('New')
      setBrief('Next')
      setO('Sec')
      setCode('const b = 2')
      setMd('# Head\n\n## Sub\n\nBody')
      expect(findCls(env.page, 'MdH2').length).toBe(1)

      // 6. I18n & Search interactive flows on Lynx
      const i18n_picked = [],
        un_i18n = mod.I18n.default(env.page, CODE, env.page, (c) =>
          i18n_picked.push(c)
        )
      await tick()
      expect(emitEvt(findCls(env.page, 'I18nBtn')[0], 'tap')).toBe(true)
      await tick()
      const en_lang_btn = findCls(env.page, 'LangBtn').find(
        (b) => textOf(b) === 'English'
      )
      expect(emitEvt(en_lang_btn, 'tap')).toBe(true)
      await tick()
      expect(i18n_picked).toEqual(['en'])

      const search_picked = [],
        [, un_search] = mod.Search.default(
          env.page,
          (lang) =>
            lang === 'en'
              ? [
                  ['Copy', 'Copy button', '/Copy'],
                  ['Box', 'Modal popup', '/Box']
                ]
              : [
                  ['Copy', '复制按钮', '/Copy'],
                  ['Box', '弹窗', '/Box']
                ],
          env.page,
          (it) => search_picked.push(it[0])
        )
      await tick()
      expect(emitEvt(findCls(env.page, 'SearchBtn')[0], 'tap')).toBe(true)
      await tick()
      const search_box = findCls(env.page, 'SearchBox')[0],
        search_ipt = findCls(search_box, 'SearchIpt')[0]
      expect(findCls(search_box, 'Card').length).toBe(2)
      emitEvt(search_ipt, 'input', { detail: { value: 'copy' } })
      expect(findCls(search_box, 'Card').length).toBe(1)
      expect(emitEvt(findCls(search_box, 'Card')[0], 'tap')).toBe(true)
      expect(search_picked).toEqual(['Copy'])
      expect(findCls(env.page, 'SearchBox').length).toBe(0)

      // 7. Side & NavMenu interactive drawer flows on Lynx
      let side_closed = 0
      const side = mod.Side.default(
          env.page,
          'left',
          (body) => {
            const inner = $div('SideTxt')
            body.children.push(inner)
          },
          () => ++side_closed
        ),
        side_el = findCls(env.page, 'Side')[0]
      side.open()
      expect(hasCls(side_el, 'Open')).toBe(true)
      expect(emitEvt(findCls(side_el, 'SideMask')[0], 'tap')).toBe(true)
      expect(hasCls(side_el, 'Open')).toBe(false)
      expect(side_closed).toBe(1)

      const menu_picked = [],
        [, setMenuActive, un_menu] = mod.NavMenu.default(
          env.page,
          [
            ['首页', '/zh/', true],
            ['组件', '/zh/ui/', false]
          ],
          env.page,
          (href) => menu_picked.push(href)
        )
      await tick()
      expect(emitEvt(findCls(env.page, 'NavMenuBtn')[0], 'tap')).toBe(true)
      const menu_side = findCls(env.page, 'Side')[1]
      expect(hasCls(menu_side, 'Open')).toBe(true)
      expect(emitEvt(findCls(menu_side, 'NavLink')[1], 'tap')).toBe(true)
      expect(menu_picked).toEqual(['/zh/ui/'])
      expect(hasCls(menu_side, 'Open')).toBe(false)
      setMenuActive('/zh/ui/')
      un_menu()
      side.unmount()

      // 8. Badge, DocGrid, Menu, Toc, Timeline, CmdTab, scrollSpy, and lazyMount on Lynx
      const un_badge = mod.Badge.default(),
        un_doc_grid = mod.DocGrid.default(),
        side_picked = [],
        [, setSideActive, un_side_menu] = mod.Menu.default(
          env.page,
          '文档',
          [
            ['开发', '#dev', true],
            ['样式', '#styl', false, 3]
          ],
          (href) => side_picked.push(href)
        ),
        spy_seen = [],
        spy_target = $div('Sec'),
        un_spy = mod.scrollSpy.default(
          [spy_target],
          (idx) => spy_seen.push(idx),
          env.page
        ),
        [, un_toc] = mod.Toc.default(
          env.page,
          'TOC',
          [['Intro', spy_target, 2]],
          env.page
        ),
        tl_picked = [],
        [, setTlActive, un_tl] = mod.Timeline.default(
          env.page,
          'Blog',
          [['2026', [['Release', '12-06', '/release', true, '2026-12-06']]]],
          env.page,
          (href) => tl_picked.push(href)
        ),
        [setCmdLabels, refreshCmd, un_cmd] = mod.CmdTab.default(
          env.page,
          [
            ['a', 'Online', ['cdn1', 'cdn2'], (h) => 'import ' + h, 'js'],
            ['b', 'Local', ['bun', 'npx'], (p) => p + ' add', 'sh']
          ],
          'a'
        ),
        lazy_host = $div('Lazy'),
        un_lazy = mod.lazyMount.default(lazy_host, async () => ({
          default: (h) => {
            const inner = $div('LazyOk')
            h.children.push(inner)
            return () => {}
          }
        }))
      await tick()
      expect(emitEvt(findCls(env.page, 'MenuItem')[1], 'tap')).toBe(true)
      expect(side_picked).toEqual(['#styl'])
      expect(spy_seen).toEqual([0])
      expect(emitEvt(findCls(env.page, 'TlCard')[0], 'tap')).toBe(true)
      expect(tl_picked).toEqual(['/release'])
      setSideActive('#dev')
      setTlActive('/release')
      setCmdLabels(['CDN', 'CLI'])
      refreshCmd()

      un_lazy()
      un_cmd()
      un_tl()
      un_toc()
      un_spy()
      un_side_menu()
      un_doc_grid()
      un_badge()

      // Clean unmount everything and assert empty Lynx page tree
      un_search()
      un_i18n()
      un_md()
      un_code()
      un_o()
      un_h1()
      un_card()
      un_sel()
      un_tab()
      un_nav()
      un_scroll()
      un_back()
      un_copy()
      un_rx()
      rx_dbl[1]()
      un_btn()
      un_bg()
      un_lg()
      un_mts()
      un_bts()

      expect(env.page.children.length).toBe(0)
      expect(env.getFlushCount() > 0).toBe(true)
      expect(globalThis.document).toBeUndefined()
    } finally {
      if (prev_doc === undefined) delete globalThis.document
      else globalThis.document = prev_doc
      if (prev_win === undefined) delete globalThis.window
      else globalThis.window = prev_win
      if (prev_ls === undefined) delete globalThis.localStorage
      else globalThis.localStorage = prev_ls
    }
  })

  test('full-component Lynx bundle builds cleanly and preserves all functional state CSS selectors', async () => {
    const tmp_entry = mkdtempSync(join(ROOT_DIR, '.cache-lynx-all-entry-')),
      rel_out = join('.cache', 'test-lynx-all'),
      abs_out = join(ROOT_DIR, rel_out)

    rmSync(abs_out, { recursive: true, force: true })
    try {
      const prod = await compileNt({
          dir_li: ['ui'],
          cwd: ROOT_DIR,
          target: 'lynx',
          mode: 'prod'
        }),
        lang_li = prod.asset_li.map((a) => a.lang).sort(),
        lang_map = Object.fromEntries(
          lang_li.map((l) => [l, '/' + l + '.json'])
        ),
        agg_imports = MOD_LI.map(
          (name, idx) =>
            'import * as m' +
            idx +
            ' from ' +
            JSON.stringify(join(ROOT_DIR, 'ui', name, '_.js'))
        ).join('\n'),
        agg_file = join(tmp_entry, 'all.js'),
        wrap_file = join(tmp_entry, 'wrap.js')

      write(
        agg_file,
        agg_imports +
          '\nexport default () => { void [' +
          MOD_LI.map((_, i) => 'm' + i).join(', ') +
          '] }\n'
      )
      write(wrap_file, lynxWrapCode(agg_file, lang_li, 'zh', lang_map))

      const lynx_conf = await rsbuildConf({
          cwd: ROOT_DIR,
          target: 'lynx',
          entry: { main: wrap_file },
          out_dir: rel_out,
          from_lang: 'zh',
          is_prod: true,
          manifest: prod.manifest
        }),
        rsbuild = await createRsbuild({ rsbuildConfig: lynx_conf }),
        res = await rsbuild.build(),
        json = res.stats.toJson({ errors: true, warnings: true }),
        warn_li = (json.warnings || []).map((w) => String(w.message || w)),
        bundle_path = join(abs_out, 'lynx', 'main.lynx.bundle')

      expect(json.errors || []).toEqual([])
      expect(existsSync(bundle_path)).toBe(true)
      expect(statSync(bundle_path).size > 0).toBe(true)

      const dropped_state_selectors = warn_li.filter(
        (msg) =>
          msg.includes('Unsupported selector') &&
          /\.(A|Open|Hide|Out|Done|Err|Main|Drag)\b/.test(msg)
      )
      expect(dropped_state_selectors).toEqual([])
      expect(warn_li).toEqual([])
    } finally {
      rmSync(tmp_entry, { recursive: true, force: true })
      rmSync(abs_out, { recursive: true, force: true })
    }
  })

  test('dev-mode Copy demo Lynx build emits zero errors and zero CSS warnings', async () => {
    const tmp_entry = mkdtempSync(join(ROOT_DIR, '.cache-lynx-copy-dev-')),
      rel_out = join('.cache', 'test-lynx-copy-dev'),
      abs_out = join(ROOT_DIR, rel_out)

    rmSync(abs_out, { recursive: true, force: true })
    try {
      const wrap_file = join(tmp_entry, 'wrap.js')
      write(
        wrap_file,
        lynxWrapCode(
          join(ROOT_DIR, 'ui', 'Copy', 'demo', '_.js'),
          ['zh'],
          'zh',
          {}
        )
      )
      const conf = await rsbuildConf({
          cwd: ROOT_DIR,
          target: 'lynx',
          entry: { main: wrap_file },
          out_dir: rel_out,
          from_lang: 'zh',
          is_prod: false
        }),
        rsbuild = await createRsbuild({ rsbuildConfig: conf }),
        res = await rsbuild.build(),
        json = res.stats.toJson({ errors: true, warnings: true }),
        warn_li = (json.warnings || []).map((w) => String(w.message || w))

      expect(json.errors || []).toEqual([])
      expect(warn_li).toEqual([])
      const bundle_text = await Bun.file(
        join(abs_out, 'lynx', 'main.lynx.bundle')
      ).text()
      expect(bundle_text.includes('data:image/png;base64,')).toBe(true)
      expect(bundle_text.includes('data:image/svg+xml;base64,')).toBe(false)
    } finally {
      rmSync(tmp_entry, { recursive: true, force: true })
      rmSync(abs_out, { recursive: true, force: true })
    }
  })

  test('lynxCss expands inset, strips Web-only CSS, converts SVGs, and rsbuildConf validates targets', async () => {
    const plug = lynxCss(
        (svg_path) => 'data:image/png;base64,MOCK:' + svg_path
      ),
      removed_decl_li = [],
      removed_rule_li = [],
      inset_out_li = [],
      bg_out_li = [],
      makeInset = (value) => {
        const list = []
        inset_out_li.push(list)
        return {
          prop: 'inset',
          value,
          cloneBefore: (item) => list.push([item.prop, item.value]),
          remove: () => list.push('removed')
        }
      },
      bg_decl = {
        prop: 'background',
        value: "url('./svg/copy.svg') center / 16px no-repeat",
        cloneBefore: (item) => bg_out_li.push([item.prop, item.value]),
        remove: () => bg_out_li.push('removed')
      },
      bg_img_decl = {
        prop: 'background-image',
        value: "url('./svg/copy.svg')",
        source: { input: { file: join(ROOT_DIR, 'ui/Copy/_.styl') } }
      },
      rule_hover = {
        selectors: ['.Pop:focus-within>.PopTip', '.Pop:hover>.PopTip'],
        nodes: [{ prop: 'opacity' }],
        remove: () => removed_rule_li.push('hover')
      },
      rule_focus_only = {
        selectors: ['.Search>.SearchHead:focus-within'],
        nodes: [{ prop: 'border-color' }],
        remove: () => removed_rule_li.push('focus')
      },
      rule_kf = {
        selectors: ['100%'],
        nodes: [],
        parent: { type: 'atrule', name: 'keyframes' },
        remove: () => removed_rule_li.push('kf')
      },
      rule_empty = {
        selectors: ['.BackdropOnly'],
        nodes: [],
        remove: () => removed_rule_li.push('empty')
      }

    const display_inline = {
        prop: 'display',
        value: 'inline-flex',
        remove: () => removed_decl_li.push('display')
      },
      display_block = {
        prop: 'display',
        value: 'block',
        remove: () => removed_decl_li.push('display-block')
      }
    plug.Declaration(display_inline)
    plug.Declaration(display_block)
    plug.Declaration(bg_decl)
    plug.Declaration(bg_img_decl)
    plug.Declaration(makeInset('0'))
    plug.Declaration(makeInset('50% calc(100% + 6px) auto'))
    plug.Declaration({
      prop: '-webkit-mask-image',
      remove: () => removed_decl_li.push('-webkit-mask-image')
    })
    plug.Declaration({
      prop: 'backdrop-filter',
      remove: () => removed_decl_li.push('backdrop-filter')
    })
    plug.Declaration({
      prop: 'opacity',
      remove: () => removed_decl_li.push('opacity')
    })
    plug.Rule(rule_hover)
    plug.Rule(rule_focus_only)
    plug.RuleExit(rule_kf)
    plug.RuleExit(rule_empty)

    expect(display_inline.value).toBe('flex')
    expect(display_block.value).toBe('flex')
    expect(bg_out_li).toEqual([
      ['background-image', "url('./svg/copy.svg')"],
      ['background-position', 'center'],
      ['background-size', '16px 16px'],
      ['background-repeat', 'no-repeat'],
      'removed'
    ])
    expect(bg_img_decl.value).toBe(
      'url("data:image/png;base64,MOCK:' +
        join(ROOT_DIR, 'ui/Copy/svg/copy.svg') +
        '")'
    )

    expect(inset_out_li[0]).toEqual([
      ['top', '0'],
      ['right', '0'],
      ['bottom', '0'],
      ['left', '0'],
      'removed'
    ])
    expect(inset_out_li[1]).toEqual([
      ['top', '50%'],
      ['right', 'calc(100% + 6px)'],
      ['bottom', 'auto'],
      ['left', 'calc(100% + 6px)'],
      'removed'
    ])
    expect(removed_decl_li).toEqual(['-webkit-mask-image', 'backdrop-filter'])
    expect(rule_hover.selectors).toEqual(['.Pop:hover>.PopTip'])
    expect(removed_rule_li).toEqual(['focus', 'empty'])

    let err_target
    try {
      await rsbuildConf({ target: 'unknown', entry: { main: 'x.js' } })
    } catch (e) {
      err_target = e
    }
    expect(err_target?.[0]).toBe(12)
  })
})

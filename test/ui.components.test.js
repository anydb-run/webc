import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  test
} from 'bun:test'
import { cpSync, mkdtempSync, rmSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import read from '@1-/read'
import write from '@3-/write'
import { CODE } from '@i18n.site/lang/CODE.js'
import { compileNt } from '../pkg/compile/src/nt.js'
import { i18nTransform } from '../pkg/compile/src/transform.js'
import { compScan, walkFiles } from '../pkg/compile/src/scan.js'
import { stylCompile } from '../pkg/rsbuild/src/stylCheck.js'
import { i18nReset, langConf, langSet } from '../pkg/i18n/src/state.js'
import {
  $btn,
  $clear,
  $div,
  $esc,
  $find,
  $get,
  $has,
  $rm,
  $toggle,
  $un
} from '../ui/dom/_.js'
import { makeDomShim } from './helper/dom.js'

const ROOT_DIR = resolve(import.meta.dirname, '..'),
  PKG_I18N = join(ROOT_DIR, 'pkg', 'i18n', 'src', 'state.js'),
  tick = () => sleep(),
  findByClass = (root, cls) => {
    const out_li = [],
      walk = (node) => {
        if ((node.className || '').split(/\s+/).includes(cls)) out_li.push(node)
        for (const child of node.children || []) walk(child)
      }
    walk(root)
    return out_li
  },
  stageCompiled = (code) =>
    code
      .replace(/^import '\.\/_\.styl'\n?/m, '')
      .replaceAll("'@webc.site/i18n'", JSON.stringify(PKG_I18N))

let tmp_dir = '',
  dict_by_lang = {},
  lang_li = [],
  Box,
  Captcha,
  captchaOpen,
  Scroll,
  I18n,
  Input,
  i18nOpen,
  toast,
  toastErr,
  Tab,
  Pop,
  Back,
  H1,
  Http404,
  O,
  Card,
  Select,
  Code,
  Md,
  Nav,
  NavMenu,
  navMenuHydrate,
  Menu,
  menuHydrate,
  Toc,
  tocHydrate,
  Timeline,
  timelineHydrate,
  CmdTab,
  style_mod_li,
  Search,
  Side,
  scrollHide,
  scrollSpy,
  spyScan,
  lazyMount,
  mdHydrate,
  rxMod,
  linkMod,
  routerMod,
  barMod

beforeAll(async () => {
  tmp_dir = mkdtempSync(join(ROOT_DIR, '.cache-ui-test-'))
  const prod = await compileNt({
    dir_li: ['ui'],
    cwd: ROOT_DIR,
    mode: 'prod'
  })
  dict_by_lang = Object.fromEntries(
    await Promise.all(
      prod.asset_li.map(async (a) => [
        a.lang,
        (
          await import(
            'data:text/javascript;base64,' +
              Buffer.from(a.code).toString('base64')
          )
        ).default
      ])
    )
  )
  lang_li = prod.asset_li.map((a) => a.lang).sort()

  for (const name of [
    'Lg',
    'Bg',
    'Btn',
    'Load',
    'Captcha',
    'Badge',
    'DocGrid',
    'Box',
    'Scroll',
    'I18n',
    'Input',
    'Toast',
    'Tab',
    'Pop',
    'Copy',
    'Back',
    'Bar',
    'H1',
    'Http404',
    'O',
    'Card',
    'Select',
    'TagFilter',
    'Code',
    'CmdTab',
    'Md',
    'Menu',
    'Nav',
    'NavMenu',
    'Search',
    'Side',
    'Timeline',
    'Toc',
    'dom',
    'key',
    'lazyMount',
    'link',
    'markdown',
    'math',
    'outTap',
    'router',
    'rx',
    'scrollHide',
    'scrollSpy',
    'store'
  ]) {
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
    write(join(dst_dir, '_.js'), stageCompiled(src))
  }

  Box = (await import(join(tmp_dir, 'Box', '_.js'))).default
  const cap_mod = await import(join(tmp_dir, 'Captcha', '_.js'))
  Captcha = cap_mod.default
  captchaOpen = cap_mod.captchaOpen
  Scroll = (await import(join(tmp_dir, 'Scroll', '_.js'))).default
  const i18n_mod = await import(join(tmp_dir, 'I18n', '_.js'))
  I18n = i18n_mod.default
  i18nOpen = i18n_mod.i18nOpen
  Input = (await import(join(tmp_dir, 'Input', '_.js'))).default
  const toast_mod = await import(join(tmp_dir, 'Toast', '_.js'))
  toast = toast_mod.toast
  toastErr = toast_mod.toastErr
  Tab = (await import(join(tmp_dir, 'Tab', '_.js'))).default
  Pop = (await import(join(tmp_dir, 'Pop', '_.js'))).default
  Back = (await import(join(tmp_dir, 'Back', '_.js'))).default
  H1 = (await import(join(tmp_dir, 'H1', '_.js'))).default
  Http404 = (await import(join(tmp_dir, 'Http404', '_.js'))).default
  O = (await import(join(tmp_dir, 'O', '_.js'))).default
  Card = (await import(join(tmp_dir, 'Card', '_.js'))).default
  Select = (await import(join(tmp_dir, 'Select', '_.js'))).default
  Code = (await import(join(tmp_dir, 'Code', '_.js'))).default
  const md_mod = await import(join(tmp_dir, 'Md', '_.js'))
  Md = md_mod.default
  mdHydrate = md_mod.mdHydrate
  style_mod_li = await Promise.all(
    ['Lg', 'Bg', 'Btn', 'Badge', 'DocGrid', 'Load'].map(
      (n) => import(join(tmp_dir, n, '_.js'))
    )
  )
  const menu_mod = await import(join(tmp_dir, 'Menu', '_.js'))
  Menu = menu_mod.default
  menuHydrate = menu_mod.menuHydrate
  const toc_mod = await import(join(tmp_dir, 'Toc', '_.js'))
  Toc = toc_mod.default
  tocHydrate = toc_mod.tocHydrate
  const tl_mod = await import(join(tmp_dir, 'Timeline', '_.js'))
  Timeline = tl_mod.default
  timelineHydrate = tl_mod.timelineHydrate
  CmdTab = (await import(join(tmp_dir, 'CmdTab', '_.js'))).default
  Nav = (await import(join(tmp_dir, 'Nav', '_.js'))).default
  const nav_menu_mod = await import(join(tmp_dir, 'NavMenu', '_.js'))
  NavMenu = nav_menu_mod.default
  navMenuHydrate = nav_menu_mod.navMenuHydrate
  Search = (await import(join(tmp_dir, 'Search', '_.js'))).default
  Side = (await import(join(tmp_dir, 'Side', '_.js'))).default
  scrollHide = (await import(join(tmp_dir, 'scrollHide', '_.js'))).default
  const spy_mod = await import(join(tmp_dir, 'scrollSpy', '_.js'))
  scrollSpy = spy_mod.default
  spyScan = spy_mod.spyScan
  lazyMount = (await import(join(tmp_dir, 'lazyMount', '_.js'))).default
  rxMod = await import(join(tmp_dir, 'rx', '_.js'))
  linkMod = await import(join(tmp_dir, 'link', '_.js'))
  routerMod = await import(join(tmp_dir, 'router', '_.js'))
  barMod = await import(join(tmp_dir, 'Bar', '_.js'))
})

afterAll(() => {
  if (tmp_dir) rmSync(tmp_dir, { recursive: true, force: true })
})

afterEach(() => {
  i18nReset()
  delete globalThis.document
  delete globalThis.CSS
})

describe('ui/Box, ui/Scroll, and ui/I18n components', () => {
  test('ui/Box renders modal card, updates localized close label, and handles mask/X/Esc close', async () => {
    const dom = makeDomShim()
    globalThis.document = dom

    langConf({
      lang_li,
      lang: 'zh',
      lang_map: { zh: 'zh.js', en: 'en.js' },
      prod_load: async (code) => dict_by_lang[code]
    })

    let child_cleaned = 0,
      closed_count = 0
    const close = Box(
      (card) => {
        const msg = dom.makeNode('div')
        card.appendChild(msg)
        return () => {
          ++child_cleaned
        }
      },
      null,
      {
        cls: 'Wide',
        onClose: () => {
          ++closed_count
        }
      }
    )

    await tick()
    const box_li = findByClass(dom.body, 'Box')
    expect(box_li.length).toBe(1)
    expect(box_li[0].classList.contains('Wide')).toBe(true)

    const x_btn = findByClass(box_li[0], 'X')[0]
    expect(x_btn.getAttribute('title')).toBe('关闭')
    expect(x_btn.getAttribute('aria-label')).toBe('关闭')

    langSet('en')
    await tick()
    expect(x_btn.getAttribute('title')).toBe('Close')

    const inp = dom.makeNode('input')
    dom.body.emit('keyup', { key: 'Escape', keyCode: 27, target: inp })
    expect(inp.blurred).toBe(true)
    expect(closed_count).toBe(0)

    dom.body.emit('keyup', { key: 'Escape', keyCode: 27, target: dom.body })
    expect(closed_count).toBe(1)
    expect(child_cleaned).toBe(1)
    expect(findByClass(dom.body, 'Box').length).toBe(0)

    // Idempotent second close
    close()
    expect(closed_count).toBe(1)

    // Non-closable modal ignores mask/Esc and omits .X
    const close_locked = Box(() => {}, dom.body, { closable: false })
    const locked_box = findByClass(dom.body, 'Box')[0]
    expect(findByClass(locked_box, 'X').length).toBe(0)
    findByClass(locked_box, 'Mask')[0].emit('click')
    expect(findByClass(dom.body, 'Box').length).toBe(1)
    close_locked()
    expect(findByClass(dom.body, 'Box').length).toBe(0)
  })

  test('ui/Scroll drives vertical and horizontal virtual scrollbars on Web', async () => {
    const dom = makeDomShim()
    globalThis.document = dom
    globalThis.CSS = { supports: () => true }

    const host = dom.makeNode('div'),
      [inner, sync, unmount] = Scroll(host)

    const root = findByClass(host, 'Scroll')[0],
      view = findByClass(root, 'View')[0]

    // When content fits viewport, bar stays detached
    view.clientHeight = 200
    inner.scrollHeight = 150
    sync()
    expect(findByClass(root, 'Bar').length).toBe(0)

    // Overflow activates bar and sizes thumb proportionally: max(16, round(200*200/800)) = 50
    inner.scrollHeight = 800
    sync()
    const bar = findByClass(root, 'Bar')[0],
      si = findByClass(bar, 'Si')[0]
    expect(bar.parentNode).toBe(root)
    expect(si.style.height).toBe('50px')
    expect(si.style.top).toBe('3px')

    // Scrolling updates thumb position and reveals bar
    view.scrollTop = 300
    view.emit('scroll')
    expect(bar.style.opacity).toBe('1')
    expect(si.style.top).toBe('75px')

    // Dragging thumb adjusts scrollTop and cleans drag classes on pointerup
    si.clientHeight = 50
    let stop_called = false
    si.emit('pointerdown', {
      clientY: 75,
      pointerId: 1,
      stopPropagation: () => {
        stop_called = true
      }
    })
    expect(stop_called).toBe(true)
    expect(bar.classList.contains('Drag')).toBe(true)
    expect(dom.body.classList.contains('ScrollDrag')).toBe(true)

    dom.body.emit('pointermove', { clientY: 147 })
    expect(view.scrollTop).toBe(600)

    dom.body.emit('pointerup', {})
    expect(bar.classList.contains('Drag')).toBe(false)
    expect(dom.body.classList.contains('ScrollDrag')).toBe(false)

    // Track click jumps scrollTop
    bar.rect = { top: 0, left: 0, width: 13, height: 200 }
    bar.emit('pointerdown', { clientY: 28, pointerId: 2 })
    dom.body.emit('pointerup', {})
    expect(view.scrollTop).toBe(0)

    unmount()
    expect(host.children.length).toBe(0)

    // Horizontal scrollbar sanity check
    const h_host = dom.makeNode('div'),
      [h_inner, h_sync, h_unmount] = Scroll(h_host, { axis: 'h' }),
      h_root = findByClass(h_host, 'Scroll')[0],
      h_view = findByClass(h_root, 'View')[0]

    h_view.clientWidth = 200
    h_inner.scrollWidth = 1000
    h_sync()
    const h_si = findByClass(h_root, 'Si')[0]
    expect(h_si.style.width).toBe('40px')
    h_view.scrollLeft = 400
    h_view.emit('scroll')
    expect(h_si.style.left).toBe('80px')
    h_unmount()
  })

  test('ui/I18n opens @i18n.site/lang list inside Box + Scroll and switches active language live', async () => {
    const dom = makeDomShim()
    globalThis.document = dom
    globalThis.CSS = { supports: () => true }

    langConf({
      lang_li,
      lang: 'zh',
      lang_map: { zh: 'zh.js', en: 'en.js' },
      prod_load: async (code) => dict_by_lang[code]
    })

    const host = dom.makeNode('div'),
      picked_li = [],
      unmount = I18n(host, CODE, dom.body, {
        onPick: (code) => picked_li.push(code)
      })

    await tick()
    const trigger = findByClass(host, 'I18nBtn')[0]
    expect(trigger.getAttribute('aria-label')).toBe('语言')

    // Click trigger button to open Box modal with Scroll virtual scrollbar + all @i18n.site/lang entries
    trigger.emit('click')
    await tick()

    const box = findByClass(dom.body, 'Box')[0]
    expect(box.classList.contains('Wide')).toBe(true)
    expect(findByClass(box, 'Title')[0].textContent).toBe('请选择您的语言')

    const scroll_root = findByClass(box, 'Scroll')[0],
      scroll_view = findByClass(scroll_root, 'View')[0],
      scroll_inner = findByClass(scroll_root, 'Inner')[0]

    expect(scroll_root.classList.contains('List')).toBe(true)
    // Simulate bounded modal height overflow and scroll to attach & reveal virtual scrollbar
    scroll_view.clientHeight = 260
    scroll_inner.scrollHeight = 960
    scroll_view.emit('scroll')
    scroll_view.scrollTop = 120
    scroll_view.emit('scroll')
    const scroll_bar = findByClass(scroll_root, 'Bar')[0]
    expect(scroll_bar.parentNode).toBe(scroll_root)
    expect(scroll_bar.style.opacity).toBe('1')

    const lang_btn_li = findByClass(box, 'LangBtn')
    expect(lang_btn_li.length).toBe(CODE.length)
    expect(CODE.length > 80).toBe(true)

    const zh_btn = lang_btn_li.find((b) => b.textContent === '简体中文'),
      en_btn = lang_btn_li.find((b) => b.textContent === 'English')
    expect(zh_btn.classList.contains('Main')).toBe(true)
    expect(en_btn.classList.contains('Main')).toBe(false)

    // Pick English -> updates active language, fires callback, closes Box, updates trigger aria-label
    en_btn.emit('click')
    await tick()
    expect(picked_li).toEqual(['en'])
    expect(findByClass(dom.body, 'Box').length).toBe(0)
    expect(trigger.getAttribute('aria-label')).toBe('Language')

    // Direct i18nOpen call highlights newly active 'en' button
    const close_direct = i18nOpen(dom.body, CODE)
    await tick()
    const box2 = findByClass(dom.body, 'Box')[0],
      en_btn2 = findByClass(box2, 'LangBtn').find(
        (b) => b.textContent === 'English'
      )
    expect(en_btn2.classList.contains('Main')).toBe(true)

    close_direct()
    unmount()
    expect(host.children.length).toBe(0)
  })

  test('ui/Toast stacks notifications, localizes close label, and cleans up empty stack', async () => {
    const dom = makeDomShim()
    globalThis.document = dom

    langConf({
      lang_li,
      lang: 'zh',
      lang_map: { zh: 'zh.js', en: 'en.js' },
      prod_load: async (code) => dict_by_lang[code]
    })

    const c1 = toast('Hello Toast', { timeout_s: 0 }),
      c2 = toastErr('Error Toast', { timeout_s: 0 })

    await tick()
    const stack_li = findByClass(dom.body, 'ToastStack'),
      item_li = findByClass(dom.body, 'Toast')
    expect(stack_li.length).toBe(1)
    expect(item_li.length).toBe(2)
    expect(item_li[1].classList.contains('Err')).toBe(true)

    const x_li = findByClass(dom.body, 'X')
    expect(x_li[0].getAttribute('title')).toBe('关闭')

    langSet('en')
    await tick()
    expect(x_li[0].getAttribute('title')).toBe('Close')

    x_li[0].emit('click')
    expect(item_li[0].classList.contains('Out')).toBe(true)
    await sleep(280)
    expect(findByClass(dom.body, 'Toast').length).toBe(1)

    // Auto-dismiss timeout applies exit animation then cleans remaining toast + stack
    let timed_clean = 0
    toast(
      () => () => {
        ++timed_clean
      },
      { timeout_s: 0.01 }
    )
    c2()
    await sleep(30)
    for (const rem of findByClass(dom.body, 'Toast')) {
      expect(rem.classList.contains('Out')).toBe(true)
    }
    await sleep(260)
    expect(timed_clean).toBe(1)
    expect(findByClass(dom.body, 'ToastStack').length).toBe(0)

    const c3 = toast('Immediate', { timeout_s: 0 })
    c3(true)
    expect(findByClass(dom.body, 'ToastStack').length).toBe(0)
    c1()
  })

  test('ui/Tab switches panels, persists in localStorage, and cleans up on unmount', () => {
    const dom = makeDomShim(),
      store = new Map()
    globalThis.document = dom
    globalThis.localStorage = {
      getItem: (k) => store.get(k) ?? null,
      setItem: (k, v) => store.set(k, v)
    }

    try {
      store.set('test_tab_key', 'two')
      const host = dom.makeNode('div'),
        changed_li = []
      let unmounted_panel = 0

      const [setVal, setTabLabels, unmount] = Tab(
        host,
        [
          ['one', 'One', () => () => ++unmounted_panel],
          ['two', 'Two', () => {}]
        ],
        {
          active_val: 'one',
          onChange: (v) => changed_li.push(v),
          store_key: 'test_tab_key'
        }
      )

      const btn_li = findByClass(host, 'TabBtn'),
        panel_li = findByClass(host, 'Panel')
      expect(btn_li[1].classList.contains('A')).toBe(true)
      expect(panel_li[1].classList.contains('A')).toBe(true)

      setTabLabels(['First', 'Second'])
      expect(btn_li[0].textContent).toBe('First')
      expect(btn_li[1].textContent).toBe('Second')
      setTabLabels([['one', 'Uno']])
      expect(btn_li[0].textContent).toBe('Uno')

      btn_li[0].emit('click')
      expect(btn_li[0].classList.contains('A')).toBe(true)
      expect(panel_li[0].classList.contains('A')).toBe(true)
      expect(store.get('test_tab_key')).toBe('one')
      expect(changed_li).toEqual(['one'])

      setVal('two')
      expect(store.get('test_tab_key')).toBe('two')
      expect(changed_li).toEqual(['one', 'two'])

      unmount()
      expect(unmounted_panel).toBe(1)
      expect(host.children.length).toBe(0)
    } finally {
      delete globalThis.localStorage
    }
  })

  test('ui/Pop, ui/Back, ui/H1, ui/O, ui/Card, ui/Select, ui/Code, ui/Md, and ui/Nav work and clean up', async () => {
    const dom = makeDomShim()
    globalThis.document = dom

    langConf({
      lang_li,
      lang: 'zh',
      lang_map: { zh: 'zh.js', en: 'en.js' },
      prod_load: async (code) => dict_by_lang[code]
    })

    const host = dom.makeNode('div'),
      [setPop, un_pop] = Pop(
        host,
        (t) => {
          t.textContent = 'Trigger'
        },
        (p) => {
          p.textContent = 'Tip'
        },
        { pos: 'bottom' }
      )
    const pop_el = findByClass(host, 'Pop')[0]
    expect(pop_el.classList.contains('Bottom')).toBe(true)
    setPop(true, 'Done')
    expect(pop_el.classList.contains('A')).toBe(true)
    expect(pop_el.classList.contains('Done')).toBe(true)

    let back_taps = 0
    const un_back = Back(host, { href: '/home', onTap: () => ++back_taps })
    await tick()
    const back_el = findByClass(host, 'Back')[0]
    expect(back_el.getAttribute('aria-label')).toBe('返回')
    back_el.emit('click', { preventDefault: () => {} })
    expect(back_taps).toBe(1)

    const [setTitle, setBrief, un_h1] = H1(host, {
      title: 'WebC',
      brief: 'Intro'
    })
    expect(host.children.some((c) => c.className === 'H1')).toBe(true)
    setTitle('Updated')
    setBrief('Brief')
    expect(findByClass(host, 'Brief')[0].textContent).toBe('Brief')

    const [setO, un_o] = O(host, {
      title: 'Sec',
      rightRender: (extra) => {
        extra.textContent = 'R'
      }
    })
    setO('Section')
    expect(findByClass(host, 'O')[0].children[0].textContent).toBe('Section')

    const picked_li = [],
      [setCards, setCardActive, un_card] = Card(
        host,
        [['Box', 'Modal', '/Box']],
        { onPick: (item) => picked_li.push(item[0]) }
      )
    setCards([
      ['Copy', 'Copy btn', '/Copy'],
      ['Tab', 'Tab view', '/Tab']
    ])
    setCardActive(1)
    let card_li = findByClass(host, 'Card')
    expect(card_li.length).toBe(2)
    expect(card_li[1].classList.contains('A')).toBe(true)
    setCards([
      ['Copy2', 'Copy btn 2', '/Copy'],
      ['Tab2', 'Tab view 2', '/Tab']
    ])
    card_li = findByClass(host, 'Card')
    expect(card_li[1].classList.contains('A')).toBe(true)
    card_li[0].emit('click', { preventDefault: () => {} })
    expect(picked_li).toEqual(['Copy2'])

    const sel_changes = []
    const {
      setVal,
      getVal,
      setOpts,
      unmount: un_sel
    } = Select(host, ['bun', 'npx', 'deno'], {
      val: 'bun',
      onChange: (v) => sel_changes.push(v)
    })
    expect(getVal()).toBe('bun')
    const sel_el = findByClass(host, 'Select')[0],
      sel_trig = findByClass(sel_el, 'Val')[0],
      sel_opt_li = findByClass(sel_el, 'Opt')
    sel_trig.emit('click', { stopPropagation: () => {} })
    expect(sel_el.classList.contains('Open')).toBe(true)
    sel_opt_li[1].emit('click', { stopPropagation: () => {} })
    expect(sel_el.classList.contains('Open')).toBe(false)
    expect(getVal()).toBe('npx')
    setVal('deno', true)
    expect(getVal()).toBe('deno')
    expect(sel_changes).toEqual(['npx', 'deno'])
    setOpts([
      ['bun', 'Bun CLI'],
      ['deno', 'Deno CLI']
    ])
    expect(sel_trig.children[0].textContent).toBe('Deno CLI')

    const [setCode, un_code] = Code(host, 'echo 1', {
      lang: 'sh',
      inline: true
    })
    expect(findByClass(host, 'Code')[0].classList.contains('Inline')).toBe(true)
    setCode('echo 2')
    expect(findByClass(host, 'Code')[0].children[0].textContent).toBe('echo 2')

    const [setMd, un_md] = Md(host, '# H1\n\n```js\nconst a = 1\n```')
    expect(findByClass(host, 'Md')[0].children.length).toBe(1)
    setMd('# H1\n\n## Sub\n\nParagraph')
    const sub_h2 = findByClass(host, 'Md')[0].children.find(
      (c) => c.tagName === 'H2'
    )
    expect(sub_h2.children[0].textContent).toBe('Sub')
    expect(sub_h2.getAttribute('id')).toBe('sub')
    expect(findByClass(sub_h2, 'MdA')[0].getAttribute('href')).toBe('#sub')

    const scroll_view = dom.makeNode('div')
    scroll_view.scrollTop = 0
    const [nav_l, nav_r, un_nav] = Nav(host, scroll_view),
      nav_el = findByClass(host, 'Nav')[0]
    expect(nav_l.className).toBe('NavL')
    expect(nav_r.className).toBe('NavR')
    expect(nav_el.classList.contains('Hide')).toBe(false)
    expect(nav_el.classList.contains('Float')).toBe(false)
    scroll_view.scrollTop = 100
    scroll_view.emit('scroll')
    expect(nav_el.classList.contains('Hide')).toBe(true)
    expect(nav_el.classList.contains('Float')).toBe(true)
    scroll_view.scrollTop = 70
    scroll_view.emit('scroll')
    expect(nav_el.classList.contains('Hide')).toBe(false)
    expect(nav_el.classList.contains('Float')).toBe(true)
    scroll_view.scrollTop = 20
    scroll_view.emit('scroll')
    expect(nav_el.classList.contains('Hide')).toBe(false)
    expect(nav_el.classList.contains('Float')).toBe(false)

    un_nav()
    un_md()
    un_code()
    un_sel()
    un_card()
    un_o()
    un_h1()
    un_back()
    un_pop()
    expect(host.children.length).toBe(0)

    // Verify ui/scrollHide anti-jitter delta, offset threshold, float state, and cleanup
    const sh_states = [],
      sh_view = dom.makeNode('div')
    sh_view.scrollTop = 0
    const un_sh = scrollHide(
      sh_view,
      (hide, floated) => sh_states.push([hide, floated]),
      { offset: 48, delta: 6 }
    )
    sh_view.scrollTop = 50
    sh_view.emit('scroll')
    expect(sh_states).toEqual([[true, true]])
    sh_view.scrollTop = 47
    sh_view.emit('scroll')
    expect(sh_states).toEqual([
      [true, true],
      [false, false]
    ])
    sh_view.scrollTop = 70
    sh_view.emit('scroll')
    sh_view.scrollTop = 67
    sh_view.emit('scroll')
    expect(sh_states).toEqual([
      [true, true],
      [false, false],
      [true, true]
    ])
    sh_view.scrollTop = 60
    sh_view.emit('scroll')
    expect(sh_states).toEqual([
      [true, true],
      [false, false],
      [true, true],
      [false, true]
    ])
    sh_view.scrollTop = 20
    sh_view.emit('scroll')
    expect(sh_states).toEqual([
      [true, true],
      [false, false],
      [true, true],
      [false, true],
      [false, false]
    ])
    un_sh()
    sh_view.scrollTop = 120
    sh_view.emit('scroll')
    expect(sh_states).toEqual([
      [true, true],
      [false, false],
      [true, true],
      [false, true],
      [false, false]
    ])

    // Mounting scrollHide when already scrolled past offset syncs float state immediately
    const mid_states = [],
      mid_view = dom.makeNode('div')
    mid_view.scrollTop = 100
    const un_mid_sh = scrollHide(
      mid_view,
      (hide, floated) => mid_states.push([hide, floated]),
      { offset: 48, delta: 6 }
    )
    expect(mid_states).toEqual([[false, true]])
    un_mid_sh()

    // Verify ui/rx reactive container
    const count = rxMod.val(1),
      doubled = rxMod.calc([count], (n) => n * 2),
      seen_rx = [],
      un_rx = rxMod.bind(doubled, (v) => seen_rx.push(v))
    count[1](3)
    un_rx()
    doubled[1]()
    expect(seen_rx).toEqual([2, 6])
  })

  test('ui/Search opens modal, filters items, refreshes live on langSet and setList, and picks result', async () => {
    const dom = makeDomShim()
    globalThis.document = dom

    langConf({
      lang_li,
      lang: 'zh',
      lang_map: { zh: 'zh.js', en: 'en.js' },
      prod_load: async (code) => dict_by_lang[code]
    })

    const host = dom.makeNode('div'),
      picked_li = [],
      [setList, un_search] = Search(
        host,
        (lang) =>
          lang === 'en'
            ? [
                ['Box', 'Modal popup', '/Box'],
                ['Copy', 'Copy icon button', '/Copy'],
                ['Tab', 'Seamless tab switcher', '/Tab']
              ]
            : [
                ['Box', '模态弹出框', '/Box'],
                ['Copy', '一键复制按钮', '/Copy'],
                ['Tab', '页签切换组件', '/Tab']
              ],
        {
          pop_dom: dom.body,
          onPick: (item) => picked_li.push(item[0])
        }
      )

    await tick()
    const trig = findByClass(host, 'SearchBtn')[0]
    expect(trig.getAttribute('aria-label')).toBe('搜索')

    trig.emit('click')
    await tick()

    const box = findByClass(dom.body, 'SearchBox')[0],
      list = findByClass(box, 'CardLi')[0],
      ipt = findByClass(box, 'SearchIpt')[0]
    expect(findByClass(list, 'Card').length).toBe(3)
    expect(findByClass(list, 'Card')[1].children[1].textContent).toBe(
      '一键复制按钮'
    )

    // Switching language while modal is open reloads list reactively
    langSet('en')
    await tick()
    expect(findByClass(list, 'Card')[1].children[1].textContent).toBe(
      'Copy icon button'
    )

    // Pushing new source via setList updates open modal immediately
    setList([
      ['Box', 'Pushed Modal', '/Box'],
      ['Copy', 'Pushed Copy', '/Copy']
    ])
    await tick()
    expect(findByClass(list, 'Card').length).toBe(2)
    expect(findByClass(list, 'Card')[1].children[1].textContent).toBe(
      'Pushed Copy'
    )

    ipt.value = 'copy'
    ipt.emit('input')
    expect(findByClass(list, 'Card').length).toBe(1)

    ipt.emit('keydown', { key: 'Enter', preventDefault: () => {} })
    expect(picked_li).toEqual(['Copy'])
    expect(findByClass(dom.body, 'SearchBox').length).toBe(0)

    un_search()
    expect(host.children.length).toBe(0)

    // Verify modern primitives: $btn, $toggle class preservation + boolean return, idempotent $rm, and safe store
    const btn_el = $btn('Btn Main')
    expect(btn_el.tagName).toBe('BUTTON')
    expect(btn_el.type).toBe('button')
    const tog_el = $div('Nav Custom')
    expect($toggle(tog_el, 'Hide', true)).toBe(true)
    expect(tog_el.className).toBe('Nav Custom Hide')
    expect($toggle(tog_el, 'Hide', false)).toBe(false)
    expect(tog_el.className).toBe('Nav Custom')
    expect($toggle(tog_el, 'Active')).toBe(true)
    expect($toggle(tog_el, 'Active')).toBe(false)
    $rm(host, tog_el)
    $rm(host, tog_el)

    const storeMod = await import(join(tmp_dir, 'store', '_.js')),
      prev_ls_desc = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      get: () => {
        throw new Error('SecurityError')
      }
    })
    try {
      expect(storeMod.storeRead('blocked_key')).toBe('')
      expect(() => storeMod.storeWrite('blocked_key', 'val')).not.toThrow()
    } finally {
      if (prev_ls_desc)
        Object.defineProperty(globalThis, 'localStorage', prev_ls_desc)
      else delete globalThis.localStorage
    }
  })

  test('ui/Side and ui/NavMenu support CSR, drawer open/close, active state, and progressive hydration', async () => {
    const dom = makeDomShim()
    globalThis.document = dom

    langConf({
      lang_li,
      lang: 'zh',
      lang_map: { zh: 'zh.js', en: 'en.js' },
      prod_load: async (code) => dict_by_lang[code]
    })

    // 1. ui/Side standalone drawer open, mask close, Esc close, unmount
    let closed_n = 0
    const side = Side(
        dom.body,
        (body) => {
          const item = dom.makeNode('div')
          item.textContent = 'SideItem'
          body.appendChild(item)
        },
        { side: 'right', onClose: () => ++closed_n }
      ),
      side_el = findByClass(dom.body, 'Side')[0]
    expect(side_el.classList.contains('Right')).toBe(true)
    expect(side_el.classList.contains('Open')).toBe(false)

    side.open()
    expect(side.isOpen()).toBe(true)
    expect(side_el.classList.contains('Open')).toBe(true)

    findByClass(side_el, 'SideMask')[0].emit('click')
    expect(side.isOpen()).toBe(false)
    expect(closed_n).toBe(1)

    side.open()
    dom.body.emit('keyup', { key: 'Escape' })
    expect(side.isOpen()).toBe(false)
    side.unmount()
    expect(findByClass(dom.body, 'Side').length).toBe(0)

    // 2. ui/NavMenu CSR + mobile Side drawer + setActive
    const picked = [],
      nav_host = dom.makeNode('div'),
      [, setActive, un_menu] = NavMenu(
        nav_host,
        [
          ['首页', '/zh/', true],
          ['组件', '/zh/ui/', false]
        ],
        {
          pop_dom: dom.body,
          onPick: (href) => picked.push(href)
        }
      )
    await tick()
    const links = findByClass(nav_host, 'NavLink')
    expect(links.length).toBe(2)
    expect(links[0].classList.contains('A')).toBe(true)
    expect(links[1].classList.contains('A')).toBe(false)

    setActive('/zh/ui/')
    expect(links[0].classList.contains('A')).toBe(false)
    expect(links[1].classList.contains('A')).toBe(true)

    findByClass(nav_host, 'NavMenuBtn')[0].emit('click')
    const drawer_links = findByClass(
      findByClass(dom.body, 'Side')[0],
      'NavLink'
    )
    expect(drawer_links.length).toBe(2)
    drawer_links[0].emit('click', { preventDefault: () => {} })
    expect(picked).toEqual(['/zh/'])
    expect(findByClass(dom.body, 'Side')[0].classList.contains('Open')).toBe(
      false
    )
    un_menu()
    expect(nav_host.children.length).toBe(0)

    // 3. navMenuHydrate binds existing SSG anchors without rebuilding list
    const ssg_nav = dom.makeNode('nav'),
      ssg_btn = dom.makeNode('button'),
      ssg_list = dom.makeNode('div'),
      a1 = dom.makeNode('a')
    ssg_nav.className = 'NavMenu'
    ssg_btn.className = 'BtnC NavMenuBtn'
    ssg_list.className = 'NavList'
    a1.className = 'NavLink A'
    a1.setAttribute('href', '/zh/')
    a1.textContent = '首页'
    ssg_list.appendChild(a1)
    ssg_nav.appendChild(ssg_btn)
    ssg_nav.appendChild(ssg_list)
    dom.body.appendChild(ssg_nav)

    const un_hyd = navMenuHydrate(ssg_nav, { pop_dom: dom.body })
    await tick()
    expect(ssg_btn.getAttribute('aria-label')).toBe('菜单')
    ssg_btn.emit('click')
    const hyd_drawer = findByClass(dom.body, 'Side').at(-1)
    expect(hyd_drawer.classList.contains('Open')).toBe(true)
    expect(findByClass(hyd_drawer, 'NavLink')[0].textContent).toBe('首页')
    un_hyd()
  })

  test('ui/link and ui/router intercept same-origin links, handle 404 in place, and manage lifecycle without reload', async () => {
    const prev = {
        doc: globalThis.document,
        loc: globalThis.location,
        hist: globalThis.history,
        scrollTo: globalThis.scrollTo,
        add: globalThis.addEventListener,
        rm: globalThis.removeEventListener
      },
      dom = makeDomShim(),
      html_el = dom.makeNode('html'),
      main_el = dom.makeNode('main'),
      nav_events = [],
      win_listeners = new Map()

    html_el.setAttribute('lang', 'zh')
    dom.documentElement = html_el
    dom.title = 'Dev'
    main_el.className = 'SiteMain'
    dom.body.appendChild(main_el)
    dom.querySelector = (sel) =>
      sel === 'main.SiteMain' ? main_el : sel === 'main' ? main_el : null
    dom.addEventListener = (t, fn, opt) => dom.body.addEventListener(t, fn, opt)
    dom.removeEventListener = (t, fn) => dom.body.removeEventListener(t, fn)

    const loc_obj = {
        origin: 'https://webc.site',
        hostname: 'webc.site',
        href: 'https://webc.site/zh/doc/dev.html',
        pathname: '/zh/doc/dev.html',
        search: '',
        hash: ''
      },
      push_li = []
    globalThis.document = dom
    globalThis.location = loc_obj
    globalThis.history = {
      pushState: (_s, _t, url) => {
        push_li.push(url)
        const u = new URL(url, loc_obj.origin)
        loc_obj.pathname = u.pathname
        loc_obj.search = u.search
        loc_obj.hash = u.hash
        loc_obj.href = u.href
      },
      replaceState: (_s, _t, url) => {
        const u = new URL(url, loc_obj.origin)
        loc_obj.pathname = u.pathname
        loc_obj.href = u.href
      }
    }
    globalThis.scrollTo = () => {}
    globalThis.addEventListener = (type, fn, opt) => {
      win_listeners.set(type, fn)
      opt?.signal?.addEventListener?.(
        'abort',
        () => win_listeners.delete(type),
        { once: true }
      )
    }
    globalThis.removeEventListener = (type, fn) => {
      if (win_listeners.get(type) === fn) win_listeners.delete(type)
    }

    try {
      // 1. ui/link marks external origin with _blank and intercepts internal links
      const ext_a = dom.makeNode('a'),
        int_a = dom.makeNode('a')
      ext_a.setAttribute('href', 'https://atomgit.com/anydb/webc')
      int_a.setAttribute('href', './styl.md')
      int_a.closest = (s) => (s === 'a' ? int_a : null)
      ext_a.closest = (s) => (s === 'a' ? ext_a : null)

      let prev_default = false
      expect(linkMod.selfLink(ext_a, { button: 0 })).toBe(null)
      expect(ext_a.getAttribute('target')).toBe('_blank')
      expect(ext_a.getAttribute('rel')).toBe('noopener noreferrer')

      const [picked_url, picked_same_doc, picked_hash] = linkMod.selfLink(
        int_a,
        {
          button: 0,
          preventDefault: () => {
            prev_default = true
          }
        }
      )
      expect(prev_default).toBe(true)
      expect(picked_url).toBe('/zh/doc/styl.md')
      expect(picked_same_doc).toBe(false)
      expect(picked_hash).toBe('')

      // 2. ui/router loads array payloads, triggers onStart/onSwap, handles 404 in place, and cleans up
      let starts = 0,
        stops = 0,
        mounts = 0,
        unmounts = 0
      const [go, , , un_router] = routerMod.routeInit(
        (pathname, hash) => {
          const seg = pathname.split('/').filter(Boolean)
          return [
            seg[0] || 'zh',
            seg
              .slice(1)
              .join('/')
              .replace(/\.html$/, '') || 'index',
            hash
          ]
        },
        async (lang, out) => {
          if (out === 'missing') return [routerMod.RT_NOT_FOUND, [5, '404']]
          return [
            routerMod.RT_OK,
            [2, 'Styl · WebC', '', 0, 0, lang + ':' + out]
          ]
        },
        async (page_li, is_nf) => [is_nf ? 5 : page_li[0]],
        (m, [vid], page_li) => {
          ++mounts
          m.textContent = vid === 5 ? 'NOT_FOUND' : page_li[5]
          return () => {
            ++unmounts
          }
        },
        [
          [routerMod.RT_MAIN, 'main.SiteMain'],
          [routerMod.RT_PREFETCH, false],
          [
            routerMod.RT_ON_START,
            () => {
              ++starts
              return () => {
                ++stops
              }
            }
          ],
          [
            routerMod.RT_ON_SWAP,
            (_p, _s, r, is_nf) => nav_events.push([r[0], r[1], is_nf])
          ]
        ]
      )

      await go('/en/doc/styl.html')
      expect(push_li).toEqual(['/en/doc/styl.html'])
      expect(starts).toBe(1)
      expect(stops).toBe(1)
      expect(mounts).toBe(1)
      expect(main_el.textContent).toBe('en:doc/styl')
      expect(nav_events).toEqual([['en', 'doc/styl', false]])

      await go('/en/missing.html')
      expect(unmounts).toBe(1)
      expect(mounts).toBe(2)
      expect(main_el.textContent).toBe('NOT_FOUND')
      expect(nav_events[1]).toEqual(['en', 'missing', true])

      un_router()
      expect(unmounts).toBe(2)
    } finally {
      globalThis.document = prev.doc
      globalThis.location = prev.loc
      globalThis.history = prev.hist
      globalThis.scrollTo = prev.scrollTo
      globalThis.addEventListener = prev.add
      globalThis.removeEventListener = prev.rm
    }
  })

  test('ui/Bar delays visibility for fast tasks, deduplicates concurrent starts into one bar, and makes done() idempotent', async () => {
    const dom = makeDomShim()
    globalThis.document = dom

    // 1. Fast task finishes before delay -> bar never renders
    const fast_done = barMod.barStart([[barMod.BAR_DELAY, 40]])
    await sleep(10)
    fast_done()
    fast_done()
    await sleep(50)
    expect(
      dom.body.children.filter((c) => c.className.includes('Bar')).length
    ).toBe(0)

    // 2. Concurrent slow tasks share a single Bar DOM node and stay visible until both finish
    const d1 = barMod.barStart([[barMod.BAR_DELAY, 20]]),
      d2 = barMod.barStart([[barMod.BAR_DELAY, 20]])
    await sleep(35)
    expect(
      dom.body.children.filter((c) => c.className.includes('Bar')).length
    ).toBe(1)

    d1()
    d1() // idempotent duplicate call must not finish d2
    await sleep(30)
    expect(
      dom.body.children.filter((c) => c.className.includes('Bar')).length
    ).toBe(1)

    d2()
    await sleep(540)
    expect(
      dom.body.children.filter((c) => c.className.includes('Bar')).length
    ).toBe(0)
  })

  test('ui/Menu, ui/Toc, ui/Timeline, ui/CmdTab, ui/scrollSpy, ui/lazyMount, mdHydrate, and pure-style modules work and hydrate cleanly', async () => {
    const dom = makeDomShim()
    globalThis.document = dom

    langConf({
      lang_li,
      lang: 'zh',
      lang_map: { zh: 'zh.js', en: 'en.js' },
      prod_load: async (code) => dict_by_lang[code]
    })

    for (const mod of style_mod_li) {
      expect(Object.keys(mod)).toEqual([])
    }

    // 1. scrollSpy + spyScan
    const h2_a = dom.makeNode('h2'),
      h3_b = dom.makeNode('h3'),
      article = dom.makeNode('article'),
      sv = dom.makeNode('div')
    h2_a.setAttribute('id', 'a')
    h2_a.textContent = 'Section A'
    h2_a.rect = { top: 20 }
    h3_b.setAttribute('id', 'b')
    h3_b.textContent = 'Sub B'
    h3_b.rect = { top: 240 }
    article.append(h2_a, h3_b)
    article.querySelectorAll = () => [h2_a, h3_b]
    expect(spyScan(article).map((x) => x.slice(0, 3))).toEqual([
      ['a', 'Section A', 2],
      ['b', 'Sub B', 3]
    ])

    const spy_active = [],
      un_spy = scrollSpy([h2_a, h3_b], (idx) => spy_active.push(idx), {
        scroll_view: sv,
        offset: 100
      })
    expect(spy_active).toEqual([0])
    h2_a.rect = { top: -180 }
    h3_b.rect = { top: 40 }
    sv.emit('scroll')
    expect(spy_active).toEqual([0, 1])
    un_spy()

    // 2. Menu CSR & menuHydrate
    const menu_host = dom.makeNode('div'),
      menu_picked = [],
      {
        setItems: setMenuItems,
        setActive: setMenuActive,
        setTitle: setMenuTitle,
        unmount: un_menu
      } = Menu(
        menu_host,
        'Docs',
        [
          ['Dev', '/doc/dev', true],
          ['Style', '/doc/styl', false, 3]
        ],
        { onPick: (href) => menu_picked.push(href) }
      ),
      m_items = findByClass(menu_host, 'MenuItem')
    expect(m_items.length).toBe(2)
    expect(m_items[0].classList.contains('A')).toBe(true)
    expect(m_items[1].classList.contains('L3')).toBe(true)
    setMenuTitle('Guides')
    expect(findByClass(menu_host, 'MenuHead')[0].textContent).toBe('Guides')
    setMenuTitle('')
    expect(findByClass(menu_host, 'MenuHead').length).toBe(0)
    setMenuTitle('文档')
    expect(findByClass(menu_host, 'MenuHead')[0].textContent).toBe('文档')
    m_items[1].emit('click', { preventDefault: () => {} })
    expect(menu_picked).toEqual(['/doc/styl'])
    expect(m_items[1].classList.contains('A')).toBe(true)
    setMenuItems([['Intro', '#intro', true]])
    setMenuActive(0)
    expect(findByClass(menu_host, 'MenuItem').length).toBe(1)
    un_menu()
    expect(menu_host.children.length).toBe(0)

    const hyd_menu = dom.makeNode('aside'),
      hyd_list = dom.makeNode('nav'),
      hyd_a1 = dom.makeNode('a'),
      hyd_a2 = dom.makeNode('a'),
      hyd_picks = []
    hyd_menu.className = 'Menu'
    hyd_list.className = 'MenuList'
    hyd_a1.className = 'MenuItem A'
    hyd_a1.setAttribute('href', '#one')
    hyd_a2.className = 'MenuItem'
    hyd_a2.setAttribute('href', '#two')
    hyd_list.append(hyd_a1, hyd_a2)
    hyd_menu.append(hyd_list)
    const [setHydActive, un_hyd_menu] = menuHydrate(hyd_menu, {
      onPick: (href) => hyd_picks.push(href)
    })
    hyd_a2.emit('click', { preventDefault: () => {} })
    expect(hyd_picks).toEqual(['#two'])
    expect(hyd_a2.classList.contains('A')).toBe(true)
    setHydActive('#one')
    expect(hyd_a1.classList.contains('A')).toBe(true)
    un_hyd_menu()

    // 3. Toc CSR & tocHydrate
    h2_a.rect = { top: 20 }
    h3_b.rect = { top: 240 }
    const toc_host = dom.makeNode('div'),
      [setTocSrc, setTocTitle, un_toc] = Toc(toc_host, 'TOC', article, {
        scroll_view: sv,
        offset: 100
      }),
      toc_links = findByClass(toc_host, 'MenuItem')
    expect(toc_links.length).toBe(2)
    setTocTitle('Outline')
    expect(findByClass(toc_host, 'MenuHead')[0].textContent).toBe('Outline')
    expect(toc_links[0].classList.contains('A')).toBe(true)
    h2_a.rect = { top: -150 }
    h3_b.rect = { top: 50 }
    sv.emit('scroll')
    expect(toc_links[0].classList.contains('A')).toBe(false)
    expect(toc_links[1].classList.contains('A')).toBe(true)
    setTocSrc([['Custom', h2_a, 2]])
    expect(findByClass(toc_host, 'MenuItem').length).toBe(1)
    un_toc()
    expect(toc_host.children.length).toBe(0)

    const prev_get = dom.getElementById
    dom.getElementById = (id) => (id === 'a' ? h2_a : id === 'b' ? h3_b : null)
    const static_toc = dom.makeNode('aside'),
      st_list = dom.makeNode('nav'),
      st_a1 = dom.makeNode('a'),
      st_a2 = dom.makeNode('a')
    static_toc.className = 'Menu Toc'
    st_list.className = 'MenuList'
    st_a1.className = 'MenuItem L2'
    st_a1.setAttribute('href', '#a')
    st_a2.className = 'MenuItem L3'
    st_a2.setAttribute('href', '#b')
    st_list.append(st_a1, st_a2)
    static_toc.append(st_list)
    const un_hyd_toc = tocHydrate(static_toc, {
      scroll_view: sv,
      offset: 100
    })
    expect(st_a2.classList.contains('A')).toBe(true)
    un_hyd_toc()
    dom.getElementById = prev_get

    // 4. Timeline CSR list and timelineHydrate tag dropdown
    const tl_host = dom.makeNode('div'),
      tl_picks = [],
      {
        setGroups: setTlGroups,
        setActive: setTlActive,
        setTitle: setTlTitle,
        unmount: un_tl
      } = Timeline(
        tl_host,
        'Blog',
        [
          [
            '2026',
            [
              ['Release', '12-06', '/blog/release', true, '2026-12-06'],
              ['Design', '12-02', '/blog/design', false, '2026-12-02']
            ]
          ]
        ],
        { onPick: (href) => tl_picks.push(href) }
      )
    await tick()
    setTlTitle('Updates')
    expect(findByClass(tl_host, 'TlTxt')[0].textContent).toBe('Updates')
    expect(findByClass(tl_host, 'Badge')[0].textContent).toBe('2')
    expect(findByClass(tl_host, 'TlCard').length).toBe(2)
    findByClass(tl_host, 'TlCard')[1].emit('click', {
      preventDefault: () => {}
    })
    expect(tl_picks).toEqual(['/blog/design'])
    setTlGroups([['2025', [['Init', '11-01', '/blog/init', false]]]])
    setTlActive('/blog/init')
    expect(findByClass(tl_host, 'TlCard')[0].classList.contains('A')).toBe(true)
    un_tl()
    expect(tl_host.children.length).toBe(0)

    const ssg_tl = dom.makeNode('aside'),
      ssg_host = dom.makeNode('div'),
      ssg_sel = dom.makeNode('div'),
      ssg_menu = dom.makeNode('div'),
      ssg_opt_all = dom.makeNode('button'),
      ssg_opt_tag = dom.makeNode('button'),
      ssg_yr = dom.makeNode('section'),
      ssg_card_a = dom.makeNode('a'),
      ssg_card_b = dom.makeNode('a')
    ssg_tl.className = 'Timeline'
    ssg_host.className = 'TagFilter'
    ssg_sel.className = 'Select'
    ssg_menu.className = 'SelMenu'
    ssg_opt_all.className = 'Opt A'
    ssg_opt_all.setAttribute('data-val', '')
    ssg_opt_tag.className = 'Opt'
    ssg_opt_tag.setAttribute('data-val', 'ssg')
    for (const [opt, label] of [
      [ssg_opt_all, 'All'],
      [ssg_opt_tag, 'ssg']
    ]) {
      const txt = dom.makeNode('span')
      txt.className = 'OptTxt'
      txt.textContent = label
      opt.append(txt)
    }
    ssg_menu.append(ssg_opt_all, ssg_opt_tag)
    ssg_sel.append(ssg_menu)
    ssg_host.append(ssg_sel)
    ssg_yr.className = 'TlYear'
    ssg_card_a.className = 'TlCard'
    ssg_card_a.setAttribute('data-tag', 'ssg')
    ssg_card_b.className = 'TlCard'
    ssg_card_b.setAttribute('data-tag', '')
    ssg_yr.append(ssg_card_a, ssg_card_b)
    ssg_tl.append(ssg_host, ssg_yr)
    const un_hyd_tl = timelineHydrate(ssg_tl)
    await tick()
    const live_opt_li = findByClass(ssg_tl, 'Opt')
    expect(live_opt_li.length).toBe(2)
    live_opt_li[1].emit('click', { stopPropagation: () => {} })
    expect(ssg_card_a.classList.contains('TfOff')).toBe(false)
    expect(ssg_card_b.classList.contains('TfOff')).toBe(true)
    live_opt_li[0].emit('click', { stopPropagation: () => {} })
    expect(ssg_card_b.classList.contains('TfOff')).toBe(false)
    un_hyd_tl()

    // 5. CmdTab tab switch, Select option change, store persistence, setLabels, refresh
    let cmd_suffix = '1'
    const cmd_host = dom.makeNode('div'),
      [setCmdLabels, refreshCmd, un_cmd] = CmdTab(
        cmd_host,
        [
          [
            'online',
            'Online',
            ['cdn1', 'cdn2'],
            (h) => 'import ' + h + '@' + cmd_suffix,
            'js',
            'test_cmd_cdn'
          ],
          ['local', 'Local', ['bun', 'npx'], (p) => p + ' add', 'sh']
        ],
        { active_val: 'online', store_key: 'test_cmd_tab' }
      )
    await tick()
    expect(findByClass(cmd_host, 'SelMenu').length).toBe(2)
    expect(findByClass(cmd_host, 'Code')[0].children[0].textContent).toBe(
      'import cdn1@1'
    )
    findByClass(cmd_host, 'Opt')[1].emit('click', { stopPropagation: () => {} })
    expect(findByClass(cmd_host, 'Code')[0].children[0].textContent).toBe(
      'import cdn2@1'
    )
    cmd_suffix = '2'
    refreshCmd()
    expect(findByClass(cmd_host, 'Code')[0].children[0].textContent).toBe(
      'import cdn2@2'
    )
    setCmdLabels(['在线', '本地'])
    expect(findByClass(cmd_host, 'CmdLbl')[0].textContent).toBe('在线')
    un_cmd()
    expect(cmd_host.children.length).toBe(0)

    // 6. lazyMount shows .LoadBox > .Load while loading, retries on failure, mounts and cleans up
    let attempts = 0,
      lazy_cleaned = 0,
      releaseLoad = null
    const lazy_host = dom.makeNode('div'),
      un_lazy = lazyMount(
        lazy_host,
        () =>
          new Promise((resolve, reject) => {
            ++attempts
            releaseLoad = () => {
              if (attempts === 1) {
                reject(new Error('net'))
                return
              }
              resolve({
                default: (h) => {
                  const box = dom.makeNode('div')
                  box.textContent = 'Mounted!'
                  h.append(box)
                  return () => {
                    ++lazy_cleaned
                  }
                }
              })
            }
          }),
        { errTextGet: () => 'Retry me' }
      )
    expect(findByClass(lazy_host, 'LoadBox').length).toBe(1)
    expect(findByClass(lazy_host, 'Load').length).toBe(1)
    releaseLoad()
    await tick()
    expect(findByClass(lazy_host, 'LoadBox').length).toBe(0)
    const retry_btn = findByClass(lazy_host, 'LoadErr')[0]
    expect(retry_btn.textContent).toBe('Retry me')
    retry_btn.emit('click')
    expect(findByClass(lazy_host, 'LoadBox').length).toBe(1)
    releaseLoad()
    await tick()
    expect(findByClass(lazy_host, 'LoadBox').length).toBe(0)
    expect(lazy_host.children[0].textContent).toBe('Mounted!')
    un_lazy()
    expect(lazy_cleaned).toBe(1)
    expect(lazy_host.children.length).toBe(0)

    // 7. mdHydrate attaches Copy button onto pre.MdCode and hover-only .MdA onto heading[id] and cleans up
    const md_art = dom.makeNode('article'),
      md_h2 = dom.makeNode('h2'),
      md_pre = dom.makeNode('pre'),
      md_code = dom.makeNode('code')
    md_art.className = 'Md'
    md_h2.setAttribute('id', 'intro')
    md_h2.textContent = 'Intro'
    md_pre.className = 'MdCode'
    md_code.textContent = 'bun test'
    md_pre.append(md_code)
    md_art.append(md_h2, md_pre)
    md_art.querySelectorAll = (sel) =>
      String(sel).includes('pre.MdCode') ? [md_pre] : [md_h2]
    md_pre.querySelector = () => md_code
    const un_hyd_md = mdHydrate(md_art)
    await tick()
    expect(findByClass(md_art, 'MdCodeWrap').length).toBe(1)
    expect(findByClass(md_art, 'Copy').length).toBe(1)
    const md_a = findByClass(md_h2, 'MdA')
    expect(md_a.length).toBe(1)
    expect(md_a[0].getAttribute('href')).toBe('#intro')
    un_hyd_md()
    expect(findByClass(md_h2, 'MdA').length).toBe(0)
  })
})

describe('ui/Captcha component', () => {
  test('requires browser_id and fetch_bin, handles multi-round binary flow and i18n refresh', async () => {
    const dom = makeDomShim()
    globalThis.document = dom
    langConf({
      lang_li,
      lang: 'zh',
      lang_map: { zh: 'zh.js', en: 'en.js' },
      prod_load: async (code) => {
        const base = dict_by_lang[code] ?? dict_by_lang.zh,
          patchEn = (v) =>
            Array.isArray(v)
              ? v.map(patchEn)
              : v === '请按顺序点击对应图标'
                ? 'Click icons in order'
                : v
        return code === 'zh' ? base : patchEn(base)
      }
    })

    const host = dom.makeNode('div'),
      { varintWrite, varintLen } = await import(
        join(tmp_dir, 'Captcha', 'js', 'varint.js')
      ),
      { KIND_ICON, KIND_TRACE, TIP_SVG_PATH, VER } = await import(
        join(tmp_dir, 'Captcha', 'js', 'const.js')
      ),
      tok = new Uint8Array([1, 2, 3, 4, 5]),
      svg_a = new TextEncoder().encode('<path d="M0 0h10"/>'),
      webp = new Uint8Array([82, 73, 70, 70, 0, 0, 0, 0, 87, 69, 66, 80]),
      r1_arg = new Uint8Array([0, 1, 2]),
      r2_arg = new Uint8Array([1, 2, 3]),
      len =
        1 +
        4 +
        varintLen(tok.length) +
        tok.length +
        1 +
        (2 +
          varintLen(r1_arg.length) +
          r1_arg.length +
          1 +
          3 * (1 + varintLen(svg_a.length) + svg_a.length) +
          varintLen(webp.length) +
          webp.length) +
        (2 +
          varintLen(r2_arg.length) +
          r2_arg.length +
          1 +
          varintLen(webp.length) +
          webp.length),
      frame = new Uint8Array(len)

    let p = 0
    frame[p++] = VER
    frame[p++] = 350 & 0xff
    frame[p++] = (350 >>> 8) & 0xff
    frame[p++] = 350 & 0xff
    frame[p++] = (350 >>> 8) & 0xff
    p = varintWrite(frame, p, tok.length)
    frame.set(tok, p)
    p += tok.length
    frame[p++] = 2
    // Round 1: KIND_ICON (2 clicks to exercise badge undo + round advance)
    frame[p++] = KIND_ICON
    frame[p++] = 2
    p = varintWrite(frame, p, r1_arg.length)
    frame.set(r1_arg, p)
    p += r1_arg.length
    frame[p++] = 3
    for (let i = 0; i < 3; ++i) {
      frame[p++] = TIP_SVG_PATH
      p = varintWrite(frame, p, svg_a.length)
      frame.set(svg_a, p)
      p += svg_a.length
    }
    p = varintWrite(frame, p, webp.length)
    frame.set(webp, p)
    p += webp.length
    // Round 2: KIND_TRACE (2 clicks -> submit)
    frame[p++] = KIND_TRACE
    frame[p++] = 2
    p = varintWrite(frame, p, r2_arg.length)
    frame.set(r2_arg, p)
    p += r2_arg.length
    frame[p++] = 0
    p = varintWrite(frame, p, webp.length)
    frame.set(webp, p)

    expect(() =>
      Captcha(host, '/c', '/v', '', async () => [200, frame])
    ).toThrow()
    expect(() => Captcha(host, '/c', '/v', 'bid-1', null)).toThrow()

    const req_li = [],
      pass_li = [],
      server_pass = new Uint8Array(29).fill(7),
      fetchStub = async (url, method, body, bid) => {
        req_li.push([url, method, body, bid])
        if (method === 'GET') return [200, frame]
        return [200, server_pass]
      },
      un_cap = Captcha(host, '/cap', '/ver', 'bid-xyz', fetchStub, (tok_u8) =>
        pass_li.push(tok_u8)
      )

    await tick()
    expect(req_li.length).toBe(1)
    expect(req_li[0]).toEqual(['/cap', 'GET', null, 'bid-xyz'])
    expect(findByClass(host, 'CapTipBox').length).toBe(3)
    expect(findByClass(host, 'CapTipIco')[0].getAttribute('style')).toContain(
      'data:image/svg+xml'
    )
    expect(findByClass(host, 'CapStep').length).toBe(0)
    expect(findByClass(host, 'CapTitle')[0].textContent).toBe(
      '请按顺序点击对应图标'
    )

    // Language switch updates prompt live without refresh
    await langSet('en')
    await tick()
    expect(findByClass(host, 'CapTitle')[0].textContent).not.toBe(
      '请按顺序点击对应图标'
    )
    await langSet('zh')
    await tick()

    const stage = findByClass(host, 'CapStage')[0]
    stage.emit('click', { offsetX: 10, offsetY: 20 })
    expect(findByClass(host, 'CapBd').length).toBe(1)
    // Click badge to undo
    findByClass(host, 'CapBd')[0].emit('click', { stopPropagation: () => {} })
    expect(findByClass(host, 'CapBd').length).toBe(0)

    // Complete round 1 -> advances cleanly without exposing round numbers
    stage.emit('click', { offsetX: 11, offsetY: 22 })
    stage.emit('click', { offsetX: 33, offsetY: 44 })
    expect(findByClass(host, 'CapStep').length).toBe(0)
    expect(findByClass(host, 'CapPair').length).toBe(3)
    expect(findByClass(host, 'CapSeq').length).toBe(3)
    expect(findByClass(host, 'CapArr').length).toBe(3)
    expect(findByClass(host, 'CapEnd').length).toBe(3)
    expect(findByClass(host, 'CapSeq').map((el) => el.textContent)).toEqual([
      '1',
      '2',
      '3'
    ])
    expect(findByClass(host, 'CapArr').map((el) => el.textContent)).toEqual([
      '→',
      '→',
      '→'
    ])
    expect(findByClass(host, 'CapEnd').map((el) => el.textContent)).toEqual([
      '',
      '',
      ''
    ])
    expect(findByClass(host, 'CapTitle')[0].textContent).toContain('1 → 2 → 3')

    // Complete round 2 -> posts click binary frame with browser_id
    stage.emit('click', { offsetX: 55, offsetY: 66 })
    stage.emit('click', { offsetX: 77, offsetY: 88 })
    await tick()
    expect(req_li.length).toBe(2)
    expect(req_li[1][0]).toBe('/ver')
    expect(req_li[1][1]).toBe('POST')
    expect(req_li[1][3]).toBe('bid-xyz')
    expect(req_li[1][2][0]).toBe(VER)
    await sleep(600)
    expect(pass_li).toEqual([server_pass])

    un_cap()
    expect(host.children.length).toBe(0)

    // captchaOpen resolves undefined when closed via Esc/mask
    const pop_host = dom.makeNode('div'),
      open_p = captchaOpen('/cap', '/ver', 'bid-modal', fetchStub, pop_host)
    await tick()
    findByClass(pop_host, 'Mask')[0].emit('click')
    expect(await open_p).toBeUndefined()
  })

  test('shows load failure and 3s auto-refresh countdown on network error', async () => {
    const dom = makeDomShim()
    globalThis.document = dom
    langConf({
      lang_li,
      lang: 'zh',
      lang_map: { zh: 'zh.js', en: 'en.js' },
      prod_load: async (code) => dict_by_lang[code]
    })
    const host = dom.makeNode('div'),
      { varintWrite, varintLen } = await import(
        join(tmp_dir, 'Captcha', 'js', 'varint.js')
      ),
      { KIND_ICON, TIP_SVG_PATH, VER } = await import(
        join(tmp_dir, 'Captcha', 'js', 'const.js')
      ),
      tok = new Uint8Array([1, 2, 3, 4]),
      svg_a = new TextEncoder().encode('<path d="M0 0h10"/>'),
      webp = new Uint8Array([82, 73, 70, 70, 0, 0, 0, 0, 87, 69, 66, 80]),
      r1_arg = new Uint8Array([0, 1, 2]),
      len =
        1 +
        4 +
        varintLen(tok.length) +
        tok.length +
        1 +
        (2 +
          varintLen(r1_arg.length) +
          r1_arg.length +
          1 +
          3 * (1 + varintLen(svg_a.length) + svg_a.length) +
          varintLen(webp.length) +
          webp.length),
      frame = new Uint8Array(len)

    let p = 0
    frame[p++] = VER
    frame[p++] = 350 & 0xff
    frame[p++] = (350 >>> 8) & 0xff
    frame[p++] = 350 & 0xff
    frame[p++] = (350 >>> 8) & 0xff
    p = varintWrite(frame, p, tok.length)
    frame.set(tok, p)
    p += tok.length
    frame[p++] = 1
    frame[p++] = KIND_ICON
    frame[p++] = 3
    p = varintWrite(frame, p, r1_arg.length)
    frame.set(r1_arg, p)
    p += r1_arg.length
    frame[p++] = 3
    for (let i = 0; i < 3; ++i) {
      frame[p++] = TIP_SVG_PATH
      p = varintWrite(frame, p, svg_a.length)
      frame.set(svg_a, p)
      p += svg_a.length
    }
    p = varintWrite(frame, p, webp.length)
    frame.set(webp, p)

    let req_cnt = 0
    const fetchFailFirst = async () => {
        ++req_cnt
        if (req_cnt === 1) return [500, new Uint8Array()]
        return [200, frame]
      },
      un_cap = Captcha(host, '/cap', '/ver', 'bid-net', fetchFailFirst)

    await tick()
    expect(req_cnt).toBe(1)
    expect(findByClass(host, 'CapTitle')[0].textContent).toBe('加载失败')
    expect(findByClass(host, 'CapRetry')[0].textContent).toBe('3秒后自动刷新')

    await sleep(1100)
    expect(findByClass(host, 'CapRetry')[0].textContent).toBe('2秒后自动刷新')

    await sleep(2150)
    expect(req_cnt).toBe(2)
    expect(findByClass(host, 'CapRetry').length).toBe(0)
    expect(findByClass(host, 'CapTipBox').length).toBe(3)
    expect(findByClass(host, 'CapTitle')[0].textContent).toBe(
      '请按顺序点击对应图标'
    )

    un_cap()
  })
})

describe('ui/Input component and Captcha demo reuse', () => {
  test('Input mounts floating-label field with set(label, hint), compiles RTL Stylus cleanly, and Captcha demo mounts three Input.Sm.Mono fields', async () => {
    const styl_src = await read(join(ROOT_DIR, 'ui', 'Input', '_.styl')),
      css = stylCompile(styl_src, join(ROOT_DIR, 'ui', 'Input', '_.styl')),
      demo_styl = await read(join(ROOT_DIR, 'ui', '_demo', '_.styl')),
      demo_css = stylCompile(
        demo_styl,
        join(ROOT_DIR, 'ui', '_demo', '_.styl')
      ),
      h1_css = stylCompile(
        await read(join(ROOT_DIR, 'ui', 'H1', '_.styl')),
        join(ROOT_DIR, 'ui', 'H1', '_.styl')
      ),
      lg_styl_path = join(ROOT_DIR, 'ui', 'Lg', '_.styl'),
      lg_styl_src = await read(lg_styl_path),
      lg_css = stylCompile(lg_styl_src, lg_styl_path),
      nav_css = stylCompile(
        await read(join(ROOT_DIR, 'ui', 'Nav', '_.styl')),
        join(ROOT_DIR, 'ui', 'Nav', '_.styl')
      ),
      grid_css = stylCompile(
        await read(join(ROOT_DIR, 'ui', 'DocGrid', '_.styl')),
        join(ROOT_DIR, 'ui', 'DocGrid', '_.styl')
      ),
      nav_menu_css = stylCompile(
        await read(join(ROOT_DIR, 'ui', 'NavMenu', '_.styl')),
        join(ROOT_DIR, 'ui', 'NavMenu', '_.styl')
      ),
      load_css = stylCompile(
        await read(join(ROOT_DIR, 'ui', 'Load', '_.styl')),
        join(ROOT_DIR, 'ui', 'Load', '_.styl')
      ),
      menu_css = stylCompile(
        await read(join(ROOT_DIR, 'ui', 'Menu', '_.styl')),
        join(ROOT_DIR, 'ui', 'Menu', '_.styl')
      ),
      timeline_css = stylCompile(
        await read(join(ROOT_DIR, 'ui', 'Timeline', '_.styl')),
        join(ROOT_DIR, 'ui', 'Timeline', '_.styl')
      ),
      md_css = stylCompile(
        await read(join(ROOT_DIR, 'ui', 'Md', '_.styl')),
        join(ROOT_DIR, 'ui', 'Md', '_.styl')
      ),
      bg_styl_path = join(ROOT_DIR, 'ui', 'Bg', '_.styl'),
      bg_css = stylCompile(await read(bg_styl_path), bg_styl_path),
      style_search_li = [
        ...walkFiles(join(ROOT_DIR, 'ui')).filter((f) => f.endsWith('.styl')),
        join(ROOT_DIR, 'site', '_.styl')
      ],
      style_src_map = new Map(
        await Promise.all(style_search_li.map(async (f) => [f, await read(f)]))
      ),
      lg_token_set = new Set(
        [...lg_styl_src.matchAll(/^\s*(--[a-z0-9-]+)\s+/gm)].map((m) => m[1])
      )
    for (const [styl_file, styl_src] of style_src_map) {
      if (
        styl_file === bg_styl_path ||
        !styl_file.startsWith(join(ROOT_DIR, 'ui'))
      )
        continue
      expect(styl_src).not.toContain('font-family')
    }
    expect(lg_token_set.size).toBe(24)
    for (const token of lg_token_set) {
      let ref_file_count = 0
      const needle = 'var(' + token
      for (const [styl_file, styl_src] of style_src_map) {
        if (styl_file === lg_styl_path) continue
        if (styl_src.includes(needle)) ++ref_file_count
      }
      expect(ref_file_count).toBeGreaterThanOrEqual(2)
    }
    expect(bg_css).toContain('@layer base')
    expect(bg_css).toContain('font-family: t,')
    expect(bg_css).toContain('font-family: c,')
    expect(bg_css).toContain('.Mono')
    expect(css).toContain('.Input')
    expect(css).toContain('.Input > input:not(:placeholder-shown) + span')
    expect(css).toContain(':dir(rtl)')
    expect(css).toContain(':focus-within')
    expect(css).toContain('.Sm')
    expect(css).toContain('.Mono')
    expect(css).toContain('.Err')
    expect(css).not.toContain('+ label')
    expect(css).not.toContain(':is(')
    expect(h1_css).toContain('background-clip: text')
    expect(h1_css).toContain('text-shadow:')
    expect(h1_css).not.toContain('drop-shadow')
    expect(h1_css).not.toContain('filter:')
    expect(lg_css).toContain('--w-max:')
    expect(lg_css).toContain('--pad-x:')
    expect(lg_css).not.toContain('--inset-x:')
    expect(lg_css).toContain('--sp-sec:')
    expect(lg_css).toContain('--nav-top:')
    expect(lg_css).toContain('.NavHide')
    expect(lg_css).not.toContain('--bg-tint:')
    expect(lg_css).not.toContain('--bg-act:')
    expect(lg_css).not.toContain('--sh-code:')
    expect(lg_css).not.toContain('--font-sans:')
    expect(lg_css).not.toContain('--sp-y:')
    expect(nav_css).toContain('var(--w-max')
    expect(nav_css).toContain('var(--pad-x')
    expect(nav_css).not.toContain('1648px')
    expect(menu_css).toContain('var(--nav-top')
    expect(menu_css).toContain('max-height: calc(100vh - var(--nav-top')
    expect(timeline_css).toContain('var(--nav-top')
    expect(nav_menu_css).not.toContain('--inset-x')
    expect(grid_css).toContain('.PageW')
    expect(grid_css).toContain('.NoToc')
    expect(grid_css).toContain('var(--w-max')
    expect(grid_css).not.toContain('--inset-x')
    expect(demo_css).toContain('.DemoRow')
    expect(demo_css).toContain('.DemoCol')
    expect(demo_css).toContain('.DemoMsg')
    expect(load_css).toContain('.Load')
    expect(load_css).toContain('.LoadBox')
    expect(load_css).toContain('@keyframes loadSpin')
    expect(load_css).toContain('--c-sub')
    expect(load_css).not.toContain('--c-load')
    expect(load_css).not.toContain('--c-main')
    expect(md_css).toContain('.MdA')
    expect(md_css).toContain('var(--bg-head')
    expect(md_css).toContain('var(--sp-sec')
    expect(md_css).toContain('margin-block: 14px')
    expect(md_css).toContain('margin-block-start: var(--sp-sec')
    expect(md_css).toContain('margin-block-end: 0')
    expect(md_css).not.toContain('.MdH2')
    expect(md_css).not.toContain('.MdTbl')
    expect(md_css).not.toContain('--sp-y')
    expect(md_css).not.toContain('gap: 14px')
    expect(md_css).not.toContain('calc(var(--sp-sec')
    expect(md_css).toContain('a:not(.MdA)')
    expect(md_css).not.toContain('padding-left: 22px')
    expect(compScan(join(ROOT_DIR, 'ui')).some((c) => c.name === '_demo')).toBe(
      false
    )

    const dom = makeDomShim(),
      prev_fetch = globalThis.fetch
    globalThis.document = dom
    globalThis.fetch = async () => ({
      status: 500,
      arrayBuffer: async () => new ArrayBuffer(0)
    })

    // Test ui/dom shared helpers ($get, $has, $find, $clear, $un, $hub/$esc), outTap sharing, and navBind/onNav hook sync
    const nav_root = dom.makeNode('header'),
      nav_sv = dom.makeNode('div'),
      doc_el = dom.makeNode('html')
    nav_sv.scrollTop = 0
    const { navBind, navEmit, onNav } = await import(
        join(tmp_dir, 'Nav', '_.js')
      ),
      un_nav_sync = onNav((hide) => $toggle(doc_el, 'NavHide', hide)),
      un_nav_bind = navBind(nav_root, nav_sv, navEmit)
    nav_sv.scrollTop = 100
    nav_sv.emit('scroll')
    expect(nav_root.classList.contains('Hide')).toBe(true)
    expect(nav_root.classList.contains('Float')).toBe(true)
    expect(doc_el.classList.contains('NavHide')).toBe(true)
    nav_sv.scrollTop = 70
    nav_sv.emit('scroll')
    expect(nav_root.classList.contains('Hide')).toBe(false)
    expect(doc_el.classList.contains('NavHide')).toBe(false)
    un_nav_bind()
    un_nav_sync()

    let body_keyup_adds = 0,
      doc_click_adds = 0
    const orig_body_add = dom.body.addEventListener,
      orig_doc_add = dom.addEventListener
    dom.body.addEventListener = (evt, fn, opt) => {
      if (evt === 'keyup') ++body_keyup_adds
      return orig_body_add(evt, fn, opt)
    }
    dom.addEventListener = (evt, fn, opt) => {
      if (evt === 'click') ++doc_click_adds
      return orig_doc_add(evt, fn, opt)
    }
    let esc_calls = 0,
      tap_calls = 0
    const un_esc_1 = $esc(() => ++esc_calls),
      un_esc_2 = $esc(() => (esc_calls += 10))
    expect(body_keyup_adds).toBe(1)
    dom.body.emit('keyup', { key: 'Escape' })
    expect(esc_calls).toBe(11)
    un_esc_1()
    dom.body.emit('keyup', { key: 'Escape' })
    expect(esc_calls).toBe(21)
    un_esc_2()
    dom.body.emit('keyup', { key: 'Escape' })
    expect(esc_calls).toBe(21)

    const { onOutTap } = await import(join(tmp_dir, 'outTap', '_.js')),
      un_out_1 = onOutTap(dom.makeNode('div'), () => ++tap_calls),
      un_out_2 = onOutTap(dom.makeNode('div'), () => (tap_calls += 10))
    expect(doc_click_adds).toBe(1)
    dom.emit('click', { target: dom.makeNode('span') })
    expect(tap_calls).toBe(11)
    un_out_1()
    un_out_2()
    const un_out_3 = onOutTap(dom.makeNode('div'), () => ++tap_calls)
    expect(doc_click_adds).toBe(2)
    un_out_3()
    const p_node = dom.makeNode('div'),
      c1 = dom.makeNode('span'),
      c2 = dom.makeNode('span')
    c1.className = 'Item A'
    c1.setAttribute('href', '/x')
    c2.className = 'Item'
    p_node.append(c1, c2)
    expect($get(c1, 'href')).toBe('/x')
    expect($has(c1, 'A')).toBe(true)
    expect($find(p_node, 'Item').length).toBe(2)
    let cleaned = 0
    const un_pair = $un([() => ++cleaned, () => ++cleaned], () => ++cleaned)
    un_pair()
    un_pair()
    expect(cleaned).toBe(3)
    $clear(p_node)
    expect(p_node.children.length).toBe(0)

    // Test Input(dom, val, type, cls) -> [ipt, set, unmount]
    const in_host = dom.makeNode('div'),
      [ipt, setInput, un_input] = Input(in_host, {
        val: 'a@b.c',
        type: 'email',
        cls: 'Sm Err'
      })
    expect(ipt.type).toBe('email')
    expect(ipt.value).toBe('a@b.c')
    expect(ipt.getAttribute('placeholder')).toBe(' ')
    setInput('Email')
    expect(in_host.children[0].children[1].textContent).toBe('Email')
    expect(ipt.value).toBe('a@b.c')
    setInput('Correo', 'Hint text')
    expect(in_host.children[0].children[1].textContent).toBe('Correo')
    expect(ipt.getAttribute('placeholder')).toBe('Hint text')
    setInput('Correo', '')
    expect(ipt.getAttribute('placeholder')).toBe(' ')
    un_input()
    expect(in_host.children.length).toBe(0)

    try {
      const demo_nt = await compileNt({
          dir_li: ['ui/Captcha/demo'],
          cwd: ROOT_DIR,
          from_lang: 'zh',
          mode: 'prod',
          include_demo: true
        }),
        demo_meta = demo_nt.manifest['ui/Captcha/demo'],
        demo_dict_zh = (
          await import(
            'data:text/javascript;base64,' +
              Buffer.from(
                demo_nt.asset_li.find((a) => a.lang === 'zh').code
              ).toString('base64')
          )
        ).default,
        raw_demo_src = await read(
          join(ROOT_DIR, 'ui', 'Captcha', 'demo', '_.js')
        ),
        demo_id = dict_by_lang.zh.length,
        compiled_demo = i18nTransform(
          raw_demo_src,
          'ui/Captcha/demo/_.js',
          'ui/Captcha/demo',
          demo_meta.keys,
          true,
          demo_id
        ).code
      write(
        join(tmp_dir, 'Captcha', 'demo', '_.js'),
        stageCompiled(compiled_demo)
      )
      i18nReset()
      langConf({
        lang_li: ['zh'],
        lang: 'zh',
        lang_map: { zh: 'zh.js' },
        prod_load: async () => [...dict_by_lang.zh, ...demo_dict_zh]
      })
      const CaptchaDemo = (
          await import(join(tmp_dir, 'Captcha', 'demo', '_.js'))
        ).default,
        host = dom.makeNode('div'),
        un_demo = CaptchaDemo(host)

      await tick()
      const input_boxes = findByClass(host, 'Input')
      expect(input_boxes.length).toBe(3)
      for (const box of input_boxes) {
        expect(box.classList.contains('Sm')).toBe(true)
        expect(box.classList.contains('Mono')).toBe(true)
        expect(box.children[0].tagName).toBe('INPUT')
        expect(box.children[0].getAttribute('placeholder')).toBe(' ')
        expect(box.children[1].tagName).toBe('SPAN')
      }
      expect(input_boxes[0].children[1].textContent).toBe('生成地址')
      expect(input_boxes[1].children[1].textContent).toBe('校验地址')
      expect(input_boxes[2].children[1].textContent).toBe('浏览器 ID')

      un_demo()
      expect(host.children.length).toBe(0)
    } finally {
      i18nReset()
      if (prev_fetch === undefined) delete globalThis.fetch
      else globalThis.fetch = prev_fetch
    }
  })

  test('Stage 1 bug fixes: Md HTMLCollection children, mathml vmatrix, Timeline numeric setActive, Code dynamic copy, Box/Toast button .X, and Captcha idempotent unmount', async () => {
    const dom = makeDomShim()
    globalThis.document = dom
    langConf({
      lang_li,
      lang: 'zh',
      lang_map: { zh: 'zh.js', en: 'en.js' },
      prod_load: async (code) => dict_by_lang[code]
    })

    // 1. Md handles iterable HTMLCollection-like children without .slice()
    const md_host = dom.makeNode('div'),
      backing = []
    md_host.children = {
      get length() {
        return backing.length
      },
      [Symbol.iterator]: () => backing[Symbol.iterator]()
    }
    md_host.appendChild = (c) => {
      c.parentNode = md_host
      backing.push(c)
      return c
    }
    md_host.removeChild = (c) => {
      const idx = backing.indexOf(c)
      if (idx !== -1) {
        backing.splice(idx, 1)
        c.parentNode = null
      }
    }
    md_host.append = (...li) => li.forEach((c) => md_host.appendChild(c))
    const [, un_md] = Md(md_host, '# Title\n\nParagraph')
    expect(backing.length).toBe(1)
    un_md()
    expect(backing.length).toBe(0)

    // 2. mathml vmatrix closes with single pipe |
    const { default: mathml } = await import(join(tmp_dir, 'math', '_.js')),
      vmat = mathml('\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}')
    expect(vmat).toContain('<mo>|</mo>')
    expect(vmat).not.toContain('<mo>‖</mo>')

    // 3. Timeline numeric setActive toggles the matching card
    const tl_host = dom.makeNode('div'),
      { setActive: setTlActive, unmount: un_tl } = Timeline(tl_host, 'Blog', [
        [
          '2026',
          [
            ['First', '12-06', '/a', true, '2026-12-06'],
            ['Second', '12-02', '/b', false, '2026-12-02']
          ]
        ]
      ])
    setTlActive(1)
    const tl_cards = findByClass(tl_host, 'TlCard')
    expect(tl_cards[0].classList.contains('A')).toBe(false)
    expect(tl_cards[1].classList.contains('A')).toBe(true)
    un_tl()

    // 4. Code setText updates Copy source even when initialized with a function
    const prev_nav = globalThis.navigator,
      copied_li = []
    globalThis.navigator = {
      clipboard: {
        writeText: async (s) => copied_li.push(s)
      }
    }
    try {
      const code_host = dom.makeNode('div'),
        [setCode, un_code] = Code(code_host, () => 'echo 1', {
          lang: 'sh',
          inline: true
        })
      setCode('echo 2')
      findByClass(code_host, 'BtnIco')[0].emit('click')
      await tick()
      expect(copied_li).toEqual(['echo 2'])
      un_code()
    } finally {
      if (prev_nav === undefined) delete globalThis.navigator
      else globalThis.navigator = prev_nav
    }

    // 5. Box and Toast .X close controls use <button>
    const close_box = Box(() => {}, dom.body),
      box_x = findByClass(dom.body, 'Box')[0].children[1].children[1]
    expect(box_x.tagName).toBe('BUTTON')
    close_box()

    const close_toast = toast('Hi', { timeout_s: 0, dom: dom.body }),
      toast_x = findByClass(dom.body, 'Toast')[0].children[1]
    expect(toast_x.tagName).toBe('BUTTON')
    close_toast(true)

    // 6. Captcha unmount is idempotent
    const cap_host = dom.makeNode('div'),
      un_cap = Captcha(cap_host, '/c', '/v', 'bid', async () => [
        500,
        new Uint8Array()
      ])
    un_cap()
    expect(() => un_cap()).not.toThrow()
  })

  test('ui/Http404 mounts centered ghost error scene, updates href/i18n live, handles clicks, and cleans up', async () => {
    const dom = makeDomShim()
    globalThis.document = dom

    langConf({
      lang_li,
      lang: 'zh',
      lang_map: { zh: 'zh.js', en: 'en.js' },
      prod_load: async (code) => dict_by_lang[code]
    })

    const host = dom.makeNode('div'),
      picked_li = [],
      [setHref, un_404] = Http404(host, {
        home_href: '/zh/',
        onHome: (href) => picked_li.push(href)
      }),
      tick = () => sleep()

    await tick()
    const root = host.children[0],
      btn = root.children[0],
      h1 = root.children[1],
      ghost = findByClass(root, 'ghost')[0]

    expect(root.className).toBe('Http404')
    expect(btn.getAttribute('href')).toBe('/zh/')
    expect(btn.textContent).toBe('返回主页')
    expect(h1.textContent).toBe('页面不存在')

    setHref('/en/')
    expect(btn.getAttribute('href')).toBe('/en/')

    btn.emit('click')
    expect(picked_li).toEqual(['/en/'])

    langSet('en')
    await tick()
    expect(btn.textContent).toBeTruthy()
    expect(h1.textContent).toBeTruthy()

    // First click triggers angry laser state; second click explodes and drops eyeballs
    ghost.emit('click', { clientX: 10, clientY: 20 })
    expect(ghost.classList.contains('angry')).toBe(true)
    expect(ghost.classList.contains('furious')).toBe(true)
    expect(dom.body.classList.contains('Http404Burn')).toBe(true)

    ghost.emit('click', { clientX: 10, clientY: 20 })
    expect(
      findByClass(root, 'ghost-area')[0].children.length
    ).toBeGreaterThanOrEqual(2)

    un_404()
    expect(() => un_404()).not.toThrow()
    expect(host.children.length).toBe(0)
    expect(dom.body.classList.contains('Http404Burn')).toBe(false)
    expect(dom.body.classList.contains('Http404NoCur')).toBe(false)
  })
})

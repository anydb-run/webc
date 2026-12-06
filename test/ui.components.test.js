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
import { i18nReset, langConf, langSet } from '../pkg/i18n/src/state.js'
import { pageInit, renderFlagSet } from '../pkg/lynx/src/page.js'
import { $scroll } from '../pkg/lynx/src/papi.js'
import { scrollBind as lynxScrollBind } from '../pkg/lynx/src/scroll.js'
import { $btn, $div, $rm, $toggle } from '../pkg/web/src/dom.js'

const ROOT_DIR = resolve(import.meta.dirname, '..'),
  PKG_WEB = join(ROOT_DIR, 'pkg', 'web', 'src', 'dom.js'),
  PKG_WEB_CLIP = join(ROOT_DIR, 'pkg', 'web', 'src', 'clip.js'),
  PKG_WEB_SCROLL = join(ROOT_DIR, 'pkg', 'web', 'src', 'scroll.js'),
  PKG_I18N = join(ROOT_DIR, 'pkg', 'i18n', 'src', 'state.js'),
  tick = () => sleep(),
  makeDomShim = () => {
    const makeClassList = (el) => {
        const words = () => (el.className || '').split(/\s+/).filter(Boolean)
        return {
          add: (...cls_li) => {
            const set = new Set(words())
            for (const c of cls_li) set.add(c)
            el.className = [...set].join(' ')
          },
          remove: (...cls_li) => {
            const set = new Set(words())
            for (const c of cls_li) set.delete(c)
            el.className = [...set].join(' ')
          },
          toggle: (cls, force) => {
            const set = new Set(words()),
              on = force === undefined ? !set.has(cls) : Boolean(force)
            if (on) set.add(cls)
            else set.delete(cls)
            el.className = [...set].join(' ')
            return on
          },
          contains: (cls) => words().includes(cls)
        }
      },
      makeNode = (tag) => {
        const listeners = new Map(),
          el = {
            tagName: tag.toUpperCase(),
            className: '',
            textContent: '',
            style: {},
            attrs: new Map(),
            children: [],
            parentNode: null,
            clientHeight: 0,
            scrollHeight: 0,
            scrollTop: 0,
            clientWidth: 0,
            scrollWidth: 0,
            scrollLeft: 0,
            blurred: false,
            rect: { top: 0, left: 0, width: 0, height: 0 },
            append: (...child_li) => {
              for (const child of child_li) el.appendChild(child)
            },
            appendChild: (child) => {
              if (child.parentNode) child.parentNode.removeChild(child)
              child.parentNode = el
              el.children.push(child)
              return child
            },
            insertBefore: (child, ref) => {
              if (child.parentNode) child.parentNode.removeChild(child)
              const idx = ref ? el.children.indexOf(ref) : -1
              child.parentNode = el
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
            getAttribute: (k) => el.attrs.get(k),
            addEventListener: (evt, fn, opt) => {
              if (!listeners.has(evt)) listeners.set(evt, new Set())
              listeners.get(evt).add(fn)
              opt?.signal?.addEventListener?.(
                'abort',
                () => listeners.get(evt)?.delete(fn),
                { once: true }
              )
            },
            removeEventListener: (evt, fn) => listeners.get(evt)?.delete(fn),
            emit: (evt, payload = {}) => {
              listeners.get(evt)?.forEach((fn) => fn(payload))
            },
            getBoundingClientRect: () => el.rect,
            setPointerCapture: () => {},
            blur: () => {
              el.blurred = true
            }
          }
        el.classList = makeClassList(el)
        return el
      },
      body = makeNode('body')

    return {
      body,
      createElement: (tag) => makeNode(tag),
      makeNode
    }
  },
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
      .replaceAll("'@webc.site/web/clip.js'", JSON.stringify(PKG_WEB_CLIP))
      .replaceAll("'@webc.site/web/scroll.js'", JSON.stringify(PKG_WEB_SCROLL))
      .replaceAll("'@webc.site/web'", JSON.stringify(PKG_WEB))
      .replaceAll("'@webc.site/i18n'", JSON.stringify(PKG_I18N))

let tmp_dir = '',
  dict_by_lang = {},
  lang_li = [],
  Box,
  Scroll,
  I18n,
  i18nOpen,
  toast,
  toastErr,
  Tab,
  Pop,
  Back,
  H1,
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
  Badge,
  DocGrid,
  Search,
  Side,
  scrollHide,
  scrollSpy,
  spyScan,
  lazyMount,
  mdHydrate,
  rxMod,
  routeMod,
  linkMod,
  pjaxMod

beforeAll(async () => {
  tmp_dir = mkdtempSync(join(ROOT_DIR, '.cache-ui-test-'))
  const prod = await compileNt({
    dir_li: ['ui'],
    cwd: ROOT_DIR,
    target: 'lynx',
    mode: 'prod'
  })
  dict_by_lang = Object.fromEntries(
    prod.asset_li.map((a) => [a.lang, JSON.parse(a.code)])
  )
  lang_li = prod.asset_li.map((a) => a.lang).sort()

  for (const name of [
    'Lg',
    'Bg',
    'Btn',
    'Badge',
    'DocGrid',
    'Box',
    'Scroll',
    'I18n',
    'Toast',
    'Tab',
    'Pop',
    'Copy',
    'Back',
    'H1',
    'O',
    'Card',
    'Select',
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
  Scroll = (await import(join(tmp_dir, 'Scroll', '_.js'))).default
  const i18n_mod = await import(join(tmp_dir, 'I18n', '_.js'))
  I18n = i18n_mod.default
  i18nOpen = i18n_mod.i18nOpen
  const toast_mod = await import(join(tmp_dir, 'Toast', '_.js'))
  toast = toast_mod.toast
  toastErr = toast_mod.toastErr
  Tab = (await import(join(tmp_dir, 'Tab', '_.js'))).default
  Pop = (await import(join(tmp_dir, 'Pop', '_.js'))).default
  Back = (await import(join(tmp_dir, 'Back', '_.js'))).default
  H1 = (await import(join(tmp_dir, 'H1', '_.js'))).default
  O = (await import(join(tmp_dir, 'O', '_.js'))).default
  Card = (await import(join(tmp_dir, 'Card', '_.js'))).default
  Select = (await import(join(tmp_dir, 'Select', '_.js'))).default
  Code = (await import(join(tmp_dir, 'Code', '_.js'))).default
  const md_mod = await import(join(tmp_dir, 'Md', '_.js'))
  Md = md_mod.default
  mdHydrate = md_mod.mdHydrate
  Badge = (await import(join(tmp_dir, 'Badge', '_.js'))).default
  DocGrid = (await import(join(tmp_dir, 'DocGrid', '_.js'))).default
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
  pjaxMod = await import(join(tmp_dir, 'pjax', '_.js'))
  routeMod = await import(join(tmp_dir, 'route', '_.js'))
})

afterAll(() => {
  if (tmp_dir) rmSync(tmp_dir, { recursive: true, force: true })
})

afterEach(() => {
  i18nReset()
  delete globalThis.document
  delete globalThis.CSS
  for (const key of [
    '__GetElementUniqueID',
    '__CreatePage',
    '__CreateView',
    '__CreateText',
    '__CreateRawText',
    '__CreateScrollView',
    '__CreateElement',
    '__SetClasses',
    '__SetAttribute',
    '__SetInlineStyles',
    '__AppendElement',
    '__RemoveElement',
    '__AddEvent',
    '__FlushElementTree'
  ]) {
    delete globalThis[key]
  }
})

describe('ui/Box, ui/Scroll, and ui/I18n components', () => {
  test('ui/Box renders modal card, updates localized close label, and handles mask/X/Esc close', async () => {
    const dom = makeDomShim()
    globalThis.document = dom

    langConf({
      lang_li,
      lang: 'zh',
      lang_map: { zh: 'zh.json', en: 'en.json' },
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
      'Wide',
      () => {
        ++closed_count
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
    const close_locked = Box(() => {}, dom.body, '', null, false)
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
      [inner, unmount, sync] = Scroll(host, 'v')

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
      [h_inner, h_unmount, h_sync] = Scroll(h_host, 'h'),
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

  test('lynx scrollBind configures scroll-view and syncs thumb on scroll events', () => {
    let next_id = 1
    const nodeMake = (tag) => ({
        id: next_id++,
        tag,
        classes: '',
        attrs: {},
        style: {},
        events: new Map(),
        children: []
      }),
      page = nodeMake('page')

    globalThis.__GetElementUniqueID = (el) => el.id
    globalThis.__CreateScrollView = () => nodeMake('scroll-view')
    globalThis.__SetClasses = (el, cls) => {
      el.classes = cls
    }
    globalThis.__SetAttribute = (el, k, v) => {
      el.attrs[k] = v
    }
    globalThis.__SetInlineStyles = (el, s) => {
      Object.assign(el.style, s)
    }
    globalThis.__AppendElement = (p, c) => p.children.push(c)
    globalThis.__RemoveElement = (p, c) => {
      const idx = p.children.indexOf(c)
      if (idx !== -1) p.children.splice(idx, 1)
    }
    globalThis.__AddEvent = (el, type, name, token) => {
      const k = type + ':' + name
      if (token === undefined) el.events.delete(k)
      else el.events.set(k, token)
    }
    globalThis.__FlushElementTree = () => {}

    renderFlagSet(true)
    pageInit(page)

    const root = nodeMake('view'),
      view = $scroll('View'),
      inner = nodeMake('view'),
      bar = nodeMake('view'),
      si = nodeMake('view'),
      [sync, unmount] = lynxScrollBind(root, view, inner, bar, si, false)

    expect(view.attrs['scroll-orientation']).toBe('vertical')
    expect(view.attrs['scroll-bar-enable']).toBe(false)

    sync({ view_size: 200, scroll_size: 800, offset: 0 })
    expect(root.children.includes(bar)).toBe(true)
    expect(si.style.height).toBe('50px')
    expect(si.style.top).toBe('3px')

    unmount()
    expect(root.children.includes(bar)).toBe(false)
    expect(view.events.size).toBe(0)
  })

  test('ui/I18n opens @i18n.site/lang list inside Box + Scroll and switches active language live', async () => {
    const dom = makeDomShim()
    globalThis.document = dom
    globalThis.CSS = { supports: () => true }

    langConf({
      lang_li,
      lang: 'zh',
      lang_map: { zh: 'zh.json', en: 'en.json' },
      prod_load: async (code) => dict_by_lang[code]
    })

    const host = dom.makeNode('div'),
      picked_li = [],
      unmount = I18n(host, CODE, dom.body, (code) => picked_li.push(code))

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
      lang_map: { zh: 'zh.json', en: 'en.json' },
      prod_load: async (code) => dict_by_lang[code]
    })

    const c1 = toast('Hello Toast', 0),
      c2 = toastErr('Error Toast', 0)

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
      0.01
    )
    c2()
    await sleep(30)
    for (const rem of findByClass(dom.body, 'Toast')) {
      expect(rem.classList.contains('Out')).toBe(true)
    }
    await sleep(260)
    expect(timed_clean).toBe(1)
    expect(findByClass(dom.body, 'ToastStack').length).toBe(0)

    const c3 = toast('Immediate', 0)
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

      const [setVal, unmount] = Tab(
        host,
        [
          ['one', 'One', () => () => ++unmounted_panel],
          ['two', 'Two', () => {}]
        ],
        'one',
        (v) => changed_li.push(v),
        'test_tab_key'
      )

      const btn_li = findByClass(host, 'TabBtn'),
        panel_li = findByClass(host, 'Panel')
      expect(btn_li[1].classList.contains('A')).toBe(true)
      expect(panel_li[1].classList.contains('A')).toBe(true)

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
      lang_map: { zh: 'zh.json', en: 'en.json' },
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
        'bottom'
      )
    const pop_el = findByClass(host, 'Pop')[0]
    expect(pop_el.classList.contains('Bottom')).toBe(true)
    setPop(true, 'Done')
    expect(pop_el.classList.contains('A')).toBe(true)
    expect(pop_el.classList.contains('Done')).toBe(true)

    let back_taps = 0
    const un_back = Back(host, '/home', () => ++back_taps)
    await tick()
    const back_el = findByClass(host, 'Back')[0]
    expect(back_el.getAttribute('aria-label')).toBe('返回')
    back_el.emit('click', { preventDefault: () => {} })
    expect(back_taps).toBe(1)

    const [setTitle, setBrief, un_h1] = H1(host, 'WebC', 'Intro')
    expect(host.children.some((c) => c.className === 'H1')).toBe(true)
    setTitle('Updated')
    setBrief('Brief')
    expect(findByClass(host, 'Brief')[0].textContent).toBe('Brief')

    const [setO, un_o] = O(host, 'Sec', (extra) => {
      extra.textContent = 'R'
    })
    setO('Section')
    expect(findByClass(host, 'O')[0].children[0].textContent).toBe('Section')

    const picked_li = [],
      [setCards, un_card, setCardActive] = Card(
        host,
        [['Box', 'Modal', '/Box']],
        (item) => picked_li.push(item[0])
      )
    setCards([
      ['Copy', 'Copy btn', '/Copy'],
      ['Tab', 'Tab view', '/Tab']
    ])
    setCardActive(1)
    const card_li = findByClass(host, 'Card')
    expect(card_li.length).toBe(2)
    expect(card_li[1].classList.contains('A')).toBe(true)
    card_li[0].emit('click', { preventDefault: () => {} })
    expect(picked_li).toEqual(['Copy'])

    const sel_changes = []
    const {
      setVal,
      getVal,
      setOpts,
      unmount: un_sel
    } = Select(host, ['bun', 'npx', 'deno'], 'bun', (v) => sel_changes.push(v))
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

    const [setCode, un_code] = Code(host, 'echo 1', 'sh', true)
    expect(findByClass(host, 'Code')[0].classList.contains('Inline')).toBe(true)
    setCode('echo 2')
    expect(findByClass(host, 'Code')[0].children[0].textContent).toBe('echo 2')

    const [setMd, un_md] = Md(host, '# H1\n\n```js\nconst a = 1\n```')
    expect(findByClass(host, 'Md')[0].children.length).toBe(1)
    setMd('# H1\n\n## Sub\n\nParagraph')
    expect(findByClass(host, 'MdH2')[0].children[0].textContent).toBe('Sub')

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
      48,
      6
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
      48,
      6
    )
    expect(mid_states).toEqual([[false, true]])
    un_mid_sh()

    // Verify ui/rx reactive container and ui/route path normalization
    const count = rxMod.val(1),
      doubled = rxMod.calc([count], (n) => n * 2),
      seen_rx = [],
      un_rx = rxMod.bind(doubled, (v) => seen_rx.push(v))
    count[1](3)
    un_rx()
    doubled[1]()
    expect(seen_rx).toEqual([2, 6])
    expect(routeMod.pathNorm('/Copy/')).toBe('Copy')
  })

  test('ui/Search opens modal, filters items, refreshes live on langSet and setList, and picks result', async () => {
    const dom = makeDomShim()
    globalThis.document = dom

    langConf({
      lang_li,
      lang: 'zh',
      lang_map: { zh: 'zh.json', en: 'en.json' },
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
        dom.body,
        (item) => picked_li.push(item[0])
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
      lang_map: { zh: 'zh.json', en: 'en.json' },
      prod_load: async (code) => dict_by_lang[code]
    })

    // 1. ui/Side standalone drawer open, mask close, Esc close, unmount
    let closed_n = 0
    const side = Side(
        dom.body,
        'right',
        (body) => {
          const item = dom.makeNode('div')
          item.textContent = 'SideItem'
          body.appendChild(item)
        },
        () => ++closed_n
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
        dom.body,
        (href) => picked.push(href)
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

    const un_hyd = navMenuHydrate(ssg_nav, dom.body)
    await tick()
    expect(ssg_btn.getAttribute('aria-label')).toBe('菜单')
    ssg_btn.emit('click')
    const hyd_drawer = findByClass(dom.body, 'Side').at(-1)
    expect(hyd_drawer.classList.contains('Open')).toBe(true)
    expect(findByClass(hyd_drawer, 'NavLink')[0].textContent).toBe('首页')
    un_hyd()
  })

  test('ui/link and ui/pjax intercept same-origin links, mark external _blank, and swap main without reload', async () => {
    const prev = {
        doc: globalThis.document,
        loc: globalThis.location,
        hist: globalThis.history,
        fetch: globalThis.fetch,
        DP: globalThis.DOMParser,
        scrollTo: globalThis.scrollTo,
        add: globalThis.addEventListener,
        rm: globalThis.removeEventListener,
        pjax: globalThis[Symbol.for('webc.pjax')]
      },
      dom = makeDomShim(),
      html_el = dom.makeNode('html'),
      head_el = dom.makeNode('head'),
      main_el = dom.makeNode('main'),
      title_el = dom.makeNode('h1'),
      nav_events = [],
      win_listeners = new Map()

    html_el.setAttribute('lang', 'zh')
    html_el.setAttribute('data-out', 'doc/dev')
    head_el.querySelector = () => null
    head_el.querySelectorAll = () => []
    dom.documentElement = html_el
    dom.head = head_el
    dom.title = 'Dev'
    main_el.className = 'SiteMain'
    title_el.textContent = 'Dev Body'
    main_el.appendChild(title_el)
    dom.body.appendChild(main_el)
    dom.querySelector = (sel) =>
      sel === 'main.SiteMain' ? main_el : sel === 'main' ? main_el : null
    dom.querySelectorAll = () => []
    dom.importNode = (n) => n
    dom.addEventListener = (t, fn, opt) => dom.body.addEventListener(t, fn, opt)
    dom.removeEventListener = (t, fn) => dom.body.removeEventListener(t, fn)
    main_el.replaceChildren = (...nodes) => {
      main_el.children.length = 0
      for (const n of nodes) {
        n.parentNode = main_el
        main_el.children.push(n)
      }
    }

    let loc_obj = {
      origin: 'https://webc.site',
      hostname: 'webc.site',
      href: 'https://webc.site/zh/doc/dev.html',
      pathname: '/zh/doc/dev.html',
      search: '',
      hash: ''
    }
    const push_li = []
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
      }
    }
    globalThis.scrollTo = () => {}
    globalThis.addEventListener = (type, fn, opt) => {
      win_listeners.set(type, fn)
      opt?.signal?.addEventListener?.(
        'abort',
        () => win_listeners.delete(type),
        {
          once: true
        }
      )
    }
    globalThis.removeEventListener = (type, fn) => {
      if (win_listeners.get(type) === fn) win_listeners.delete(type)
    }
    globalThis.DOMParser = function () {
      return {
        parseFromString: (html_str) => {
          const next_html = dom.makeNode('html'),
            next_head = dom.makeNode('head'),
            next_main = dom.makeNode('main'),
            p = dom.makeNode('p')
          next_head.querySelector = () => null
          next_head.querySelectorAll = () => []
          next_html.setAttribute('lang', 'en')
          next_html.setAttribute('data-out', 'doc/styl')
          next_main.className = 'SiteMain'
          p.textContent = html_str.includes('Styl') ? 'Styl Body' : 'Other'
          next_main.appendChild(p)
          next_main.childNodes = next_main.children
          return {
            title: 'Styl · WebC',
            documentElement: next_html,
            head: next_head,
            body: next_main,
            querySelector: (sel) =>
              sel === 'main.SiteMain' || sel === 'main' ? next_main : null,
            querySelectorAll: () => []
          }
        }
      }
    }
    globalThis.fetch = async (u) => ({
      ok: true,
      status: 200,
      headers: { get: () => 'text/html' },
      text: async () =>
        u.includes('styl')
          ? '<main class="SiteMain">Styl</main>'
          : '<main>X</main>'
    })

    try {
      delete globalThis[Symbol.for('webc.pjax')]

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

      // 2. ui/pjax swaps main, syncs html lang, and manages hook unmount/remount
      let mounts = 0,
        unmounts = 0
      const [go, un_pjax] = pjaxMod.pjaxInit([
        [pjaxMod.PJAX_MAIN, 'main.SiteMain'],
        [
          pjaxMod.PJAX_SWAP,
          (next_doc) =>
            nav_events.push(next_doc.documentElement.getAttribute('lang'))
        ]
      ])
      pjaxMod.pjaxHook('doc', (m) => {
        mounts += 1
        expect(m).toBe(main_el)
        return () => {
          unmounts += 1
        }
      })
      expect(mounts).toBe(1)

      await go('/en/doc/styl.html')
      expect(push_li).toEqual(['/en/doc/styl.html'])
      expect(unmounts).toBe(1)
      expect(mounts).toBe(2)
      expect(nav_events).toEqual(['en'])
      expect(dom.documentElement.getAttribute('lang')).toBe('en')
      expect(dom.title).toBe('Styl · WebC')
      expect(main_el.children[0].textContent).toBe('Styl Body')

      un_pjax()
      expect(unmounts).toBe(2)
    } finally {
      globalThis.document = prev.doc
      globalThis.location = prev.loc
      globalThis.history = prev.hist
      globalThis.fetch = prev.fetch
      globalThis.DOMParser = prev.DP
      globalThis.scrollTo = prev.scrollTo
      globalThis.addEventListener = prev.add
      globalThis.removeEventListener = prev.rm
      if (prev.pjax === undefined) delete globalThis[Symbol.for('webc.pjax')]
      else globalThis[Symbol.for('webc.pjax')] = prev.pjax
    }
  })

  test('ui/Menu, ui/Toc, ui/Timeline, ui/CmdTab, ui/scrollSpy, ui/lazyMount, mdHydrate, Badge, and DocGrid work and hydrate cleanly', async () => {
    const dom = makeDomShim()
    globalThis.document = dom

    langConf({
      lang_li,
      lang: 'zh',
      lang_map: { zh: 'zh.json', en: 'en.json' },
      prod_load: async (code) => dict_by_lang[code]
    })

    const un_badge = Badge(),
      un_grid = DocGrid()
    expect(typeof un_badge).toBe('function')
    expect(typeof un_grid).toBe('function')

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
      un_spy = scrollSpy([h2_a, h3_b], (idx) => spy_active.push(idx), sv, 100)
    expect(spy_active).toEqual([0])
    h2_a.rect = { top: -180 }
    h3_b.rect = { top: 40 }
    sv.emit('scroll')
    expect(spy_active).toEqual([0, 1])
    un_spy()

    // 2. Menu CSR & menuHydrate
    const menu_host = dom.makeNode('div'),
      menu_picked = [],
      [setMenuItems, setMenuActive, un_menu] = Menu(
        menu_host,
        'Docs',
        [
          ['Dev', '/doc/dev', true],
          ['Style', '/doc/styl', false, 3]
        ],
        (href) => menu_picked.push(href)
      ),
      m_items = findByClass(menu_host, 'MenuItem')
    expect(m_items.length).toBe(2)
    expect(m_items[0].classList.contains('A')).toBe(true)
    expect(m_items[1].classList.contains('L3')).toBe(true)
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
    const [setHydActive, un_hyd_menu] = menuHydrate(hyd_menu, (href) =>
      hyd_picks.push(href)
    )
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
      [setTocSrc, un_toc] = Toc(toc_host, 'TOC', article, sv, 100),
      toc_links = findByClass(toc_host, 'MenuItem')
    expect(toc_links.length).toBe(2)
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
    const un_hyd_toc = tocHydrate(static_toc, sv, 100)
    expect(st_a2.classList.contains('A')).toBe(true)
    un_hyd_toc()
    dom.getElementById = prev_get

    // 4. Timeline CSR & timelineHydrate drawer
    const tl_host = dom.makeNode('div'),
      tl_picks = [],
      [setTlGroups, setTlActive, un_tl] = Timeline(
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
        dom.body,
        (href) => tl_picks.push(href)
      )
    await tick()
    expect(findByClass(tl_host, 'Badge')[0].textContent).toBe('2')
    expect(findByClass(tl_host, 'TlCard').length).toBe(2)
    findByClass(tl_host, 'TlMobBtn')[0].emit('click')
    const tl_side = findByClass(dom.body, 'Side').at(-1)
    expect(tl_side.classList.contains('Open')).toBe(true)
    expect(findByClass(tl_side, 'Badge')[0].textContent).toBe('2')
    findByClass(tl_side, 'TlCard')[1].emit('click', {
      preventDefault: () => {}
    })
    expect(tl_picks).toEqual(['/blog/design'])
    expect(tl_side.classList.contains('Open')).toBe(false)
    setTlGroups([['2025', [['Init', '11-01', '/blog/init', false]]]])
    setTlActive('/blog/init')
    expect(findByClass(tl_host, 'TlCard')[0].classList.contains('A')).toBe(true)
    un_tl()
    expect(tl_host.children.length).toBe(0)

    const ssg_tl = dom.makeNode('aside'),
      ssg_head = dom.makeNode('div'),
      ssg_act = dom.makeNode('div'),
      ssg_btn = dom.makeNode('button'),
      ssg_track = dom.makeNode('nav'),
      ssg_yr = dom.makeNode('section'),
      ssg_card = dom.makeNode('a'),
      ssg_name = dom.makeNode('span')
    ssg_tl.className = 'Timeline'
    ssg_head.className = 'TlHead'
    ssg_act.className = 'TlAct'
    ssg_btn.className = 'Btn Pill TlMobBtn'
    ssg_track.className = 'TlTrack'
    ssg_yr.className = 'TlYear'
    ssg_card.className = 'TlCard A'
    ssg_card.setAttribute('href', '/blog/a')
    ssg_name.className = 'TlName'
    ssg_name.textContent = 'Post A'
    ssg_card.append(ssg_name)
    ssg_yr.append(ssg_card)
    ssg_track.append(ssg_yr)
    ssg_act.append(ssg_btn)
    ssg_head.append(ssg_act)
    ssg_tl.append(ssg_head, ssg_track)
    const ssg_tl_picks = [],
      un_hyd_tl = timelineHydrate(ssg_tl, dom.body, (href) =>
        ssg_tl_picks.push(href)
      )
    await tick()
    ssg_btn.emit('click')
    findByClass(findByClass(dom.body, 'Side').at(-1), 'TlCard')[0].emit(
      'click',
      { preventDefault: () => {} }
    )
    expect(ssg_tl_picks).toEqual(['/blog/a'])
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
        'online',
        'test_cmd_tab'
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

    // 6. lazyMount failure retry -> success + unmount
    let attempts = 0,
      lazy_cleaned = 0
    const lazy_host = dom.makeNode('div'),
      un_lazy = lazyMount(
        lazy_host,
        async () => {
          ++attempts
          if (attempts === 1) throw new Error('net')
          return {
            default: (h) => {
              const box = dom.makeNode('div')
              box.textContent = 'Mounted!'
              h.append(box)
              return () => {
                ++lazy_cleaned
              }
            }
          }
        },
        null,
        () => 'Retry me'
      )
    await tick()
    const retry_btn = findByClass(lazy_host, 'LoadErr')[0]
    expect(retry_btn.textContent).toBe('Retry me')
    retry_btn.emit('click')
    await tick()
    expect(lazy_host.children[0].textContent).toBe('Mounted!')
    un_lazy()
    expect(lazy_cleaned).toBe(1)
    expect(lazy_host.children.length).toBe(0)

    // 7. mdHydrate attaches Copy button onto pre.MdCode and cleans up
    const md_art = dom.makeNode('article'),
      md_pre = dom.makeNode('pre'),
      md_code = dom.makeNode('code')
    md_art.className = 'Md'
    md_pre.className = 'MdCode'
    md_code.textContent = 'bun test'
    md_pre.append(md_code)
    md_art.append(md_pre)
    md_art.querySelectorAll = () => [md_pre]
    md_pre.querySelector = () => md_code
    const un_hyd_md = mdHydrate(md_art)
    await tick()
    expect(findByClass(md_art, 'MdCodeWrap').length).toBe(1)
    expect(findByClass(md_art, 'Copy').length).toBe(1)
    un_hyd_md()
    un_grid()
    un_badge()
  })
})

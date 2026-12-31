import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  spyOn,
  test
} from 'bun:test'
import { cpSync, existsSync, mkdtempSync, rmSync, symlinkSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'
import { setImmediate as tick } from 'node:timers/promises'
import { ray_li } from '../ui/Captcha3d/js/aim.js'
import {
  BOARD_MS,
  AIM_MASK,
  TRIGGER,
  TICK_MS,
  ROUND_GAP,
  TRACE_LIMIT,
  FIELD_SIZE,
  HEIGHT as FLIGHT_HEIGHT,
  WIDTH as FLIGHT_WIDTH
} from '../ui/Captcha3d/js/rule.js'
import waitFor from './helper/waitFor.js'
import fakeClock from './helper/clock.js'
import {
  canvasShim,
  gpuRestore,
  challenge as testChallengeMake,
  flight,
  flight_ms
} from './helper/captcha.js'
import read from '@1-/read'
import write from '@3-/write'
import { CODE } from '@i18n.site/lang/CODE.js'
import { i18nFile } from '../pkg/compile/src/intl/transform.js'
import { dirSubList, walkFiles } from '../pkg/compile/src/scan.js'
import {
  i18nReg,
  init as initLang,
  setProdLoad,
  setLang
} from '../ui/$i18n/_.js'
import {
  $btn,
  $div,
  $esc,
  $find as findByClass,
  $one,
  $get,
  $has,
  $loadWait,
  $rm,
  $toggle,
  $unClear
} from '../ui/dom/_.js'
import pointOn from '../ui/dom/point.js'
import pointerBind from '../ui/dom/pointer.js'
import { makeDomShim } from './helper/dom.js'
import { uiPack } from './helper/pack.js'

let unLang

const RAW_POINT = 'pointerrawupdate',
  ROOT_DIR = resolve(import.meta.dirname, '..'),
  waitForClass = (host, name) => waitFor(() => $one(host, name), '.' + name),
  localizedDom = () => {
    const dom = makeDomShim()
    globalThis.document = dom
    globalThis.window = dom.defaultView
    globalThis.IntersectionObserver = class {
      observe() {}
      disconnect() {}
      takeRecords() {
        return []
      }
    }
    globalThis.getComputedStyle = () => ({ direction: dom.dir || 'ltr' })
    setProdLoad(async (code) => dict_by_lang[code])
    unLang = initLang(lang_li, 'zh', 'zh')
    return dom
  },
  tapOption = (option) =>
    option.parentNode.emit('click', { target: option.children[0] ?? option }),
  stageEntry = async (entry, target, manifest) => {
    const src = await read(entry),
      result = await i18nFile(src, entry, ROOT_DIR, 'zh', {
        mode: 'prod',
        manifest
      })
    write(
      target,
      (result?.code ?? src).replace(/^import '\.\/_\.styl'\n?/m, '')
    )
  }

let tmp_dir = '',
  captcha_dict,
  dict_by_lang = {},
  lang_li = [],
  Box,
  Captcha,
  PASS,
  RETRY,
  initCaptcha,
  netMod,
  Scroll,
  I18n,
  Input,
  i18nOpen,
  toast,
  toastRender,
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
  Search,
  Side,
  scrollHide,
  scrollSpy,
  spyScan,
  lazyMount,
  mdHydrate,
  linkMod,
  routerMod,
  barMod

beforeAll(async () => {
  tmp_dir = mkdtempSync(join(ROOT_DIR, '.cache-ui-test-'))
  symlinkSync(join(ROOT_DIR, 'ui/$i18n'), join(tmp_dir, '$i18n'))
  const [prod, dict] = await uiPack(ROOT_DIR)
  dict_by_lang = dict
  captcha_dict = prod.manifest['ui/Captcha']
  lang_li = prod.asset_li.map((a) => a.lang).sort()

  // Include private demo helpers, keeping one shared language runtime.
  const ui_root = join(ROOT_DIR, 'ui')
  for (const name of dirSubList(ui_root)) {
    if (name === '$i18n') continue
    const src_dir = join(ui_root, name),
      dst_dir = join(tmp_dir, name),
      entry = join(src_dir, '_.js')
    if (!existsSync(entry)) continue
    // Stage only supporting modules. The entry is rewritten below.
    cpSync(src_dir, dst_dir, {
      recursive: true,
      filter: (path) =>
        path !== entry &&
        !['demo', 'i18n', 'svg', 'cursor', '_.styl'].includes(basename(path))
    })
    await stageEntry(entry, join(dst_dir, '_.js'), prod.manifest)
    for (const file of walkFiles(dst_dir)) {
      if (!file.endsWith('.js') || basename(file) === '_.js') continue
      const source = file.replace(dst_dir, src_dir)
      if ((await read(source)).includes('$i18n'))
        await stageEntry(source, file, prod.manifest)
    }
  }

  // Bun tests use a deterministic worker in place of the browser's inline factory.
  const demo_dir = join(tmp_dir, 'Captcha/demo')
  for (const name of ['request.js', 'source.js'])
    cpSync(join(ROOT_DIR, 'ui/Captcha/demo', name), join(demo_dir, name))
  write(
    join(demo_dir, 'worker.js'),
    'export default () => new Worker(' +
      JSON.stringify(join(ROOT_DIR, 'test/helper/captchaWorker.js')) +
      ')'
  )
  Box = (await import(join(tmp_dir, 'Box', '_.js'))).default
  netMod = await import(join(tmp_dir, 'net', '_.js'))
  const cap_mod = await import(join(tmp_dir, 'Captcha', '_.js'))
  ;({ default: Captcha, PASS, RETRY, init: initCaptcha } = cap_mod)
  Scroll = (await import(join(tmp_dir, 'Scroll', '_.js'))).default
  const i18n_mod = await import(join(tmp_dir, 'I18n', '_.js'))
  I18n = i18n_mod.default
  i18nOpen = i18n_mod.i18nOpen
  Input = (await import(join(tmp_dir, 'Input', '_.js'))).default
  const toast_mod = await import(join(tmp_dir, 'Toast', '_.js'))
  toast = toast_mod.toast
  toastRender = toast_mod.toastRender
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
  linkMod = await import(join(tmp_dir, 'link', '_.js'))
  routerMod = await import(join(tmp_dir, 'router', '_.js'))
  barMod = await import(join(tmp_dir, 'Bar', '_.js'))
})

afterAll(() => {
  if (tmp_dir) rmSync(tmp_dir, { recursive: true, force: true })
})

afterEach(() => {
  gpuRestore()
  unLang?.()
  delete globalThis.document
  delete globalThis.window
  delete globalThis.IntersectionObserver
  delete globalThis.getComputedStyle
})

const demoLoad = async (name) => {
  const dir = 'ui/' + name + '/demo',
    [pack, dict] = await uiPack(ROOT_DIR, dir),
    path = join(tmp_dir, name, 'demo/_.js')
  pack.manifest[dir].id = dict_by_lang.zh.length
  await stageEntry(join(ROOT_DIR, dir, '_.js'), path, pack.manifest)
  setProdLoad(async (lang) => [...dict_by_lang[lang], ...dict[lang]])
  return (await import(path)).default
}

describe('ui/LinkMenu', () => {
  const link_li = [
      ['github', 'https://github.com/anydb-run/webc'],
      ['atomgit', 'https://atomgit.com/anydb/webc']
    ],
    mount = async (items) => {
      globalThis.document = makeDomShim()
      const { body } = document,
        { default: LinkMenu } = await import(join(tmp_dir, 'LinkMenu/_.js'))
      return [body, ...LinkMenu(body, items)]
    }

  test('omits an empty menu and opens a single link directly', async () => {
    const [empty, , clear] = await mount([])
    expect(empty.children).toHaveLength(0)
    clear()
    const [body, init, drop] = await mount(link_li.slice(0, 1)),
      [link] = body.children,
      before = $get(link, 'aria-label')
    expect($get(link, 'href')).toBe(link_li[0][1])
    expect($get(link, 'target')).toBe('_blank')
    init('Menu', ['New'])
    expect($get(link, 'aria-label')).not.toBe(before)
    drop()
    drop()
    expect(body.children).toHaveLength(0)
  })

  test('keeps native navigation, keyboard focus and open state across label changes', async () => {
    const [body, init, drop] = await mount(link_li),
      root = $one(body, 'DropMenu'),
      trigger = $one(root, 'DropTrigger'),
      panel = $one(root, 'DropPanel'),
      [first, last] = panel.children
    expect(panel.children.map((el) => $get(el, 'href'))).toEqual(
      link_li.map(([, href]) => href)
    )
    for (const el of panel.children) {
      expect($get(el, 'target')).toBe('_blank')
      expect($get(el, 'rel')).toContain('noopener')
    }
    globalThis.getComputedStyle = () => ({ direction: 'rtl' })
    trigger.rect = { left: 24, right: 90, top: 16, bottom: 60 }
    panel.rect = { width: 150, height: 100 }
    root.emit('keydown', { key: 'ArrowUp', target: trigger })
    expect(panel.style.left).toBe('24px')
    expect($get(trigger, 'aria-controls')).toBe(panel.id)
    trigger.rect = { left: 24, right: 90, top: 690, bottom: 734 }
    expect(last.focused).toBe(true)
    const before = $get(trigger, 'aria-label')
    init('Menu', ['A', 'B'])
    expect($get(trigger, 'aria-label')).not.toBe(before)
    expect(parseFloat(panel.style.top) + panel.rect.height).toBeLessThan(
      trigger.rect.top
    )
    expect(panel.popoverOpen).toBe(true)
    expect(last.focused).toBe(true)
    root.emit('keydown', { key: 'ArrowDown', target: last })
    expect(first.focused).toBe(true)
    root.emit('keyup', { key: 'Escape' })
    expect(trigger.focused).toBe(true)
    expect(panel.popoverOpen).toBe(false)
    trigger.emit('click')
    panel.emit('click', {
      target: last.children[0],
      preventDefault: () => {
        throw new Error('Native link cancelled')
      }
    })
    expect(panel.popoverOpen).toBe(false)
    trigger.emit('click')
    drop()
    drop()
    trigger.emit('click')
    expect(panel.popoverOpen).toBe(false)
    expect(body.children).toHaveLength(0)
  })
})

describe('ui/Load', () => {
  test('changing the row count preserves the running deadline and reopens a finished preview', async () => {
    using clock = fakeClock()
    const { body } = localizedDom(),
      demo = await demoLoad('Load'),
      drop = demo(body),
      preview = $one(body, 'Preview'),
      count = $one(body, 'RowCount').children[1],
      pin = $one(body, 'Switch').children[1],
      resize = (rows) => {
        count.value = String(rows)
        count.emit('input')
        expect(findByClass(preview, 'SkeletonRow')).toHaveLength(rows)
      }
    await tick()
    resize(4)
    $one(body, 'Btn').emit('click')
    clock.advance(2000)
    resize(12)
    expect(pin.checked).toBe(false)
    clock.advance(1000)
    expect($one(preview, 'Skeleton')).toBeNull()
    resize(3)
    expect(pin.checked).toBe(true)
    drop()
  })

  test('replaying the demo replaces its placeholder and cancels pending work', async () => {
    const { body } = localizedDom(),
      demo = await demoLoad('Load'),
      drop = demo(body),
      preview = $one(body, 'Preview'),
      first = $one(preview, 'Skeleton'),
      pin = $one(body, 'Switch').children[1],
      range = $one(body, 'Duration').children[1]
    await tick()
    expect(pin.checked).toBe(true)
    expect(range.value).toBe('3')
    range.value = '0.5'
    range.emit('input')
    range.emit('change')
    expect(range.getAttribute('aria-valuetext')).toContain('0.5')
    expect($one(preview, 'Skeleton')).toBe(first)
    expect(first.getAttribute('role')).toBe('status')
    expect(first.getAttribute('aria-busy')).toBe('true')
    expect(findByClass(preview, 'SkeletonRow')).toHaveLength(1)
    $one(body, 'Btn').emit('click')
    expect(first.parentNode).toBeNull()
    expect(pin.checked).toBe(false)
    pin.checked = true
    pin.emit('change')
    expect(findByClass(preview, 'Skeleton')).toHaveLength(1)
    drop()
    expect(body.children).toHaveLength(0)
  })

  test('demo reveals translated content once and stops a pending mount on close', async () => {
    const { body } = localizedDom(),
      { default: demoMount } = await import(join(tmp_dir, '_demo/mount.js')),
      mod = Promise.withResolvers(),
      zh = Promise.withResolvers(),
      en = Promise.withResolvers(),
      seen = [],
      mount = (stage) => {
        const off = i18nReg(0, (label) => {
          stage.textContent = label
          seen.push(label)
        })
        return () => {
          off()
          seen.push('closed')
        }
      }
    setProdLoad((lang) => (lang === 'zh' ? zh : en).promise)
    const drop = demoMount(body, () => mod.promise)
    expect(findByClass(body, 'SkeletonRow')).toHaveLength(1)
    mod.resolve({ default: mount })
    const stage = await waitForClass(body, 'DemoStage')
    expect(stage.inert).toBe(true)
    expect(findByClass(body, 'Skeleton')).toHaveLength(1)
    setLang('en')
    en.resolve(['ready'])
    await tick()
    expect(stage.inert).toBe(false)
    expect(stage.textContent).toBe('ready')
    expect(findByClass(body, 'Skeleton')).toHaveLength(0)
    drop()
    setLang('zh')
    const close = demoMount(body, () => mod.promise)
    await waitForClass(body, 'DemoStage')
    close()
    zh.resolve(['late'])
    await tick()
    expect(seen).toEqual(['ready', 'closed', 'closed'])
    expect(body.children).toHaveLength(0)
  })

  test('dictionary failure removes the unfinished demo and releases subscriptions', async () => {
    const { body } = localizedDom(),
      { default: demoMount } = await import(join(tmp_dir, '_demo/mount.js')),
      seen = []
    setProdLoad(async () => {
      throw Error('offline')
    })
    const drop = demoMount(
      body,
      async () => ({
        default: () => {
          const off = i18nReg(0, () => seen.push('render'))
          return () => {
            off()
            seen.push('closed')
          }
        }
      }),
      () => 'failed'
    )
    expect((await waitForClass(body, 'LoadErr')).textContent).toBe('failed')
    expect($one(body, 'DemoStage')).toBeNull()
    expect($one(body, 'Skeleton')).toBeNull()
    drop()
    expect(seen).toEqual(['closed'])
  })

  test('skeleton rows are bounded and a failed attempt can be retried without a second indicator', async () => {
    const { body } = localizedDom(),
      { default: skeleton } = await import(join(tmp_dir, 'Load/skeleton.js')),
      { lazyView } = await import(join(tmp_dir, 'lazyMount/_.js')),
      gate = Promise.withResolvers(),
      result = [],
      tasks = [gate.promise, 'ready'],
      drop = lazyView(
        body,
        () => tasks.shift(),
        (value) => {
          result.push(value)
        },
        { pending: skeleton(10000), target: body }
      )
    expect(findByClass(body, 'SkeletonRow')).toHaveLength(12)
    expect(findByClass(body, 'Load')).toHaveLength(0)
    expect(body.getAttribute('aria-busy')).toBe('true')
    gate.reject(Error('offline'))
    const retry = await waitForClass(body, 'LoadErr')
    expect(body.hasAttribute('aria-busy')).toBe(false)
    expect(findByClass(body, 'Skeleton')).toHaveLength(0)
    retry.emit('click')
    expect(result).toEqual(['ready'])
    expect(body.children).toHaveLength(0)
    drop()
  })
})

describe('ui/mermaid demo', () => {
  test('switches live diagrams, clears stale previews and restores drafts', async () => {
    const { body } = localizedDom(),
      demo = await demoLoad('mermaid'),
      drop = demo(body),
      tab_li = findByClass(body, 'TabBtn'),
      input = $one(body, 'Input'),
      output = $one(body, 'DemoOutput'),
      edit = (src) => {
        input.value = src
        input.emit('input')
      }
    await tick()
    expect(output.innerHTML).toContain('HIT')
    edit('graph LR; A-->B')
    expect(output.innerHTML).toContain('class="MmdE"')
    tapOption(tab_li[1])
    expect(output.innerHTML).toContain('503')
    edit('pie')
    expect(output.innerHTML).toBe('')
    expect($get(input, 'aria-invalid')).toBe('true')
    expect($one(body, 'DemoMsg').textContent).not.toBe('')
    $one(body, 'Btn').emit('click')
    expect(output.innerHTML).toContain('503')
    expect($get(input, 'aria-invalid')).toBe('')
    tapOption(tab_li[2])
    expect(output.innerHTML).toContain('class="MmdG"')
    tapOption(tab_li[0])
    expect(input.value).toBe('graph LR; A-->B')
    drop()
    expect(body.children).toHaveLength(0)
  })
})

describe('ui/math demo', () => {
  test('previews edits, keeps separate drafts and restores the current example', async () => {
    const { body } = localizedDom(),
      demo = await demoLoad('math'),
      drop = demo(body),
      tab_li = findByClass(body, 'TabBtn'),
      input = $one(body, 'Input'),
      reset = $one(body, 'Btn'),
      formula = $one(body, 'DemoOutput'),
      note = $one(body, 'DemoMsg'),
      original = input.value,
      edit = (tex) => {
        input.value = tex
        input.emit('input')
      }
    await tick()
    expect(input.tagName).toBe('TEXTAREA')
    expect(reset.disabled).toBe(true)
    expect(formula.innerHTML).toContain('<msqrt>')
    edit('x^3')
    expect(formula.innerHTML).toContain('<msup><mi>x</mi><mn>3</mn></msup>')
    expect(reset.disabled).toBe(false)
    tapOption(tab_li[1])
    expect(formula.innerHTML).toContain('∫')
    tapOption(tab_li[2])
    expect(formula.innerHTML).toContain('<mtable')
    tapOption(tab_li[3])
    expect(formula.innerHTML).toContain('≥')
    edit('\\unknown')
    expect(note.textContent).not.toBe('')
    expect($get(input, 'aria-invalid')).toBe('true')
    expect(formula.innerHTML).toBe('')
    edit(' ')
    expect($get(input, 'aria-invalid')).toBe('')
    expect(note.textContent).not.toBe('')
    reset.emit('click')
    expect(formula.innerHTML).toContain('≥')
    expect(note.textContent).toBe('')
    tapOption(tab_li[0])
    expect(input.value).toBe('x^3')
    reset.emit('click')
    expect(input.value).toBe(original)
    tapOption(tab_li[2])
    edit('y^2')
    drop()
    drop()
    expect(body.children).toHaveLength(0)
    edit('x')
    expect(formula.innerHTML).toContain('y^2')
    const unmount = demo(body)
    expect($one(body, 'Input').value).toBe('y^2')
    expect($get(findByClass(body, 'TabBtn')[2], 'aria-selected')).toBe('true')
    unmount()
  })
})

describe('ui/Confirm', () => {
  test('explicit acceptance, default cancellation, copy updates and focus restoration', async () => {
    const dom = localizedDom(),
      { default: Confirm, confirmOpen } = await import(
        join(tmp_dir, 'Confirm/_.js')
      ),
      trigger = dom.makeNode('button'),
      first = (cls) => findByClass(dom.body, cls)[0]
    dom.activeElement = trigger
    const result = Confirm('刷新令牌？')
    await tick()
    const [cancel, ok] = first('ConfirmActions').children
    expect(cancel.focused).toBe(true)
    expect(first('BoxCard').getAttribute('aria-labelledby')).toBe(
      first('BoxTitle').id
    )
    expect(first('BoxCard').hasAttribute('aria-describedby')).toBe(false)
    first('ConfirmActions').emit('keydown', { key: 'Tab', target: cancel })
    expect(ok.focused).toBe(true)
    ok.emit('click')
    cancel.emit('click')
    expect(await result).toBe(true)
    expect(trigger.focused).toBe(true)
    expect(dom.body.children).toHaveLength(0)

    const [pending, init, close] = confirmOpen(
        '删除？',
        '不可撤销',
        '删除',
        '保留'
      ),
      card = first('BoxCard'),
      [keep, remove] = first('ConfirmActions').children
    await tick()
    expect(card.getAttribute('aria-describedby')).toBe(
      first('ConfirmDetail').id
    )
    const before = [keep.textContent, remove.textContent]
    setLang('en')
    init('Remove?', '<b>Permanent</b>', 'Remove', 'Keep')
    await tick()
    expect(first('BoxCard')).toBe(card)
    expect(first('ConfirmDetail').textContent).toBe('<b>Permanent</b>')
    expect(first('ConfirmDetail').children).toHaveLength(0)
    expect(first('ConfirmActions').children[1]).toBe(remove)
    expect([keep.textContent, remove.textContent]).not.toEqual(before)
    init('Continue?')
    expect(card.hasAttribute('aria-describedby')).toBe(false)
    keep.emit('click')
    close()
    expect(await pending).toBe(false)
    expect(dom.body.children).toHaveLength(0)
  })

  test('stacked dialogs and individual cancellation settle independently', async () => {
    const dom = localizedDom(),
      { default: Confirm, confirmOpen } = await import(
        join(tmp_dir, 'Confirm/_.js')
      ),
      find = (cls) => findByClass(dom.body, cls),
      first = Confirm('First'),
      second = Confirm('Second')
    await tick()
    expect(find('Confirm')).toHaveLength(2)
    expect(find('BoxTitle')[0].id).not.toBe(find('BoxTitle')[1].id)
    dom.body.emit('keyup', { key: 'Escape', target: dom.body })
    expect(await second).toBe(false)
    expect(find('Confirm')).toHaveLength(1)
    find('ConfirmActions')[0].children[1].emit('click')
    expect(await first).toBe(true)
    for (const cls of ['Mask', 'X']) {
      const pending = Confirm('Continue?')
      find(cls)[0].emit('click')
      expect(await pending).toBe(false)
    }
    const [result, , close] = confirmOpen('Close')
    close()
    close()
    expect(await result).toBe(false)
    expect(dom.body.children).toHaveLength(0)
  })

  test('demo asks before changing status and cleans up a pending dialog on unmount', async () => {
    const dom = localizedDom(),
      demo = await demoLoad('Confirm'),
      first = (cls) => findByClass(dom.body, cls)[0]
    for (let i = 0; i < 2; ++i) {
      const drop = demo(dom.body)
      await tick()
      const [refresh, remove] = first('DemoRow').children
      expect(first('Confirm')).toBeUndefined()
      refresh.emit('click')
      refresh.emit('click')
      expect(findByClass(dom.body, 'Confirm')).toHaveLength(1)
      expect(first('BoxTitle').textContent).not.toBe('')
      first('ConfirmActions').children[1].emit('click')
      await tick()
      const refreshed = first('DemoMsg').textContent
      expect(refreshed).not.toBe('')
      remove.emit('click')
      expect(findByClass(dom.body, 'Confirm')).toHaveLength(1)
      first('Mask').emit('click')
      await tick()
      const cancelled = first('DemoMsg').textContent
      expect(cancelled).not.toBe('')
      expect(cancelled).not.toBe(refreshed)
      remove.emit('click')
      drop()
      drop()
      await tick()
      expect(dom.body.children).toHaveLength(0)
    }
  })
})

describe('UI', () => {
  test('ui/Box renders modal card, updates localized close label, and handles mask/X/Esc close', async () => {
    const dom = localizedDom()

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
    expect(x_btn.tagName).toBe('BUTTON')
    const close_title = x_btn.getAttribute('title')
    expect(close_title).toBeTruthy()
    expect(x_btn.getAttribute('aria-label')).toBeTruthy()

    setLang('en')
    await tick()
    expect(x_btn.getAttribute('title')).not.toBe(close_title)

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

  test('full boxes track the visual viewport until dismissal and leave ordinary boxes alone', async () => {
    const dom = localizedDom(),
      { default: FullBox } = await import(join(tmp_dir, 'Box', 'full.js')),
      viewport = dom.makeNode('div'),
      old = globalThis.visualViewport,
      calls = []
    globalThis.visualViewport = viewport
    viewport.height = 740
    try {
      const close = FullBox(
          () => () => calls.push('child'),
          dom.body,
          () => calls.push('closed')
        ),
        card = $one(dom.body, 'BoxCard'),
        normal = Box(() => {}, dom.body),
        [, other] = findByClass(dom.body, 'BoxCard')
      expect(card.style['--box-viewport-height']).toBe('740px')
      viewport.height = 410
      viewport.emit('resize')
      expect(card.style['--box-viewport-height']).toBe('410px')
      expect(other.style['--box-viewport-height']).toBeUndefined()
      normal()
      close()
      close()
      viewport.height = 740
      viewport.emit('resize')
      expect(card.style['--box-viewport-height']).toBe('410px')
      expect(calls).toEqual(['child', 'closed'])
    } finally {
      if (old === undefined) delete globalThis.visualViewport
      else globalThis.visualViewport = old
    }
  })

  test('global and local point subscribers share one source until the last teardown', () => {
    const dom = makeDomShim()
    globalThis.document = dom
    const add = spyOn(dom, 'addEventListener'),
      remove = spyOn(dom, 'removeEventListener'),
      host = dom.makeNode('button'),
      child = dom.makeNode('canvas'),
      seen = [],
      local = (event) => seen.push(event),
      off = pointOn(dom, (event) => seen.push(event)),
      leave = pointOn(host, local)
    host.append(child)
    expect(pointOn(host, local)).toBe(leave)
    expect(add).toHaveBeenCalledTimes(1)
    const [move] = add.mock.calls[0]
    dom.emit(move, { target: child })
    expect(seen).toHaveLength(2)
    expect(seen[0]).toBe(seen[1])
    dom.emit(move, { target: dom.body })
    expect(seen).toHaveLength(3)
    off()
    expect(remove).not.toHaveBeenCalled()
    dom.emit(move, { target: child })
    expect(seen).toHaveLength(4)
    leave()
    leave()
    expect(remove).toHaveBeenCalledTimes(1)
    dom.emit(move, { target: child })
    expect(seen).toHaveLength(4)
  })

  test('pointerBind with null move binds only termination listeners and cleans them up', () => {
    const dom = makeDomShim()
    globalThis.document = dom
    const doc_add = spyOn(dom, 'addEventListener'),
      target = dom.makeNode('button'),
      ended = [],
      stop = pointerBind(target, null, (e) => ended.push(e.type))
    expect(doc_add).not.toHaveBeenCalled()
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
      target.emit(type, { type })
    expect(ended).toEqual(['pointerup', 'pointercancel', 'lostpointercapture'])
    stop()
    target.emit('pointerup', { type: 'pointerup' })
    expect(ended).toHaveLength(3)
  })

  test('fallback point input preserves captured touches and ignores a tap echo', () => {
    const dom = makeDomShim()
    delete dom.onpointerrawupdate
    globalThis.document = dom
    const target = dom.makeNode('button'),
      seen = [],
      stop = pointOn(target, (event) => seen.push(event)),
      touch = (identifier, clientX) => ({
        identifier,
        clientX,
        clientY: 8,
        target
      }),
      first = touch(7, 15),
      second = touch(9, 55)
    dom.emit('touchstart', { changedTouches: [first, second] })
    dom.emit('touchmove', {
      changedTouches: [touch(7, 17)],
      timeStamp: 30,
      isTrusted: false
    })
    expect(seen[0]).toMatchObject({
      isPrimary: true,
      isTrusted: false,
      timeStamp: 30,
      buttons: 1
    })
    dom.emit('gotpointercapture', {
      ...second,
      pointerId: 42,
      pointerType: 'touch',
      isPrimary: false
    })
    dom.emit('touchmove', { changedTouches: [touch(9, 10)] })
    expect(seen[1]).toMatchObject({
      pointerId: 42,
      isPrimary: false,
      clientX: 10
    })
    dom.emit('touchend', { changedTouches: [first, second], timeStamp: 100 })
    dom.emit('mousemove', { ...first, timeStamp: 120 })
    expect(seen).toHaveLength(2)
    dom.emit('mousemove', { ...first, clientX: 28, timeStamp: 125, buttons: 0 })
    expect(seen[2]).toMatchObject({
      pointerType: 'mouse',
      timeStamp: 125,
      buttons: 0
    })
    stop()
    dom.emit('mousemove', { ...second, timeStamp: 130 })
    expect(seen).toHaveLength(3)
  })

  test('ui/Scroll drives vertical and horizontal virtual scrollbars on Web', async () => {
    const dom = makeDomShim()
    globalThis.document = dom

    const host = dom.makeNode('div'),
      [inner, sync, unmount] = Scroll(host, 'v')

    const root = findByClass(host, 'Scroll')[0],
      view = findByClass(root, 'View')[0]

    // When content fits viewport, bar stays detached
    view.clientHeight = 200
    inner.scrollHeight = 150
    sync()
    expect(findByClass(root, 'ScrollBar').length).toBe(0)

    // Overflow activates bar and sizes thumb proportionally: max(16, round(200*200/800)) = 50
    inner.scrollHeight = 800
    sync()
    const bar = findByClass(root, 'ScrollBar')[0],
      si = findByClass(bar, 'Si')[0]
    expect(bar.parentNode).toBe(root)
    expect(si.style.height).toBe('50px')
    expect(si.style.top).toBe('3px')

    // Scrolling updates thumb position and reveals bar
    view.scrollTop = 300
    view.emit('scroll')
    expect(si.style.top).toBe('75px')

    // Dragging thumb adjusts scrollTop and cleans drag classes on pointerup
    si.clientHeight = 50
    let capture
    bar.setPointerCapture = (id) => {
      capture = id
    }
    let stop_called = false
    bar.emit('pointerdown', {
      target: si,
      clientY: 75,
      pointerId: 1,
      stopPropagation: () => {
        stop_called = true
      }
    })
    expect(stop_called).toBe(true)
    expect(capture).toBe(1)
    expect(bar.classList.contains('Drag')).toBe(true)

    dom.emit(RAW_POINT, { target: bar, clientY: 147, pointerId: 9 })
    bar.emit('pointerup', { pointerId: 9 })
    expect(view.scrollTop).toBe(300)
    expect(bar.classList.contains('Drag')).toBe(true)
    dom.emit(RAW_POINT, { target: bar, clientY: 147, pointerId: 1 })
    expect(view.scrollTop).toBe(600)

    bar.emit('pointerup', { pointerId: 1 })
    expect(bar.classList.contains('Drag')).toBe(false)

    // Track click jumps scrollTop
    bar.rect = { top: 0, left: 0, width: 13, height: 200 }
    bar.emit('pointerdown', { clientY: 28, pointerId: 2 })
    bar.emit('pointercancel', { pointerId: 2 })
    expect(bar.classList.contains('Drag')).toBe(false)
    expect(view.scrollTop).toBe(0)
    bar.emit('pointerdown', { clientY: 28, pointerId: 3 })
    inner.scrollHeight = 100
    sync()
    dom.emit(RAW_POINT, { target: bar, clientY: 152, pointerId: 3 })
    expect(view.scrollTop).toBe(0)
    unmount()
    expect(host.children.length).toBe(0)

    // Horizontal scrollbar sanity check
    const h_host = dom.makeNode('div'),
      [h_inner, h_sync, h_unmount] = Scroll(h_host, 'h'),
      h_root = findByClass(h_host, 'Scroll')[0],
      h_view = findByClass(h_root, 'View')[0]

    globalThis.getComputedStyle = () => ({ direction: 'ltr' })
    h_view.clientWidth = 200
    h_inner.scrollWidth = 1000
    h_sync()
    const h_si = findByClass(h_root, 'Si')[0]
    expect(h_si.style.width).toBe('40px')
    h_view.scrollLeft = 400
    h_view.emit('scroll')
    expect(h_si.style.left).toBe('80px')
    globalThis.getComputedStyle = () => ({ direction: 'rtl' })
    h_view.scrollLeft = 0
    h_sync()
    expect(h_si.style.left).toBe('157px')
    h_view.scrollLeft = -800
    h_view.emit('scroll')
    expect(h_si.style.left).toBe('3px')
    h_unmount()
  })

  test('Scroll observes both dimensions and disconnects on unmount', () => {
    const dom = localizedDom(),
      [inner, , unmount] = Scroll(dom.body),
      view = inner.parentNode,
      root = view.parentNode
    view.clientHeight = 200
    inner.scrollHeight = 800
    inner.emit('resize')
    const thumb = findByClass(root, 'Si')[0]
    thumb.clientHeight = 50
    view.clientHeight = 400
    view.scrollTop = 400
    view.emit('resize')
    expect(thumb.style.height).toBe('200px')
    expect(thumb.style.top).toBe('197px')
    inner.scrollHeight = 401
    view.scrollTop = 1
    inner.emit('resize')
    expect(parseInt(thumb.style.top) + parseInt(thumb.style.height)).toBe(397)
    unmount()
    inner.emit('resize')
    view.emit('resize')
    expect(findByClass(root, 'ScrollBar')).toHaveLength(0)
  })

  test('ui/I18n opens @i18n.site/lang list inside Box + Scroll and switches active language live', async () => {
    const dom = localizedDom(),
      host = dom.makeNode('div'),
      picked_li = [],
      unmount = I18n(host, CODE, dom.body, (code) => picked_li.push(code))

    await tick()
    const trigger = findByClass(host, 'I18nBtn')[0]
    const trigger_label = trigger.getAttribute('aria-label')
    expect(trigger_label).toBeTruthy()

    // Click trigger button to open Box modal with Scroll virtual scrollbar + all @i18n.site/lang entries
    trigger.emit('click')
    expect(findByClass(dom.body, 'Load')).toHaveLength(1)
    await waitForClass(dom.body, 'LangBtn')
    await tick()

    const box = findByClass(dom.body, 'Box')[0]
    expect(box.classList.contains('Wide')).toBe(true)
    expect(findByClass(box, 'Title')[0].textContent).not.toBe('')

    const scroll_root = findByClass(box, 'Scroll')[0],
      scroll_view = findByClass(scroll_root, 'View')[0],
      scroll_inner = findByClass(scroll_root, 'Inner')[0]

    expect(scroll_root.classList.contains('List')).toBe(true)
    // Simulate bounded modal height overflow and scroll to attach & reveal virtual scrollbar
    scroll_view.clientHeight = 260
    scroll_inner.scrollHeight = 960
    scroll_view.emit('resize')
    scroll_view.scrollTop = 120
    scroll_view.emit('scroll')
    const scroll_bar = findByClass(scroll_root, 'ScrollBar')[0]
    expect(scroll_bar.parentNode).toBe(scroll_root)

    const lang_btn_li = findByClass(box, 'LangBtn')
    expect(lang_btn_li.length).toBe(CODE.length)

    const zh_btn = lang_btn_li.find((b) => b.lang === 'zh'),
      en_btn = lang_btn_li.find((b) => b.lang === 'en')
    expect(zh_btn.classList.contains('Main')).toBe(true)
    expect(en_btn.classList.contains('Main')).toBe(false)

    // Pick English -> updates active language, fires callback, closes Box, updates trigger aria-label
    en_btn.parentNode.emit('click', { target: en_btn })
    await tick()
    expect(picked_li).toEqual(['en'])
    expect(findByClass(dom.body, 'Box').length).toBe(0)
    expect(trigger.getAttribute('aria-label')).not.toBe(trigger_label)

    // Direct i18nOpen call highlights newly active 'en' button
    const close_direct = i18nOpen(dom.body, CODE)
    expect(findByClass(dom.body, 'Load')).toHaveLength(0)
    expect(findByClass(dom.body, 'LangBtn')).toHaveLength(CODE.length)
    await tick()
    const box2 = findByClass(dom.body, 'Box')[0],
      en_btn2 = findByClass(box2, 'LangBtn').find((b) => b.lang === 'en')
    expect(en_btn2.classList.contains('Main')).toBe(true)

    close_direct()
    unmount()
    expect(host.children.length).toBe(0)
  })

  test('a dialog scope stacks dialogs and dismisses only its remaining layers', async () => {
    const dom = localizedDom(),
      { boxScope, boxDialog } = await import(join(tmp_dir, 'Box', '_.js')),
      closed = [],
      [open, dismiss] = boxScope((name) =>
        boxDialog(() => () => closed.push(name))
      ),
      outside = Box(() => {}),
      first = open('first'),
      second = open('second')
    expect(findByClass(dom.body, 'Box')).toHaveLength(3)
    dom.body.emit('keyup', { key: 'Escape' })
    expect(await second).toBe(false)
    expect(closed).toEqual(['second'])
    expect(findByClass(dom.body, 'Box')).toHaveLength(2)
    const third = open('third')
    dismiss()
    dismiss()
    expect(await Promise.all([first, third])).toEqual([false, false])
    expect(closed).toEqual(['second', 'third', 'first'])
    expect(findByClass(dom.body, 'Box')).toHaveLength(1)
    outside()
  })

  test('a dialog scope keeps the top layer when the lower dialog finishes first', async () => {
    const dom = localizedDom(),
      { boxScope, boxDialog } = await import(join(tmp_dir, 'Box', '_.js')),
      [open, dismiss] = boxScope(boxDialog)
    let finish
    const lower = open((_, done) => {
        finish = done
      }),
      upper = open(() => {})
    finish(true)
    expect(await lower).toBe(true)
    expect(findByClass(dom.body, 'Box')).toHaveLength(1)
    dismiss()
    expect(findByClass(dom.body, 'Box')).toHaveLength(0)
    expect(await upper).toBe(false)
  })

  test('Box and Toast remove failed renders and preserve the original error', () => {
    const dom = localizedDom(),
      failure = new Error('render failed'),
      fail = () => {
        throw failure
      }
    expect(() => Box(fail)).toThrow(failure)
    expect(() => toastRender(fail, 0)).toThrow(failure)
    expect(findByClass(dom.body, 'Box')).toHaveLength(0)
    expect(findByClass(dom.body, 'ToastStack')).toHaveLength(0)
  })

  test('Box and Toast clean up a child that closes itself during render', () => {
    const dom = localizedDom(),
      calls = [],
      render = (host, close) => {
        close(true)
        return () => calls.push(host.className)
      },
      close_box = Box(render, dom.body),
      close_toast = toastRender(render, 0)
    expect(calls).toEqual(['BoxCard', 'Body'])
    close_box()
    close_toast(true)
    expect(calls.length).toBe(2)
    expect(findByClass(dom.body, 'Box').length).toBe(0)
    expect(findByClass(dom.body, 'ToastStack').length).toBe(0)
  })

  test('ui/Toast stacks notifications, localizes close label, and cleans up empty stack', async () => {
    using clock = fakeClock()
    const dom = localizedDom(),
      c1 = toast('Hello Toast', 0),
      c2 = toastErr('Error Toast', 0)

    await tick()
    const stack_li = findByClass(dom.body, 'ToastStack'),
      item_li = findByClass(dom.body, 'Toast')
    expect(stack_li.length).toBe(1)
    expect(item_li.length).toBe(2)
    expect(item_li[1].classList.contains('Err')).toBe(true)

    const x_li = findByClass(dom.body, 'X')
    expect(x_li[0].tagName).toBe('BUTTON')
    const close_title = x_li[0].getAttribute('title')
    expect(close_title).toBeTruthy()

    setLang('en')
    await tick()
    expect(x_li[0].getAttribute('title')).not.toBe(close_title)

    x_li[0].emit('click')
    expect(item_li[0].classList.contains('Out')).toBe(true)
    clock.advance(240)
    expect(findByClass(dom.body, 'Toast').length).toBe(1)

    // Auto-dismiss timeout applies exit animation then cleans remaining toast + stack
    let timed_clean = 0
    toastRender(
      () => () => {
        ++timed_clean
      },
      0.01
    )
    c2()
    clock.advance(10)
    for (const rem of findByClass(dom.body, 'Toast')) {
      expect(rem.classList.contains('Out')).toBe(true)
    }
    clock.advance(240)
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

      const [setVal, setTabLabels, unmount] = Tab(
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

      setTabLabels(['First', 'Second'])
      expect(btn_li[0].textContent).toBe('First')
      expect(btn_li[1].textContent).toBe('Second')
      setTabLabels(['Uno'])
      expect(btn_li[0].textContent).toBe('Uno')

      tapOption(btn_li[0])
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

  test('tabs without storage keep the requested selection even with an empty option', () => {
    const { body } = localizedDom(),
      [, , drop] = Tab(
        body,
        [
          ['', 'All'],
          ['new', 'New']
        ],
        'new'
      ),
      [all, recent] = findByClass(body, 'TabBtn')
    expect($has(recent, 'A')).toBe(true)
    tapOption(all)
    expect($has(all, 'A')).toBe(true)
    drop()
  })

  test('lazy tabs mount each selected panel once and release only visited panels', () => {
    const dom = localizedDom(),
      seen = [],
      released = [],
      [select, , unmount] = Tab(
        dom.body,
        ['a', 'b', 'c'].map((value) => [
          value,
          value,
          () => {
            seen.push(value)
            return () => released.push(value)
          }
        ]),
        'b',
        null,
        '',
        true
      )
    expect(seen).toEqual(['b'])
    select('a', false)
    select('b')
    expect(seen).toEqual(['b', 'a'])
    unmount()
    expect(released).toEqual(['a', 'b'])
  })

  test('arrow navigation skips composed and handled keys and wraps both ways', async () => {
    const dom = localizedDom(),
      { cycleIndex, horizontalStep, verticalStep } = await import(
        join(tmp_dir, 'key/_.js')
      )
    let calls = 0
    const key = { key: 'ArrowUp', preventDefault: () => ++calls }
    expect(verticalStep({ ...key, isComposing: true })).toBe(0)
    expect(verticalStep({ ...key, defaultPrevented: true })).toBe(0)
    expect(horizontalStep(key)).toBe(0)
    expect(calls).toBe(0)
    expect(verticalStep(key)).toBe(-1)
    dom.dir = 'rtl'
    expect(horizontalStep({ ...key, key: 'ArrowLeft' })).toBe(1)
    expect(calls).toBe(2)
    expect(cycleIndex(0, -1, 3)).toBe(2)
    expect(cycleIndex(2, 1, 3)).toBe(0)
    expect(cycleIndex(-1, -1, 3)).toBe(2)
    expect(cycleIndex(-1, 1, 0)).toBe(-1)
  })

  test('CmdTab preserves nested controls, handles stale preferences and supports plain commands', () => {
    const dom = localizedDom(),
      host = dom.makeNode('div'),
      store = new Map([['pkg', 'obsolete']]),
      prev = globalThis.localStorage
    globalThis.localStorage = {
      getItem: (key) => store.get(key) ?? null,
      setItem: (key, value) => store.set(key, value)
    }
    try {
      const [labels, refresh, unmount] = CmdTab(host, [
          [
            'pkg',
            'Install',
            [
              ['bun', 'Bun'],
              ['npm', 'npm']
            ],
            (pm) => pm + ' i',
            'sh',
            'pkg'
          ],
          ['run', 'Run', [], (value) => 'start' + value]
        ]),
        option = findByClass(host, 'Opt')[1],
        code = findByClass(host, 'Code')
      expect(code[0].children[0].textContent).toBe('bun i')
      labels(['安装'])
      expect(findByClass(host, 'Opt')[1]).toBe(option)
      expect(findByClass(host, 'CmdLbl')[1].textContent).toBe('Run')
      const [first, second] = findByClass(host, 'TabBtn')
      first.parentNode.emit('keydown', {
        target: findByClass(first, 'Val')[0],
        key: 'End'
      })
      expect($has(first, 'A')).toBe(true)
      tapOption(second)
      expect($has(second, 'A')).toBe(true)
      tapOption(first)
      tapOption(option)
      refresh()
      expect(store.get('pkg')).toBe('npm')
      expect(code[0].children[0].textContent).toBe('npm i')
      expect(code[1].children[0].textContent).toBe('start')
      unmount()
    } finally {
      if (prev) globalThis.localStorage = prev
      else delete globalThis.localStorage
    }
  })

  test('BoxMd shows Load immediately and ignores late documents on language change and close', async () => {
    const dom = localizedDom(),
      { mdDialog } = await import(join(tmp_dir, 'BoxMd/_.js')),
      request_li = [],
      load = (lang, signal) => {
        const { promise, resolve } = Promise.withResolvers()
        request_li.push([lang, signal, resolve])
        return promise
      },
      [done, close] = mdDialog(load),
      card = findByClass(dom.body, 'BoxCard')[0]
    try {
      expect(findByClass(card, 'Load')).toHaveLength(1)
      expect(card.getAttribute('aria-busy')).toBe('true')
      expect(findByClass(card, 'Scroll')).toHaveLength(0)
      await tick()
      setLang('en')
      await tick()
      const [[zh, first, finish], [en, second, late]] = request_li
      expect([zh, en]).toEqual(['zh', 'en'])
      expect(first.aborted).toBe(true)
      finish(['/docs/zh.md', '# Stale'])
      await tick()
      expect(findByClass(card, 'Load')).toHaveLength(1)
      expect(findByClass(card, 'BoxTitle')).toHaveLength(0)
      close()
      expect(await done).toBe(false)
      expect(second.aborted).toBe(true)
      late(['/docs/en.md', '# Closed'])
      await tick()
      expect(findByClass(card, 'Scroll')).toHaveLength(0)
      expect(findByClass(dom.body, 'Box')).toHaveLength(0)
    } finally {
      close()
    }
  })

  test('TabLine shares tab navigation, keeps the selected value on relabel and cleans up', async () => {
    const dom = localizedDom(),
      { default: TabLine } = await import(join(tmp_dir, 'TabLine', '_.js')),
      seen = [],
      [init, setVal, drop] = TabLine(dom.body, [0, 1, 2], 0, (...args) =>
        seen.push(args)
      ),
      nav = findByClass(dom.body, 'TabNav')[0],
      [a, b, c] = findByClass(dom.body, 'TabBtn')
    init('Reading', ['Recent', 'Saved', 'History'])
    expect(nav.getAttribute('role')).toBe('tablist')
    expect(a.getAttribute('aria-selected')).toBe('true')
    expect(findByClass(dom.body, 'Panels')).toHaveLength(0)
    nav.emit('keydown', { target: a, key: 'End', defaultPrevented: true })
    setVal(99)
    expect(seen).toHaveLength(0)
    nav.emit('keydown', { target: a, key: 'ArrowLeft' })
    expect(c.focused).toBe(true)
    expect(c.getAttribute('aria-selected')).toBe('true')
    expect(a.getAttribute('tabindex')).toBe('-1')
    const labels = ['最近', '收藏', '历史']
    init('阅读', labels)
    expect(c.textContent).toBe(labels[2])
    expect(c.classList.contains('A')).toBe(true)
    nav.emit('keydown', { target: c, key: 'Home' })
    nav.emit('keydown', { target: a, key: 'End' })
    dom.dir = 'rtl'
    nav.emit('keydown', { target: c, key: 'ArrowRight' })
    tapOption(b)
    setVal(0, false)
    tapOption(b)
    expect(seen).toEqual([
      [2, true],
      [0, true],
      [2, true],
      [1, true],
      [1, false]
    ])
    drop()
    expect(dom.body.children).toHaveLength(0)
    tapOption(a)
    expect(seen).toHaveLength(5)
  })

  test('Pop, Back and headings update in place and release their nodes', async () => {
    const dom = localizedDom(),
      host = dom.makeNode('div'),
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
    expect(back_el.getAttribute('aria-label')).toBeTruthy()
    back_el.emit('click', { preventDefault: () => {} })
    expect(back_taps).toBe(1)

    const [initH1, un_h1] = H1(host)
    initH1('WebC', 'Intro')
    expect(host.children.some((c) => c.className === 'H1')).toBe(true)
    initH1('Updated', 'Brief')
    expect(findByClass(host, 'Brief')[0].textContent).toBe('Brief')

    const [setO, un_o] = O(host, 'Sec', (extra) => {
      extra.textContent = 'R'
    })
    setO('Section')
    expect(findByClass(host, 'O')[0].children[0].textContent).toBe('Section')

    un_o()
    un_h1()
    un_back()
    un_pop()
    expect(host.children).toHaveLength(0)
  })

  test('Card keeps the selection when labels change', () => {
    const dom = localizedDom(),
      host = dom.body
    const picked_li = [],
      [initCards, setCardActive, un_card] = Card(host, (item) =>
        picked_li.push(item[0])
      )
    initCards(
      [
        ['Copy', 'Copy btn', '/Copy'],
        ['Tab', 'Tab view', '/Tab']
      ],
      1
    )
    setCardActive(1)
    let card_li = findByClass(host, 'Card')
    expect(card_li.length).toBe(2)
    expect(card_li[1].classList.contains('A')).toBe(true)
    initCards([
      ['Copy2', 'Copy btn 2', '/Copy'],
      ['Tab2', 'Tab view 2', '/Tab']
    ])
    card_li = findByClass(host, 'Card')
    expect(card_li[1].classList.contains('A')).toBe(true)
    tapOption(card_li[0])
    expect(picked_li).toEqual(['Copy2'])

    un_card()
    expect(host.children).toHaveLength(0)
  })

  test('Select handles keyboard picks, relabeling and invalid values', () => {
    const dom = localizedDom(),
      host = dom.body
    const sel_changes = []
    const {
      setVal,
      getVal,
      init: initSelect,
      unmount: un_sel
    } = Select(host, (v) => sel_changes.push(v))
    initSelect(
      [
        ['bun', 'bun'],
        ['npx', 'npx'],
        ['deno', 'deno']
      ],
      'bun'
    )
    expect(getVal()).toBe('bun')
    const sel_el = findByClass(host, 'Select')[0],
      sel_trig = findByClass(sel_el, 'Val')[0],
      sel_opt_li = findByClass(sel_el, 'Opt')
    sel_trig.emit('click', { stopPropagation: () => {} })
    const panel = findByClass(sel_el, 'SelMenu')[0]
    expect(panel.popoverOpen).toBe(true)
    expect(sel_trig.getAttribute('aria-expanded')).toBe('true')
    dom.defaultView.emit('resize')
    expect(panel.popoverOpen).toBe(false)
    expect(sel_trig.getAttribute('aria-expanded')).toBe('false')
    sel_trig.emit('keydown', { key: 'ArrowDown' })
    expect(panel.popoverOpen).toBe(true)
    sel_trig.emit('keydown', { key: 'ArrowDown', isComposing: true })
    expect(getVal()).toBe('bun')
    tapOption(sel_opt_li[1])
    expect(sel_trig.focused).toBe(true)
    expect(sel_trig.getAttribute('aria-expanded')).toBe('false')
    expect(getVal()).toBe('npx')
    setVal('deno', true)
    expect(getVal()).toBe('deno')
    expect(sel_changes).toEqual(['npx', 'deno'])
    initSelect([
      ['bun', 'Bun CLI'],
      ['deno', 'Deno CLI']
    ])
    expect(sel_trig.children[0].textContent).toBe('Deno CLI')
    initSelect(
      [
        ['bun', 'Bun'],
        ['deno', 'Deno']
      ],
      'bun'
    )
    expect(getVal()).toBe('bun')
    expect(sel_changes).toEqual(['npx', 'deno'])
    sel_trig.emit('click')
    initSelect([])
    expect(panel.popoverOpen).toBe(false)
    expect(sel_trig.disabled).toBe(true)
    expect(getVal()).toBe('')
    expect(sel_trig.children[0].textContent).toBe('')
    initSelect(
      [
        ['bun', 'Bun', 0],
        ['node', 'Node']
      ],
      'missing'
    )
    expect(getVal()).toBe('bun')
    expect(findByClass(sel_el, 'OptMeta')[0].textContent).toBe('0')
    expect(sel_trig.disabled).toBe(false)
    sel_trig.emit('keydown', { key: 'ArrowUp' })
    sel_trig.emit('keydown', { key: 'ArrowUp' })
    expect(getVal()).toBe('node')
    sel_trig.rect.width = 180
    initSelect([
      ['node', 'Node.js'],
      ['bun', 'Bun']
    ])
    expect(panel.popoverOpen).toBe(true)
    expect(panel.style.minWidth).toBe('180px')
    expect(sel_trig.children[0].textContent).toBe('Node.js')
    setVal('missing', true)
    setVal('node', true)
    expect(sel_changes).toEqual(['npx', 'deno', 'node'])
    expect(
      findByClass(sel_el, 'Opt').map((opt) => opt.getAttribute('aria-selected'))
    ).toEqual(['true', 'false'])

    un_sel()
    expect(panel.popoverOpen).toBe(false)
    expect(host.children).toHaveLength(0)
  })

  test('Md replaces code blocks with linked subheadings', () => {
    const dom = localizedDom(),
      host = dom.body
    const [setMd, un_md] = Md(host, '# H1\n\n```js\nconst a = 1\n```')
    expect(findByClass(host, 'Md')[0].children.length).toBe(1)
    expect(findByClass(host, 'MdCode')[0].children[0].textContent).toContain(
      'const a = 1'
    )
    setMd('# H1\n\n## Sub\n\nParagraph')
    const sub_h2 = findByClass(host, 'Md')[0].children.find(
      (c) => c.tagName === 'H2'
    )
    expect(sub_h2.children[0].textContent).toBe('Sub')
    expect(sub_h2.getAttribute('id')).toBe('sub')
    expect(findByClass(sub_h2, 'MdA')[0].getAttribute('href')).toBe('#sub')

    un_md()
    expect(host.children).toHaveLength(0)
  })

  test('Nav synchronizes visibility with scroll position and subscribers', async () => {
    const dom = localizedDom(),
      host = dom.body
    const scroll_view = dom.makeNode('div')
    scroll_view.scrollTop = 0
    const { onNav, navEmit } = await import(join(tmp_dir, 'Nav/_.js')),
      hidden = [],
      off = onNav((hide) => hidden.push(hide)),
      [nav_l, nav_r, un_nav] = Nav(host, scroll_view, navEmit),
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
    off()
    expect(hidden.slice(-3)).toEqual([true, false, false])
    expect(host.children).toHaveLength(0)
  })

  test('scrollHide ignores jitter and stops notifying after unmount', () => {
    const dom = makeDomShim(),
      view = dom.makeNode('div'),
      seen = [],
      stop = scrollHide(
        view,
        (...state) => seen.push([view.scrollTop, ...state]),
        48,
        6
      )
    for (const top of [50, 47, 70, 67, 60, 20, 120]) {
      if (top === 120) stop()
      view.scrollTop = top
      view.emit('scroll')
    }
    expect(seen).toEqual([
      [50, true, true],
      [47, false, false],
      [70, true, true],
      [60, false, true],
      [20, false, false]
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
  })

  test('long Search grids wrap the keyboard cursor and return the absolute result after scrolling', async () => {
    const dom = localizedDom(),
      { default: results } = await import(join(tmp_dir, 'Search/result.js')),
      picks = [],
      [render, onKey, drop] = results(dom.body, dom.makeNode('div'), ([name]) =>
        picks.push(name)
      ),
      view = findByClass(dom.body, 'View')[0],
      list = findByClass(dom.body, 'CardLi')[0],
      key = (key) => onKey({ key, preventDefault() {} }),
      rows = Array.from({ length: 501 }, (_, i) => ['Item ' + i])
    globalThis.getComputedStyle = () => ({
      gridTemplateColumns: '250px 250px',
      rowGap: '14px'
    })
    view.clientHeight = 180
    list.clientWidth = 514
    render('', rows)
    expect(list.children.length).toBeLessThan(20)
    key('ArrowUp')
    expect(list.children.at(-1).classList.contains('A')).toBe(true)
    key('Enter')
    view.scrollTop = 9000
    view.emit('scroll')
    list.emit('click', { target: list.children[6].children[0] })
    expect(picks).toEqual(['Item 500', 'Item 200'])
    render('item 500')
    expect(list.children).toHaveLength(1)
    expect(view.scrollTop).toBe(0)
    render('item 5000')
    expect(list.children).toHaveLength(0)
    render('item 50')
    expect(list.children).toHaveLength(6)
    key('Enter')
    expect(picks.at(-1)).toBe('Item 50')
    render('  BLUE\t fox ', [
      ['Red', 'fox'],
      ['Fox', 'blue']
    ])
    key('Enter')
    expect(picks.at(-1)).toBe('Fox')
    render('blue  fox', [['Blue fox', 'new']])
    key('Enter')
    expect(picks.at(-1)).toBe('Blue fox')
    render('ＦＯＸ')
    const count = picks.length
    onKey({ key: 'Enter', defaultPrevented: true })
    onKey({ key: 'Enter', isComposing: true })
    key('Enter')
    expect(picks).toHaveLength(count + 1)
    expect(picks.at(-1)).toBe('Blue fox')
    render('blue\u3000\u00a0FOX', [
      ['Blue', 'fox'],
      ['Blue', 'sky']
    ])
    expect(list.children).toHaveLength(1)
    drop()
    expect(dom.body.children).toHaveLength(0)
  })

  test('Search keeps the query through loading and retry and cancels stale catalogs', async () => {
    const dom = localizedDom(),
      [init, drop] = Search(dom.body, dom.body),
      pending = [],
      source = (_, signal) => {
        const gate = Promise.withResolvers()
        pending.push([signal, gate])
        return gate.promise
      },
      get = (cls) => findByClass(dom.body, cls)
    init(source)
    get('SearchBtn')[0].emit('click')
    get('SearchBtn')[0].emit('click')
    expect(get('Box')).toHaveLength(1)
    const input = get('SearchIpt')[0]
    input.value = 'beta'
    input.emit('input')
    expect(get('Load')).toHaveLength(1)
    setLang('en')
    expect(pending[0][0].aborted).toBe(true)
    pending[0][1].resolve([['Beta stale']])
    pending[1][1].reject(new Error('offline'))
    const retry = await waitForClass(dom.body, 'LoadErr')
    expect(get('Card')).toHaveLength(0)
    retry.emit('click')
    expect(get('Load')).toHaveLength(1)
    pending[2][1].resolve([['Alpha'], ['Beta']])
    await waitForClass(dom.body, 'Card')
    expect(get('Card')).toHaveLength(1)
    expect(get('Name')[0].textContent).toBe('Beta')
    expect(get('SearchIpt')[0]).toBe(input)
    init(source)
    tapOption(get('Card')[0])
    input.emit('keydown', { key: 'Enter' })
    expect(get('Box')).toHaveLength(1)
    drop()
    expect(pending[3][0].aborted).toBe(true)
    pending[3][1].resolve([['Beta late']])
    await tick()
    expect(get('Box')).toHaveLength(0)
  })

  test('ui/Search opens modal, filters items, refreshes live on setLang and init, and picks result', async () => {
    const dom = localizedDom(),
      host = dom.makeNode('div'),
      picked_li = [],
      [initSearch, un_search] = Search(host, dom.body, (item) =>
        picked_li.push(item[0])
      )
    initSearch((lang) =>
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
          ]
    )

    await tick()
    const trig = findByClass(host, 'SearchBtn')[0]
    expect(trig.getAttribute('aria-label')).toBeTruthy()

    trig.emit('click')
    await waitForClass(dom.body, 'CardLi')

    const box = findByClass(dom.body, 'SearchBox')[0],
      list = findByClass(box, 'CardLi')[0],
      ipt = findByClass(box, 'SearchIpt')[0]
    expect(findByClass(list, 'Card').length).toBe(3)
    expect(findByClass(list, 'Card')[1].children[1].textContent).toBe(
      '一键复制按钮'
    )

    // Switching language while modal is open reloads list reactively
    setLang('en')
    await tick()
    expect(findByClass(list, 'Card')[1].children[1].textContent).toBe(
      'Copy icon button'
    )

    // Pushing new source via init updates open modal immediately
    initSearch(() => [
      ['Box', 'Pushed Modal', '/Box'],
      ['Copy', 'Pushed Copy', '/Copy']
    ])
    expect(findByClass(dom.body, 'Load')).toHaveLength(0)
    expect(findByClass(list, 'Card').length).toBe(2)
    expect(findByClass(list, 'Card')[1].children[1].textContent).toBe(
      'Pushed Copy'
    )

    const viewport = findByClass(dom.body, 'SearchList')[0].children[0]
    viewport.scrollHeight = 160
    viewport.clientHeight = 80
    viewport.rect = { top: 30, bottom: 110 }
    list.children[1].rect = { top: 110, bottom: 190 }
    ipt.emit('keydown', { key: 'ArrowUp', isComposing: true })
    expect(viewport.scrollTop).toBe(0)
    ipt.emit('keydown', { key: 'ArrowUp' })
    expect(list.children[1].classList.contains('A')).toBe(true)
    expect(viewport.scrollTop).toBe(80)
    expect(list.children[1].scroll_opt).toBeUndefined()
    ipt.emit('keydown', { key: 'Enter', isComposing: true })
    expect(picked_li).toHaveLength(0)
    ipt.value = 'copy'
    ipt.emit('input')
    expect(findByClass(list, 'Card').length).toBe(1)

    ipt.emit('keydown', { key: 'Enter', preventDefault: () => {} })
    expect(picked_li).toEqual(['Copy'])
    expect(findByClass(dom.body, 'SearchBox').length).toBe(0)

    un_search()
    expect(host.children.length).toBe(0)

    const { searchOpen } = await import(join(tmp_dir, 'Search', '_.js')),
      close = searchOpen(dom.body, () => [])
    await tick()
    close()
    close()
    expect(findByClass(dom.body, 'SearchBox')).toHaveLength(0)
  })

  test('DOM helpers preserve unrelated classes and allow repeated removal', () => {
    const { body } = localizedDom()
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
    body.append(tog_el)
    const nested = $div('Nav')
    tog_el.append(nested)
    expect($one(tog_el, 'Nav')).toBe(tog_el)
    expect($one(body, 'Missing')).toBeNull()
    const snapshot = findByClass(tog_el, 'Nav')
    $rm(nested)
    expect(snapshot).toEqual([tog_el, nested])
    expect(findByClass(body, 'Nav')).toEqual([tog_el])
    $rm(tog_el)
    $rm(tog_el)
    expect(body.children).toHaveLength(0)
  })

  test('store reads and writes tolerate blocked localStorage', async () => {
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

  test('Escape dismisses one open layer and never falls through a locked dialog', () => {
    const dom = localizedDom(),
      escape = () => dom.body.emit('keyup', { key: 'Escape' }),
      drawer = Side(dom.body, () => {}),
      other = Side(dom.body, () => {})
    drawer.open()
    drawer.open()
    const close = Box(() => {}, dom.body),
      unlock = Box(() => {}, dom.body, '', null, false)
    escape()
    expect(drawer.isOpen()).toBe(true)
    expect(findByClass(dom.body, 'Box')).toHaveLength(2)
    unlock()
    dom.body.emit('keyup', { key: 'Escape', isComposing: true })
    expect(findByClass(dom.body, 'Box')).toHaveLength(1)
    escape()
    expect(findByClass(dom.body, 'Box')).toHaveLength(0)
    expect(drawer.isOpen()).toBe(true)
    close()
    other.open()
    escape()
    expect(other.isOpen()).toBe(false)
    expect(drawer.isOpen()).toBe(true)
    other.open()
    other.unmount()
    other.open()
    expect(other.isOpen()).toBe(false)
    escape()
    expect(drawer.isOpen()).toBe(false)
    drawer.unmount()
    expect(dom.body.children).toHaveLength(0)
  })

  test('Hero demo updates both destinations and labels without remounting', async () => {
    localizedDom()
    const body = $div('DemoMount'),
      demo = await demoLoad('Hero'),
      drop = demo(body),
      mark = $one(body, 'HeroMark'),
      brief = $one(body, 'Brief'),
      [all, docs] = $one(body, 'BtnActions').children
    try {
      await waitFor(() => all.href, 'Hero links')
      expect(all.href).toBe('/zh/ui')
      expect(docs.href).toBe('/zh/doc')
      const elements = [brief, all, docs],
        before = elements.map((el) => el.textContent)
      setLang('en')
      await waitFor(() => all.href === '/en/ui', 'English Hero links')
      expect(docs.href).toBe('/en/doc')
      expect($one(body, 'HeroMark')).toBe(mark)
      elements.forEach((el, i) => {
        expect(el.textContent).toBeTruthy()
        expect(el.textContent).not.toBe(before[i])
      })
    } finally {
      drop()
    }
    expect(body.children).toHaveLength(0)
  })

  test('standalone Hero links open the localized WebC site', async () => {
    const { body } = localizedDom(),
      demo = await demoLoad('Hero'),
      drop = demo(body),
      [all, docs] = $one(body, 'BtnActions').children
    try {
      await waitFor(() => all.href, 'standalone Hero links')
      expect(all.href).toBe('https://webc.site/zh/ui')
      expect(docs.href).toBe('https://webc.site/zh/doc')
    } finally {
      drop()
    }
  })

  test('TagFilter demo keeps the active filter when labels change', async () => {
    const { body } = localizedDom(),
      demo = await demoLoad('TagFilter'),
      drop = demo(body),
      cards = findByClass(body, 'TlCard'),
      visible = () => cards.filter((card) => !card.hidden),
      selected = $one(body, 'ValTxt')
    try {
      const option = await waitFor(
        () => findByClass(body, 'Opt')[1],
        'rendering filter'
      )
      tapOption(option)
      expect(visible()).toEqual(cards.slice(0, 2))
      const before = selected.textContent
      setLang('en')
      await waitFor(() => selected.textContent !== before, 'filter label')
      expect(visible()).toEqual(cards.slice(0, 2))
      const [all, ssr, math] = findByClass(body, 'Opt')
      expect($get(all, 'aria-selected')).toBe('false')
      expect($get(ssr, 'aria-selected')).toBe('true')
      expect(selected.textContent).toBe($one(ssr, 'OptTxt').textContent)
      tapOption(math)
      expect(visible()).toEqual([cards[1]])
      tapOption(all)
      expect(visible()).toEqual(cards)
    } finally {
      drop()
    }
  })

  test('NavMenu demo selects once and keeps navigation inside the demo', async () => {
    const { body } = localizedDom(),
      demo = await demoLoad('NavMenu'),
      drop = demo(body),
      list = $one(body, 'NavList'),
      link = await waitFor(() => list.children[2], 'NavMenu demo link')
    using toggle = spyOn(link.classList, 'toggle')
    let prevented = false
    list.emit('click', {
      target: link,
      preventDefault: () => (prevented = true)
    })
    expect(prevented).toBe(true)
    expect(toggle).toHaveBeenCalledTimes(1)
    expect($has(link, 'A')).toBe(true)
    setLang('en')
    await tick()
    expect($has(list.children[2], 'A')).toBe(true)
    drop()
  })

  test('ui/Side and ui/NavMenu support CSR, drawer open/close, active state, and progressive hydration', async () => {
    const dom = localizedDom()

    // 1. ui/Side standalone drawer open, mask close, Esc close, unmount
    let closed_n = 0
    const side = Side(
        dom.body,
        (body) => {
          const item = dom.makeNode('div')
          item.textContent = 'SideItem'
          body.appendChild(item)
        },
        'right',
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
      [initNav, setActive, un_menu] = NavMenu(
        nav_host,
        dom.body,
        (href, idx, label) => {
          const links = findByClass(nav_host, 'NavLink')
          expect(links.map((el) => $has(el, 'A'))).toEqual([
            idx === 0,
            idx === 1
          ])
          expect(links[idx].textContent).toBe(label)
          picked.push(href)
        }
      )
    initNav(
      [
        ['首页', '/zh/'],
        ['组件', '/zh/ui/']
      ],
      '/zh/'
    )
    await tick()
    const links = findByClass(nav_host, 'NavLink')
    expect(links.length).toBe(2)
    expect(links[0].classList.contains('A')).toBe(true)
    expect(links[1].classList.contains('A')).toBe(false)

    setActive('/zh/ui/')
    expect(links[0].classList.contains('A')).toBe(false)
    expect(links[1].classList.contains('A')).toBe(true)

    initNav([
      ['Home', '/zh/'],
      ['UI', '/zh/ui/']
    ])
    expect(findByClass(nav_host, 'NavLink')[1].classList.contains('A')).toBe(
      true
    )
    links[0].emit('click')
    expect(picked).toEqual([])
    const [menu_btn] = findByClass(nav_host, 'NavMenuBtn')
    menu_btn.emit('click')
    expect(findByClass(menu_btn, 'Load')).toHaveLength(1)
    await waitFor(
      () => !menu_btn.hasAttribute('aria-busy'),
      'navigation drawer'
    )
    expect(menu_btn.hasAttribute('aria-busy')).toBe(false)
    const drawer_links = findByClass(
      findByClass(dom.body, 'Side')[0],
      'NavLink'
    )
    expect(drawer_links.length).toBe(2)
    tapOption(drawer_links[0])
    expect(picked).toEqual(['/zh/'])
    expect(findByClass(dom.body, 'Side')[0].classList.contains('Open')).toBe(
      false
    )
    initNav([
      ['首页', '/zh/'],
      ['组件', '/zh/ui/']
    ])
    const current = findByClass(nav_host, 'NavLink')
    expect($has(current[0], 'A')).toBe(true)
    tapOption(current[1])
    expect(picked).toEqual(['/zh/', '/zh/ui/'])
    menu_btn.emit('click')
    expect(findByClass(menu_btn, 'Load')).toHaveLength(0)
    const reopened = findByClass(findByClass(dom.body, 'Side')[0], 'NavLink')
    expect(reopened.map((el) => $has(el, 'A'))).toEqual([false, true])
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
    expect(ssg_btn.getAttribute('aria-label')).toBeTruthy()
    ssg_btn.emit('click')
    await tick()
    const hyd_drawer = findByClass(dom.body, 'Side').at(-1)
    expect(hyd_drawer.classList.contains('Open')).toBe(true)
    expect(findByClass(hyd_drawer, 'NavLink')[0].textContent).toBe(
      a1.textContent
    )
    findByClass(hyd_drawer, 'SideMask')[0].emit('click')
    a1.className = 'NavLink'
    a1.textContent = 'Home'
    a1.setAttribute('href', '/en/')
    ssg_btn.emit('click')
    await tick()
    const [updated] = findByClass(hyd_drawer, 'NavLink')
    expect(updated.textContent).toBe(a1.textContent)
    expect(updated.getAttribute('href')).toBe('/en/')
    expect(updated.classList.contains('A')).toBe(false)
    dom.dir = 'rtl'
    ssg_btn.emit('click')
    await tick()
    const [drawer] = findByClass(dom.body, 'Side')
    expect(drawer.classList.contains('Right')).toBe(true)
    un_hyd()
  })

  test('ui/link and ui/router intercept same-origin links, handle 404 in place, and manage lifecycle without reload', async () => {
    using clock = fakeClock()
    const prev = {
        doc: globalThis.document,
        loc: globalThis.location,
        hist: globalThis.history,
        scrollTo: globalThis.scrollTo,
        scrollY: globalThis.scrollY,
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
    dom.getElementById = (id) => (id === 'section' ? main_el : null)
    main_el.scrollIntoView = () => {}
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
      scrollRestoration: 'auto',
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
    globalThis.scrollY = 0
    globalThis.scrollTo = ({ top }) => {
      globalThis.scrollY = top
    }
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
      const loads = [],
        hover_li = [],
        paused = Promise.withResolvers(),
        started = Promise.withResolvers(),
        loading = Promise.withResolvers(),
        mounting = Promise.withResolvers(),
        mounted = Promise.withResolvers(),
        [go, , cacheClear, un_router] = routerMod
          .init(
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
            async (lang, out, signal) => {
              loads.push(out)
              if (out.startsWith('hover')) {
                const gate = Promise.withResolvers()
                hover_li.push([signal, gate])
                return gate.promise
              }
              if (out === 'canceled') await loading.promise
              if (out === 'missing') return [routerMod.RT_NOT_FOUND, [5, '404']]
              return [
                routerMod.RT_OK,
                [2, 'Styl · WebC', '', 0, 0, lang + ':' + out]
              ]
            },
            async (page_li, is_nf) => [is_nf ? 5 : page_li[0]],
            async (m, [vid], page_li) => {
              ++mounts
              if (page_li[5] === 'en:pending') {
                mounting.resolve()
                await mounted.promise
              }
              m.textContent = vid === 5 ? 'NOT_FOUND' : page_li[5]
              return () => {
                ++unmounts
              }
            }
          )
          .setKeepScroll(['ui/index'])
          .setOnStart(() => {
            ++starts
            return () => {
              ++stops
            }
          })
          .setOnSwap(async (_page, _side, [lang, out], is_nf, signal) => {
            nav_events.push([lang, out, is_nf])
            if (out === 'slow') {
              started.resolve(signal)
              await paused.promise
            }
          })
          .mount(main_el)

      // A delegated hover can arrive from the document or a nested link icon.
      dom.body.emit('click', { target: int_a, button: 0, ctrlKey: true })
      dom.body.emit('click', { target: int_a, button: 1 })
      dom.body.emit('click', {
        target: int_a,
        button: 0,
        defaultPrevented: true
      })
      expect(loads).toHaveLength(0)
      dom.body.emit('pointerover', { target: dom })
      int_a.setAttribute('href', '/en/doc/styl.html')
      dom.body.emit('pointerover', { target: int_a, relatedTarget: null })
      clock.advance(60)
      await tick()
      expect(loads).toEqual(['doc/styl'])
      expect(mounts).toBe(0)
      await go('/en/doc/styl.html')
      expect(loads).toEqual(['doc/styl'])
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

      const slow = go('/en/slow.html'),
        signal = await started.promise
      await go('/zh/doc/dev.html')
      paused.resolve()
      await slow
      expect(signal.aborted).toBe(true)
      expect(main_el.textContent).toBe('zh:doc/dev')
      expect(mounts).toBe(3)
      expect(history.scrollRestoration).toBe('manual')
      await go('/zh/ui/index.html')
      globalThis.scrollY = 832
      await go('/zh/ui/Copy.html')
      expect(scrollY).toBe(0)
      globalThis.scrollY = 205
      await go('/zh/ui/index.html')
      expect(scrollY).toBe(832)
      await go('/zh/ui/Copy.html')
      expect(scrollY).toBe(0)
      await go('/en/ui/index.html')
      expect(scrollY).toBe(0)

      const canceled = go('/en/canceled.html')
      await go('/en/doc/styl.html')
      loading.resolve()
      await canceled
      await go('/en/canceled.html')
      expect(loads.filter((out) => out === 'canceled')).toHaveLength(2)

      const hover = (path) => {
        int_a.setAttribute('href', path)
        dom.body.emit('pointerover', { target: int_a, relatedTarget: null })
        clock.advance(60)
        return hover_li.at(-1)
      }
      const [first_signal, first] = hover('/en/hover')
      cacheClear()
      expect(first_signal.aborted).toBe(true)
      const [live_signal, live] = hover('/en/hover'),
        navigation = go('/en/hover')
      expect(hover_li).toHaveLength(2)
      expect(live_signal.aborted).toBe(false)
      live.resolve([routerMod.RT_OK, [2, '', '', 0, 0, 'fresh']])
      await navigation
      first.resolve([routerMod.RT_OK, [2, '', '', 0, 0, 'stale']])
      await tick()
      await go('/en/hover')
      expect(main_el.textContent).toBe('fresh')

      const [, failed] = hover('/en/hover-retry')
      failed.reject(new Error('offline'))
      await tick()
      const retry = go('/en/hover-retry')
      expect(hover_li).toHaveLength(4)
      hover_li.at(-1)[1].resolve([routerMod.RT_OK, [2, '', '', 0, 0, 'retry']])
      await retry
      expect(main_el.textContent).toBe('retry')

      // A new fragment on the current page supersedes a slower navigation.
      const leaving = go('/en/hover-away'),
        [away_signal, away] = hover_li.at(-1)
      await go('/en/hover-retry#section')
      away.resolve([routerMod.RT_OK, [2, '', '', 0, 0, 'away']])
      await leaving
      expect(away_signal.aborted).toBe(true)
      expect(main_el.textContent).toBe('retry')
      expect(loc_obj.hash).toBe('#section')

      const pending = go('/en/pending.html')
      await mounting.promise
      const [last_signal, last] = hover('/en/hover-last')
      un_router()
      expect(last_signal.aborted).toBe(true)
      last.resolve([routerMod.RT_OK, [2]])
      mounted.resolve()
      await pending
      expect(history.scrollRestoration).toBe('auto')
      expect(unmounts).toBe(mounts)
    } finally {
      globalThis.document = prev.doc
      globalThis.location = prev.loc
      globalThis.history = prev.hist
      globalThis.scrollTo = prev.scrollTo
      globalThis.scrollY = prev.scrollY
      globalThis.addEventListener = prev.add
      globalThis.removeEventListener = prev.rm
    }
  })

  test('Bar ignores a stale completion after forced finish and restart', () => {
    const dom = localizedDom(),
      stale = barMod.barStart(0)
    barMod.barDone()
    const finish = barMod.barStart(0),
      fill = findByClass(dom.body, 'BarFill')[0],
      initial = fill.style.transform
    stale()
    expect(fill.style.transform).toBe(initial)
    finish()
    expect(fill.style.transform).not.toBe(initial)
  })

  test('Bar skips fast tasks and stays visible until the last task finishes', () => {
    using clock = fakeClock()
    const { body } = localizedDom(),
      fast = barMod.barStart(40)
    clock.advance(10)
    fast()
    clock.advance(30)
    expect(body.children).toHaveLength(0)

    const first = barMod.barStart(20),
      last = barMod.barStart(20)
    clock.advance(19)
    expect(body.children).toHaveLength(0)
    clock.advance(1)
    expect(body.children).toHaveLength(1)
    const [bar] = body.children
    first()
    first()
    clock.advance(480)
    expect(bar.parentNode).toBe(body)
    expect(bar.classList.contains('Out')).toBe(false)
    last()
    clock.advance(220)
    expect(bar.classList.contains('Out')).toBe(true)
    clock.advance(260)
    expect(body.children).toHaveLength(0)
  })

  test('scrollSpy searches live heading positions and retains sparse source indices', () => {
    const dom = localizedDom(),
      view = dom.makeNode('div'),
      active = []
    let reads = 0,
      offset = 0
    const headings = Array.from({ length: 256 }, (_, i) => ({
      getBoundingClientRect: () => {
        ++reads
        return { top: Math.floor(i / 2) * 100 - offset }
      }
    }))
    delete headings[2]
    const drop = scrollSpy(headings, (i) => active.push(i), view, 0)
    expect(active).toEqual([1])
    expect(reads).toBeLessThanOrEqual(8)
    offset = 100
    view.emit('scroll')
    offset = 12800
    view.emit('scroll')
    offset = -10
    view.emit('scroll')
    expect(active).toEqual([1, 3, 255, 0])
    drop()
  })

  test('Toc preserves missing heading slots and reads the scroll container once per update', () => {
    const dom = localizedDom(),
      host = dom.makeNode('div'),
      view = dom.makeNode('div'),
      first = dom.makeNode('h2'),
      last = dom.makeNode('h2'),
      [init, unmount] = Toc(host, view, 100)
    let reads = 0
    dom.getElementById = () => null
    view.getBoundingClientRect = () => {
      ++reads
      return { top: 50 }
    }
    first.rect = { top: 200 }
    last.rect = { top: 300 }
    init('Outline', [
      ['missing', 'Missing'],
      ['#first', 'First', 2, first],
      ['removed', 'Removed'],
      ['last', 'Last', 2, last]
    ])
    const active = () =>
      findByClass(host, 'MenuItem').findIndex((el) =>
        el.classList.contains('A')
      )
    expect(active()).toBe(1)
    expect(reads).toBe(1)
    last.rect.top = 150
    view.emit('scroll')
    expect(active()).toBe(3)
    expect(reads).toBe(2)
    unmount()
    view.emit('scroll')
    expect(reads).toBe(2)
  })

  test('preload shares pending intent, retries a rejection and removes all triggers', async () => {
    const dom = localizedDom(),
      btn = dom.makeNode('button'),
      { default: preload, onIntent } = await import(
        join(tmp_dir, 'preload/_.js')
      ),
      first = Promise.withResolvers()
    let calls = 0
    const [load, peek] = preload(() =>
        ++calls === 1 ? first.promise : Promise.resolve('ok')
      ),
      off = onIntent(btn, load)
    btn.emit('pointerenter')
    btn.emit('focus')
    expect(load()).toBe(first.promise)
    expect(calls).toBe(1)
    expect(peek()).toBeUndefined()
    first.reject(Error('offline'))
    await tick()
    off()
    btn.emit('pointerdown')
    expect(calls).toBe(1)
    expect(await load()).toBe('ok')
    expect(peek()).toBe('ok')
    expect(calls).toBe(2)
  })

  test('preload shares a synchronous failure and retries after intent', async () => {
    const btn = localizedDom().makeNode('button'),
      { loadOnce, onIntent } = await import(join(tmp_dir, 'preload/_.js'))
    let calls = 0
    const load = loadOnce(() => {
        if (++calls === 1) throw Error('offline')
        return 'ok'
      }),
      off = onIntent(btn, load)
    try {
      btn.emit('focus')
      const failed = load()
      expect(load()).toBe(failed)
      await expect(failed).rejects.toThrow('offline')
      expect(await load()).toBe('ok')
      expect(calls).toBe(2)
    } finally {
      off()
    }
  })

  test('Md updates the title on replacement and preserves thematic breaks in the body', () => {
    const dom = localizedDom(),
      host = dom.makeNode('div'),
      titles = [],
      [set, drop] = Md(
        host,
        '---\nauthor: Li\n---\n# Intro\n\n---\n\nA\n\n---',
        undefined,
        undefined,
        (title) => titles.push(title)
      ),
      root = host.children[0]
    expect(root.children.map((node) => node.tagName)).toEqual(['HR', 'P', 'HR'])
    set('- Parent\n\n  - [x] Child\n\n- Last')
    const [list] = root.children,
      [parent, last] = list.children
    expect(parent.children[1].tagName).toBe('UL')
    expect(parent.children[1].children[0].children[0].tagName).toBe('INPUT')
    expect(last.children[0].tagName).toBe('P')
    set('# Empty')
    expect(root.children).toHaveLength(0)
    expect(titles).toEqual(['Intro', '', 'Empty'])
    drop()
    expect(host.children).toHaveLength(0)
  })

  test('Md renders safe links and releases custom code blocks on unmount', async () => {
    const dom = localizedDom(),
      { mdRender, mdSplit } = await import(join(tmp_dir, 'Md/_.js'))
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
  })

  test('Md replaces and unmounts formulas after lazy MathML rendering', async () => {
    const { body } = localizedDom(),
      [set, drop] = Md(body, '$x$'),
      formula = () => $one(body, 'MdMath').innerHTML
    await waitFor(() => formula(), 'MathML')
    expect(formula()).toContain('<mi>x</mi>')
    set('$y$')
    expect(formula()).toContain('<mi>y</mi>')
    drop()
    expect(body.children).toHaveLength(0)
  })

  test('Markdown keeps the source while waiting, drops stale renders and tolerates failures', async () => {
    const dom = localizedDom(),
      { default: enhance } = await import(join(tmp_dir, 'Md/enhance.js')),
      host = dom.makeNode('span'),
      pending = Promise.withResolvers(),
      show = () => {
        host.textContent = 'late'
      }
    host.textContent = 'source'
    const stop = enhance(host, [() => pending.promise, () => {}], show)
    expect(findByClass(host, 'Load')).toHaveLength(1)
    expect(host.getAttribute('aria-busy')).toBe('true')
    stop()
    pending.resolve({})
    await tick()
    expect(host.textContent).toBe('source')
    expect(findByClass(host, 'Load')).toHaveLength(0)
    const off = enhance(
      host,
      [() => Promise.reject(Error('offline')), () => {}],
      show
    )
    await tick()
    expect(host.textContent).toBe('source')
    expect(host.hasAttribute('aria-busy')).toBe(false)
    off()
    const [, drop] = Md(dom.body, '$x+1$', undefined, {
      mathRender: () => {
        throw Error('bad formula')
      }
    })
    expect(findByClass(dom.body, 'MdMath')[0].textContent).toBe('x+1')
    drop()
  })

  test.each([
    [
      'synchronous',
      () => {
        throw Error('offline')
      }
    ],
    ['asynchronous', () => Promise.reject(Error('offline'))]
  ])(
    'lazyGroup retries a %s loader failure and cleans up the slot',
    async (_, fail) => {
      const host = localizedDom().makeNode('div'),
        { lazyGroup } = await import(join(tmp_dir, 'lazyMount/_.js')),
        un_li = [],
        render = () => {},
        applied = []
      let calls = 0
      const load = () => (++calls === 1 ? fail() : Promise.resolve(render))
      lazyGroup(host, un_li, [load], ([ch]) => applied.push(ch))
      const retry = await waitForClass(host, 'LoadErr')
      expect(calls).toBe(1)
      retry.emit('click')
      await tick()
      expect(calls).toBe(2)
      expect(applied).toEqual([render])
      expect(host.children).toHaveLength(0)
      $unClear(un_li)
    }
  )

  test('loadAction ignores stale completion and retries without stacking progress', async () => {
    const btn = localizedDom().makeNode('button'),
      { loadAction } = await import(join(tmp_dir, 'dom/request.js')),
      stale = Promise.withResolvers(),
      current = Promise.withResolvers(),
      task_li = [stale.promise, current.promise, 'warm'],
      applied = [],
      [run, cancel] = loadAction(
        btn,
        () => task_li.shift(),
        (value) => applied.push(value),
        () => applied.push('failed')
      )
    const first = run()
    void run()
    expect(findByClass(btn, 'Load')).toHaveLength(1)
    cancel()
    const next = run()
    stale.resolve('late')
    await first
    expect(applied).toEqual([])
    expect(btn.disabled).toBe(true)
    current.reject(Error('offline'))
    await next
    expect(applied).toEqual(['failed'])
    expect(btn.disabled).toBe(false)
    void run()
    expect(applied).toEqual(['failed', 'warm'])
    expect(findByClass(btn, 'Load')).toHaveLength(0)
  })

  test('group retries share module loads and renew the data signal', async () => {
    const { body } = localizedDom(),
      { lazyGroup } = await import(join(tmp_dir, 'lazyMount/_.js')),
      { loadCached } = await import(join(tmp_dir, 'preload/_.js')),
      gate = Promise.withResolvers(),
      un_li = [],
      signal_li = [],
      seen = []
    let calls = 0
    const module = loadCached(() => {
        ++calls
        return gate.promise
      }),
      read = (signal) => {
        signal_li.push(signal)
        if (signal_li.length === 1) throw Error('offline')
        return 'fresh'
      }
    lazyGroup(body, un_li, [module, read], (data) => seen.push(data))
    const retry = await waitForClass(body, 'LoadErr')
    expect(signal_li[0].aborted).toBe(true)
    retry.emit('click')
    expect(signal_li[1].aborted).toBe(false)
    gate.resolve('module')
    await tick()
    expect(calls).toBe(1)
    expect(seen).toEqual([['module', 'fresh']])
    $unClear(un_li)
    expect(signal_li[1].aborted).toBe(true)
  })

  test('lazyGroup starts siblings together, preserves order and reuses warm results', async () => {
    const { body } = localizedDom(),
      { lazyGroup } = await import(join(tmp_dir, 'lazyMount/_.js')),
      { loadCached } = await import(join(tmp_dir, 'preload/_.js')),
      first = Promise.withResolvers(),
      second = Promise.withResolvers(),
      started = [],
      applied = [],
      un_li = [],
      load_li = [first, second].map((gate, idx) =>
        loadCached(() => {
          started.push(idx)
          return gate.promise
        })
      ),
      mount = () =>
        lazyGroup(body, un_li, load_li, (values) => applied.push(values))
    mount()
    expect(started).toEqual([0, 1])
    expect(findByClass(body, 'Load')).toHaveLength(1)
    second.resolve('second')
    await tick()
    expect(applied).toEqual([])
    $unClear(un_li)
    mount()
    expect(started).toEqual([0, 1])
    first.resolve('first')
    await tick()
    expect(applied).toEqual([['first', 'second']])
    mount()
    expect(applied).toHaveLength(2)
    expect(body.children).toHaveLength(0)
    $unClear(un_li)
  })

  test('optional content retries independently without adding a progress indicator', async () => {
    const { body } = localizedDom(),
      { lazySlot } = await import(join(tmp_dir, 'lazyMount/_.js')),
      { loadCached } = await import(join(tmp_dir, 'preload/_.js')),
      applied = [],
      un_li = []
    let calls = 0
    const resource = loadCached(async () => {
      if (++calls === 1) throw Error('offline')
      return 'ready'
    })
    lazySlot(body, un_li, resource, (value) => applied.push(value), null)
    expect(findByClass(body, 'Load')).toHaveLength(0)
    const retry = await waitForClass(body, 'LoadErr')
    retry.emit('click')
    await tick()
    expect(applied).toEqual(['ready'])
    expect(body.children).toHaveLength(0)
    $unClear(un_li)
  })

  test('lazySlot releases pending slots and mounts cached modules synchronously', async () => {
    const host = localizedDom().makeNode('div'),
      { lazySlot } = await import(join(tmp_dir, 'lazyMount/_.js')),
      { loadCached } = await import(join(tmp_dir, 'preload/_.js')),
      task = Promise.withResolvers(),
      module = loadCached(() => task.promise),
      un_li = [],
      applied = [],
      mount = (value) => applied.push(value)
    lazySlot(host, un_li, module, mount)
    expect(host.children).toHaveLength(1)
    $unClear(un_li)
    expect(host.children).toHaveLength(0)
    task.resolve('ready')
    await tick()
    expect(applied).toEqual([])
    lazySlot(host, un_li, module, mount)
    expect(applied).toEqual(['ready'])
    expect(host.children).toHaveLength(0)
  })

  test('lazyMount discards partial renders and ignores a pending retry after unmount', async () => {
    const dom = localizedDom(),
      host = dom.makeNode('div')
    let attempts = 0,
      ready = 0
    const unmount = lazyMount(
      host,
      async () => ({
        default: (el) => {
          el.append(dom.makeNode('div'))
          ++attempts
          throw new Error('mount failed')
        }
      }),
      () => ++ready
    )
    await tick()
    expect(host.children.length).toBe(1)
    findByClass(host, 'LoadErr')[0].emit('click')
    unmount()
    await tick()
    expect(attempts).toBe(1)
    expect(ready).toBe(1)
    expect(host.children.length).toBe(0)
  })

  test('Toc tracks scanned headings and restores hydrated markup on unmount', () => {
    const dom = localizedDom()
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

    h2_a.rect = { top: 20 }
    h3_b.rect = { top: 240 }
    const toc_host = dom.makeNode('div'),
      [initToc, un_toc] = Toc(toc_host, sv, 100)
    initToc('Outline', spyScan(article))
    const toc_links = findByClass(toc_host, 'MenuItem')
    expect(toc_links.length).toBe(2)
    expect(findByClass(toc_host, 'MenuHead')[0].textContent).toBe('Outline')
    expect(toc_links[0].classList.contains('A')).toBe(true)
    h2_a.rect = { top: -150 }
    h3_b.rect = { top: 50 }
    sv.emit('scroll')
    expect(toc_links[0].classList.contains('A')).toBe(false)
    expect(toc_links[1].classList.contains('A')).toBe(true)
    initToc('Custom', [['a', 'Custom', 2, h2_a]])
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
    st_a2.setAttribute('href', '#%62')
    st_list.append(st_a1, st_a2)
    static_toc.append(st_list)
    const un_hyd_toc = tocHydrate(static_toc, sv, 100)
    expect(st_a2.classList.contains('A')).toBe(true)
    const toc_view = findByClass(static_toc, 'View')[0]
    toc_view.clientHeight = 40
    toc_view.scrollHeight = 80
    toc_view.rect = { top: 100, bottom: 140 }
    st_a2.rect = { top: 140, bottom: 180 }
    static_toc.emit('toggle', { newState: 'open' })
    expect(toc_view.scrollTop).toBe(40)
    expect(findByClass(static_toc, 'ScrollBar')).toHaveLength(1)
    st_a1.rect = { top: 60, bottom: 100 }
    h3_b.rect = { top: 240 }
    sv.emit('scroll')
    expect(toc_view.scrollTop).toBe(0)
    expect(st_a1.classList.contains('A')).toBe(true)
    un_hyd_toc()
    un_hyd_toc()
    expect(static_toc.children).toHaveLength(1)
    expect(static_toc.children[0]).toBe(st_list)
    expect(findByClass(static_toc, 'Scroll')).toHaveLength(0)
    dom.getElementById = prev_get
  })

  test('Menu updates its header and binds existing links', () => {
    const dom = localizedDom()
    const menu_host = dom.makeNode('div'),
      menu_picked = [],
      {
        init: initMenu,
        setActive: setMenuActive,
        unmount: un_menu
      } = Menu(menu_host, (href) => menu_picked.push(href)),
      menu_li = [
        ['Dev', '/doc/dev', true],
        ['Style', '/doc/styl', false, 3]
      ]
    initMenu('Docs', menu_li)
    const menu_scroll = findByClass(menu_host, 'Scroll')[0]
    expect(menu_scroll.classList.contains('Fit')).toBe(true)
    expect(menu_scroll.contains(findByClass(menu_host, 'MenuHead')[0])).toBe(
      false
    )
    expect(menu_scroll.contains(findByClass(menu_host, 'MenuList')[0])).toBe(
      true
    )
    let m_items = findByClass(menu_host, 'MenuItem')
    expect(m_items.length).toBe(2)
    expect(m_items[0].classList.contains('A')).toBe(true)
    expect(m_items[1].classList.contains('L3')).toBe(true)
    initMenu('Guides', menu_li)
    expect(findByClass(menu_host, 'MenuHead')).toHaveLength(1)
    initMenu('', menu_li)
    expect(findByClass(menu_host, 'MenuHead').length).toBe(0)
    initMenu('文档', menu_li)
    expect(findByClass(menu_host, 'MenuHead')).toHaveLength(1)
    m_items = findByClass(menu_host, 'MenuItem')
    tapOption(m_items[1])
    expect(menu_picked).toEqual(['/doc/styl'])
    expect(m_items[1].classList.contains('A')).toBe(true)
    // A numeric href can match several links and must not become an index.
    initMenu('Links', [
      ['A', '0'],
      ['B', '0'],
      ['C', '/c']
    ])
    setMenuActive('0')
    const links = findByClass(menu_host, 'MenuItem')
    expect(links.map((el) => $has(el, 'A'))).toEqual([true, true, false])
    setMenuActive(2)
    expect(links.map((el) => $has(el, 'A'))).toEqual([false, false, true])
    using untouched = spyOn(links[1].classList, 'toggle')
    setMenuActive(0)
    expect(untouched).not.toHaveBeenCalled()
    expect(links.map((el) => $has(el, 'A'))).toEqual([true, false, false])
    initMenu('文档', [['Intro', '#intro', true]])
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
    tapOption(hyd_a2)
    expect(hyd_picks).toEqual(['#two'])
    expect(hyd_a2.classList.contains('A')).toBe(true)
    const replaced = dom.makeNode('a')
    replaced.className = 'MenuItem'
    replaced.setAttribute('href', '#new')
    hyd_list.replaceChildren(hyd_a2, replaced, hyd_a1)
    tapOption(replaced)
    expect(hyd_picks).toEqual(['#two', '#new'])
    expect($has(hyd_a2, 'A')).toBe(false)
    expect($has(replaced, 'A')).toBe(true)
    setHydActive('#one')
    expect(hyd_a1.classList.contains('A')).toBe(true)
    un_hyd_menu()
    tapOption(replaced)
    expect(hyd_picks).toHaveLength(2)
  })

  test('tag filtering survives a template patch and hides empty years', async () => {
    const dom = localizedDom(),
      { tagBind } = await import(join(tmp_dir, 'TagFilter/_.js')),
      host = dom.makeNode('div'),
      picker = Select(host),
      year = dom.makeNode('section'),
      card = dom.makeNode('a')
    host.className = 'TagFilter'
    year.className = 'TlYear'
    card.className = 'TlCard'
    card.setAttribute('data-tag', 'ssg art')
    year.append(card)
    picker.init([
      ['', 'All'],
      ['a', 'A'],
      ['ssg', 'Static']
    ])
    const filter = host.cloneNode(true)
    picker.unmount()
    dom.body.append(filter, year)
    const [sync, unmount] = tagBind(dom.body, filter),
      options = findByClass(filter, 'Opt')
    sync('removed')
    expect(card.hidden).toBe(false)
    tapOption(options[1])
    expect(year.hidden).toBe(true)
    card.setAttribute('data-tag', 'a art')
    sync()
    expect(year.hidden).toBe(false)
    expect(card.hidden).toBe(false)
    unmount()
    tapOption(options[2])
    expect(card.hidden).toBe(false)
    const drop = timelineHydrate(dom.body)
    tapOption(options[2])
    expect(card.hidden).toBe(true)
    tapOption(options[0])
    expect(card.hidden).toBe(false)
    drop()
  })

  test('Timeline supports index and URL selection after replacing groups', async () => {
    const dom = localizedDom()
    const tl_host = dom.makeNode('div'),
      tl_picks = [],
      [initTl, setTlActive, un_tl] = Timeline(tl_host, (href) =>
        tl_picks.push(href)
      )
    initTl('Updates', [
      [
        '2026',
        [
          ['Release', '12-06', '/blog/release', true, '2026-12-06'],
          ['Design', '12-02', '/blog/design', false, '2026-12-02']
        ]
      ]
    ])
    await tick()
    expect(findByClass(tl_host, 'TlTxt')[0].textContent).toBe('Updates')
    expect(findByClass(tl_host, 'Badge')[0].textContent).toBe('2')
    const cards = findByClass(tl_host, 'TlCard')
    setTlActive(1)
    expect(cards.map((el) => $has(el, 'A'))).toEqual([false, true])
    tapOption(cards[1])
    expect(tl_picks).toEqual(['/blog/design'])
    initTl('Archive', [
      ['2025', [['Init', '11-01', '/blog/init', false]]],
      ['2024', [['Older', '01-01', '/older']]]
    ])
    const archive = findByClass(tl_host, 'TlCard')
    tapOption(archive[1])
    expect(tl_picks.at(-1)).toBe('/older')
    expect(archive.map((el) => $has(el, 'A'))).toEqual([false, true])
    setTlActive('/blog/init')
    expect(findByClass(tl_host, 'TlCard')[0].classList.contains('A')).toBe(true)
    un_tl()
    expect(tl_host.children.length).toBe(0)
  })

  test('CmdTab refreshes the selected command and localizes labels', async () => {
    const dom = localizedDom()
    let cmd_suffix = '1'
    const cmd_host = dom.makeNode('div'),
      [setCmdLabels, refreshCmd, un_cmd] = CmdTab(
        cmd_host,
        [
          [
            'online',
            'Online',
            [
              ['cdn1', 'cdn1'],
              ['cdn2', 'cdn2']
            ],
            (h) => 'import ' + h + '@' + cmd_suffix,
            'js',
            'test_cmd_cdn'
          ],
          [
            'local',
            'Local',
            [
              ['bun', 'bun'],
              ['npx', 'npx']
            ],
            (p) => p + ' add',
            'sh'
          ]
        ],
        'online',
        'test_cmd_tab'
      )
    await tick()
    expect(findByClass(cmd_host, 'SelMenu').length).toBe(2)
    expect(findByClass(cmd_host, 'Code')[0].children[0].textContent).toBe(
      'import cdn1@1'
    )
    tapOption(findByClass(cmd_host, 'Opt')[1])
    expect(findByClass(cmd_host, 'Code')[0].children[0].textContent).toBe(
      'import cdn2@1'
    )
    cmd_suffix = '2'
    refreshCmd()
    expect(findByClass(cmd_host, 'Code')[0].children[0].textContent).toBe(
      'import cdn2@2'
    )
    const cmd_labels = ['在线', '本地']
    setCmdLabels(cmd_labels)
    expect(findByClass(cmd_host, 'CmdLbl').map((el) => el.textContent)).toEqual(
      cmd_labels
    )
    un_cmd()
    expect(cmd_host.children.length).toBe(0)
  })

  test('lazyMount retries a failed load and cleans up the mounted child', async () => {
    const dom = localizedDom()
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
        null,
        () => 'Retry me'
      )
    const status = findByClass(lazy_host, 'LoadBox')[0]
    expect($get(status, 'role')).toBe('status')
    expect($get(status, 'aria-busy')).toBe('true')
    expect(findByClass(status, 'Load')).toHaveLength(1)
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
  })

  test('mdHydrate restores code blocks and heading anchors across remounts', async () => {
    const dom = localizedDom()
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
    await waitForClass(md_art, 'Copy')
    expect(findByClass(md_art, 'MdCodeWrap').length).toBe(1)
    expect(findByClass(md_art, 'Copy').length).toBe(1)
    const md_a = findByClass(md_h2, 'MdA')
    expect(md_a.length).toBe(1)
    expect(md_a[0].getAttribute('href')).toBe('#intro')
    un_hyd_md()
    expect(md_pre.parentNode).toBe(md_art)
    expect(findByClass(md_art, 'MdCodeWrap')).toHaveLength(0)
    const again = mdHydrate(md_art)
    expect(findByClass(md_art, 'Copy')).toHaveLength(1)
    again()
    expect(findByClass(md_h2, 'MdA').length).toBe(0)
  })
})

const dragFlight = (rail, scene, dx) => {
  scene.rect = { left: 0, top: 0, width: 1000, height: 1200 }
  const event = {
    timeStamp: performance.now(),
    button: 0,
    pointerId: 1,
    pointerType: 'mouse',
    isPrimary: true,
    target: rail,
    currentTarget: rail,
    clientX: 627,
    clientY: 950
  }
  rail.emit('pointerdown', event)
  if (dx) document.emit(RAW_POINT, { ...event, clientX: event.clientX + dx })
  rail.emit('pointerup', event)
}

const fly = (host, draw, mode = 'tap') => {
  const rail = $one(host, 'FlightRail'),
    fire = $one(host, 'FlightButton'),
    scene = $one(host, 'FlightScene'),
    event = {
      button: 0,
      pointerId: 2,
      currentTarget: fire,
      pointerType: mode === 'touch' ? 'touch' : 'mouse'
    },
    now = performance.now()
  using time = spyOn(performance, 'now')
  for (let i = 1; i < flight.length; ++i) {
    time.mockReturnValue(now + i * TICK_MS)
    const cmd = flight[i]
    if (cmd >= TRIGGER) {
      const from = ray_li[rail.getAttribute('aria-valuenow')].mount_x
      dragFlight(rail, scene, ray_li[cmd & AIM_MASK].mount_x - from)
      if (mode === 'tap') {
        // A complete tap between animation frames must survive until sampling.
        fire.emit('pointerdown', event)
        fire.emit('pointerup', event)
      } else if (i === 1) {
        if (mode === 'key')
          window.emit('keydown', { target: rail, code: 'KeyF' })
        else fire.emit('pointerdown', event)
      }
    }
    // Skip one firing frame while holding F. The next frame must catch up.
    if (mode !== 'key' || i !== 3) draw(performance.now())
  }
  draw(now + (flight.length + ROUND_GAP / 2) * TICK_MS)
}

describe('ui/Captcha component', () => {
  const caption = (key, lang = 'zh') =>
      dict_by_lang[lang][captcha_dict.id][captcha_dict.keys[key]],
    empty = [0, flight_ms, []],
    drag = [
      1,
      flight_ms,
      [
        [500, -0.4, 0.2, true],
        [450, -0.32, 0.21, false],
        [400, -0.18, 0.22, false],
        [350, -0.02, 0.2, false]
      ]
    ]
  test('the local worker renders the seeded fixture and consumes each board once', async () => {
    const { default: requestNew } = await import(
        join(tmp_dir, 'Captcha/demo/request.js')
      ),
      [request, close] = requestNew(),
      { signal } = new AbortController(),
      { default: answerWrite } = await import(
        join(tmp_dir, 'Captcha/js/answer.js')
      )
    try {
      const [seed, field] = await request(signal)
      expect(field.length).toBe(FIELD_SIZE)
      const packet = answerWrite(seed, flight, drag)
      expect(await request(signal, packet.slice())).toBe(true)
      expect(await request(signal, packet)).toBe(false)
      const [next] = await request(signal)
      expect(next).not.toEqual(seed)
      expect(await request(signal, new Uint8Array(0))).toBe(false)
      expect(await request(signal, answerWrite(next, flight, drag))).toBe(false)
      const [third] = await request(signal)
      expect(await request(signal, answerWrite(third, flight, empty))).toBe(
        false
      )
      const ac = new AbortController(),
        pending = request(ac.signal)
      ac.abort()
      const replacement = request(signal)
      await expect(pending).rejects.toMatchObject({ name: 'AbortError' })
      expect((await replacement)[0]).toEqual(seed)
    } finally {
      close()
    }
  })

  test('a pending dialog releases only its own Load on abort or rejection', async () => {
    const { body } = localizedDom(),
      ac = new AbortController(),
      gate = Promise.withResolvers(),
      first = $loadWait(gate.promise, ac.signal),
      second = $loadWait(
        Promise.reject(Error('offline')),
        new AbortController().signal
      )
    expect(findByClass(body, 'Load')).toHaveLength(2)
    ac.abort()
    expect(findByClass(body, 'Load')).toHaveLength(1)
    await expect(second).rejects.toThrow('offline')
    expect(body.children).toHaveLength(0)
    gate.resolve('late')
    await first
    expect(body.children).toHaveLength(0)
  })

  test('GPU setup is outside the round and a lost device is replaced on retry', async () => {
    using clock = fakeClock()
    const dom = localizedDom()
    canvasShim(dom)
    const { gpu } = navigator,
      adapter = await gpu.requestAdapter(),
      device = await adapter.requestDevice(),
      gate = Promise.withResolvers(),
      original = gpu.requestAdapter
    gpu.requestAdapter = async () => gate.promise
    const un = Captcha(
        dom.body,
        () => testChallengeMake(),
        () => [PASS]
      ),
      state = () => $one(dom.body, 'Captcha').classList
    try {
      await tick()
      clock.advance(6000)
      expect(state().contains('loading')).toBe(true)
      gate.resolve({ requestDevice: async () => device })
      await tick()
      expect(state().contains('ready')).toBe(true)
      clock.advance(39000)
      expect(state().contains('ready')).toBe(true)
      device.destroy()
      await tick()
      expect(state().contains('fail')).toBe(true)
      gpu.requestAdapter = original
      $one(dom.body, 'CapResume').emit('click')
      await tick()
      expect(state().contains('ready')).toBe(true)
      expect(findByClass(dom.body, 'FlightScene')).toHaveLength(1)
    } finally {
      un()
    }
  })

  test('closing during GPU initialization discards a late device', async () => {
    const dom = localizedDom()
    canvasShim(dom)
    const gate = Promise.withResolvers(),
      destroy = () => ++released
    let released = 0
    navigator.gpu.requestAdapter = async () => ({
      requestDevice: () => gate.promise
    })
    const un = Captcha(
      dom.body,
      () => testChallengeMake(),
      () => [PASS]
    )
    await tick()
    un()
    gate.resolve({ destroy })
    await tick()
    expect(released).toBe(1)
    expect(findByClass(dom.body, 'FlightScene')).toHaveLength(0)
  })

  test('a change of language preserves the game, current aim and prompt', async () => {
    const dom = localizedDom(),
      host = dom.body
    canvasShim(dom)
    let issued = 0
    const un = Captcha(
      host,
      () => testChallengeMake(++issued),
      () => [PASS]
    )
    try {
      await tick()
      const rail = $one(host, 'FlightRail'),
        hint = $one(host, 'CapTipIco').children[0]
      expect($one(host, 'FlightButton')).toBeTruthy()
      const old = $one(host, 'CapRef').getAttribute('aria-label'),
        old_label = rail.getAttribute('aria-label')
      dragFlight(rail, $one(host, 'FlightScene'), 226)
      const aim = rail.getAttribute('aria-valuenow')
      expect(aim).toBe('127')
      setLang('en')
      await tick()
      expect($one(host, 'CapRef').getAttribute('aria-label')).not.toBe(old)
      expect($one(host, 'FlightRail')).toBe(rail)
      expect(rail.getAttribute('aria-label')).not.toBe(old_label)
      expect(rail.getAttribute('aria-valuenow')).toBe(aim)
      expect($one(host, 'FlightSlide').textContent).toBe(
        rail.getAttribute('aria-label')
      )
      expect($one(host, 'CapTipIco').children[0]).toBe(hint)
      expect(issued).toBe(1)
      $one(host, 'CapRef').emit('click')
      await tick()
      expect(issued).toBe(2)
      expect($one(host, 'FlightRail')).toBe(rail)
      expect(rail.getAttribute('aria-valuenow')).toBe('64')
    } finally {
      un()
    }
  })

  test('the turret only moves by dragging, while F can still fire', async () => {
    const dom = localizedDom(),
      draw = canvasShim(dom),
      host = dom.body,
      un = Captcha(
        host,
        () => testChallengeMake(),
        () => [PASS]
      )
    try {
      await tick()
      const rail = $one(host, 'FlightRail'),
        target = $one(host, 'FlightButton'),
        aim = () => Number(rail.getAttribute('aria-valuenow')),
        now = performance.now()
      const scene = $one(host, 'FlightScene')
      expect($one(host, 'FlightSlide').textContent).toBe('拖拽炮台瞄准')
      expect(rail.getAttribute('aria-keyshortcuts')).toBeFalsy()
      window.emit('keydown', { target, code: 'ArrowLeft' })
      window.emit('keydown', { target: rail, code: 'ArrowRight' })
      dragFlight(rail, scene, 0)
      expect(aim()).toBe(64)
      window.emit('keydown', { target, code: 'KeyF' })
      dragFlight(rail, scene, -243)
      draw(now + 50)
      expect(aim()).toBe(0)
      expect($one(host, 'FlightButton').classList.contains('Firing')).toBe(true)
      window.emit('blur')
      window.emit('focus')
      draw(now + 600)
      expect(aim()).toBe(0)
      expect($one(host, 'FlightButton').classList.contains('Firing')).toBe(
        false
      )
    } finally {
      un()
    }
  })

  test('FlightGuide ignores invalid or active presses and clears on action or blur', async () => {
    const dom = localizedDom(),
      host = dom.body
    canvasShim(dom)
    const un = Captcha(
      host,
      () => testChallengeMake(),
      () => [PASS]
    )
    try {
      await tick()
      const scene = $one(host, 'FlightScene'),
        rail = $one(host, 'FlightRail'),
        target = $one(host, 'FlightButton'),
        guide = $one(host, 'FlightGuide'),
        shown = () => scene.classList.contains('Guide')
      expect(guide.getAttribute('role')).toBe('status')
      scene.emit('pointerdown', {
        target: scene,
        button: 0,
        isTrusted: false
      })
      expect(shown()).toBe(false)
      scene.emit('pointerdown', { target: scene, button: 2 })
      expect(shown()).toBe(false)
      scene.emit('pointerdown', { target: scene, button: 0 })
      expect(shown()).toBe(true)
      window.emit('keydown', { target, code: 'KeyF' })
      expect(shown()).toBe(false)
      // Clicking empty sky while firing does not re-open the guide.
      scene.emit('pointerdown', { target: scene, button: 0 })
      expect(shown()).toBe(false)
      window.emit('keyup', { target, code: 'KeyF' })
      scene.emit('pointerdown', { target: scene, button: 0 })
      expect(shown()).toBe(true)
      dragFlight(rail, scene, 0)
      expect(shown()).toBe(false)
      scene.emit('pointerdown', { target: scene, button: 0 })
      expect(shown()).toBe(true)
      window.emit('blur')
      expect(shown()).toBe(false)
    } finally {
      un()
    }
  })

  test('records global board-relative motion only while a prompt is active', async () => {
    const dom = localizedDom(),
      { default: trace } = await import(join(tmp_dir, 'Captcha/js/trace.js')),
      stage = dom.makeNode('div'),
      [reset, capture, drop, activate, track] = trace(),
      move = (timeStamp, x) =>
        dom.emit(RAW_POINT, {
          target: dom.body,
          timeStamp,
          clientX: x,
          clientY: 320,
          pointerType: 'mouse',
          isPrimary: true
        })
    stage.rect = { left: 100, top: 20, width: 200, height: 200 }
    const at = 1000
    reset(stage, at)
    move(at, -100)
    move(at + 12, 50)
    move(at + 49, 51)
    move(at + 50, 90)
    dom.emit('scroll')
    move(at + 100, 400)
    activate(false)
    move(at + 160, 420)
    activate(true)
    move(at + 200, 200)

    expect(capture(1, 240)[2]).toEqual([
      [240, -1, 1.5, true],
      [190, -0.05, 1.5, false],
      [140, 1.5, 1.5, true],
      [40, 0.5, 1.5, true]
    ])
    // Untrusted synthetic events past the 50 ms throttle window are ignored.
    dom.emit(RAW_POINT, {
      target: dom.body,
      timeStamp: at + 260,
      clientX: 300,
      clientY: 320,
      pointerType: 'mouse',
      isPrimary: true,
      isTrusted: false
    })
    expect(capture(1, 280)[2]).toHaveLength(4)
    reset()
    move(at + 300, 200)
    reset(stage, at)
    expect(capture(1, 240)[2]).toHaveLength(0)
    const steps = BOARD_MS / TICK_MS
    for (let i = 0; i < steps; ++i)
      move(at + i * TICK_MS, 100 + (200 * i) / steps)
    const points = capture(1, BOARD_MS - 1)[2]
    expect(points.length).toBeLessThanOrEqual(TRACE_LIMIT)
    expect(points[0][0]).toBe(BOARD_MS - 1)
    expect(points.at(-1)[0]).toBe(TICK_MS - 1)
    for (let i = 1; i < points.length; ++i)
      if (!points[i][3]) expect(points[i - 1][0] - points[i][0]).toBe(TICK_MS)
    drop()
    const start = 2000
    reset(stage, start)
    track(2)
    for (const [pointerId, dt] of [
      [1, 0],
      [2, 100],
      [2, BOARD_MS - 1000],
      [2, BOARD_MS + 1]
    ]) {
      dom.emit(RAW_POINT, {
        target: dom.body,
        pointerId,
        timeStamp: start + dt,
        clientX: 200,
        clientY: 120,
        pointerType: 'touch',
        isPrimary: pointerId === 1
      })
    }
    expect(capture(2, BOARD_MS - 1)[2]).toEqual([
      [BOARD_MS - 101, 0.5, 0.5, true],
      [999, 0.5, 0.5, false]
    ])
    // Out-of-range coordinates insert a gap instead of overflowing packet shift.
    const oob = 4000
    reset(stage, oob)
    move(oob, 150)
    move(oob + 50, 50000)
    move(oob + 100, 180)
    const oob_pts = capture(1, 200)[2]
    expect(oob_pts).toHaveLength(2)
    expect(oob_pts[1][3]).toBe(true)
    drop()
  })

  test('traceBuffer preserves time and device boundaries across wraps and resets', async () => {
    const { default: traceBuffer } = await import(
        join(tmp_dir, 'Captcha/js/traceBuffer.js')
      ),
      buf = traceBuffer(),
      count = 3 * TRACE_LIMIT + 7,
      last = count - 4,
      elapsed = last * TICK_MS,
      expected = []
    buf.reset(0)
    for (let i = 0; i < count; ++i)
      buf.push(i * TICK_MS, i / count, 0.5, 1 + (i & 1))
    for (let i = last; i >= count - TRACE_LIMIT; i -= 2)
      expected.push([(last - i) * TICK_MS, i / count, 0.5, true])
    expect(buf.capture(0, elapsed)).toEqual([
      1 + (last & 1),
      elapsed,
      expected.reverse()
    ])
    buf.reset(0)
    expect(buf.capture(0, elapsed)).toEqual([0, elapsed, []])
    buf.push(0, 0.5, 0.5, 1)
    expect(buf.capture(0, 0)).toEqual([1, 0, [[0, 0.5, 0.5, true]]])
  })

  test('traceBuffer prefers active board-local drag strokes over idle hover strokes', async () => {
    const { default: traceBuffer } = await import(
        join(tmp_dir, 'Captcha/js/traceBuffer.js')
      ),
      buf = traceBuffer()
    buf.reset(1000)
    // Early distant idle hover (24 points, x=4..5 -> shift=2 if anchored).
    for (let i = 0; i < 24; ++i)
      buf.push(1000 + i * 50, 4 + i * 0.04, 0.5, 1, false)
    // Active board-local drag (12 points, |x|,|y| <= 1.99 -> fine & drag, rank=3).
    buf.leave()
    for (let i = 0; i < 12; ++i)
      buf.push(2200 + i * 50, 0.1 + i * 0.05, 0.8, 1, true)
    // Fine idle hover fills recent window so both earlier strokes are evicted.
    buf.leave()
    for (let i = 0; i < 80; ++i)
      buf.push(2800 + i * 50, 0.2 + i * 0.005, 0.9, 1, false)
    // NaN timestamps must be rejected without poisoning the throttle clock.
    expect(buf.push(Number.NaN, 0.5, 0.5, 1, false)).toBe(false)
    expect(buf.push(6760, 0.5, 0.5, 1, false)).toBe(false)
    const [kind, elapsed, pts] = buf.capture(1, 5800)
    expect(kind).toBe(1)
    expect(elapsed).toBe(5800)
    expect(pts.length).toBeLessThanOrEqual(TRACE_LIMIT)
    // Anchor must be the fine drag stroke starting at t=2200 (age=4600), not the distant hover at t=1000.
    expect(pts[0][0]).toBe(4600)
    expect(pts[0][1]).toBeCloseTo(0.1)
    expect(pts[0][3]).toBe(true)
    // Seam between anchored drag and recent hover must be marked as a gap.
    expect(pts[12][3]).toBe(true)
    expect(buf.capture(1, 1700)[2]).toHaveLength(11)
  })

  test('inactive windows defer issuing and refocus never restarts an expired round', async () => {
    using clock = fakeClock()
    const dom = localizedDom()
    canvasShim(dom)
    let focused = false,
      requests = 0
    dom.hasFocus = () => focused
    const un = Captcha(
      dom.body,
      () => testChallengeMake(++requests),
      () => [RETRY]
    )
    try {
      expect(requests).toBe(0)
      focused = true
      window.emit('focus')
      await tick()
      expect(requests).toBe(1)
      clock.advance(BOARD_MS - 1)
      expect(requests).toBe(1)
      focused = false
      window.emit('blur')
      clock.advance(1)
      expect(requests).toBe(1)
      focused = true
      window.emit('focus')
      await tick()
      expect(requests).toBe(1)
      expect($one(dom.body, 'CapMessage').textContent).toBe(caption('fail'))
      $one(dom.body, 'CapResume').emit('click')
      expect(requests).toBe(2)
    } finally {
      un()
    }
  })

  test('inactive loading shows a resume action and recovers from a stalled request', async () => {
    using clock = fakeClock()
    const dom = localizedDom(),
      host = dom.body,
      stalled = Promise.withResolvers(),
      calls = []
    canvasShim(dom)
    dom.hasFocus = () => false
    const un = Captcha(
      host,
      (signal) => {
        calls.push(signal)
        return calls.length === 1 ? stalled.promise : testChallengeMake()
      },
      () => [PASS]
    )
    try {
      expect(findByClass(host, 'LoadBox')).toHaveLength(0)
      expect(calls).toHaveLength(0)
      await tick()
      const start = $one(host, 'CapResume')
      expect(start.parentNode).toBe($one(host, 'Captcha'))
      expect($one(host, 'CapAction').textContent).toBe(caption('flight_start'))
      start.emit('click')
      expect(calls).toHaveLength(1)
      clock.advance(8000)
      expect(calls[0].aborted).toBe(true)
      expect(findByClass(host, 'LoadBox')).toHaveLength(0)
      clock.advance(30000)
      expect(calls).toHaveLength(1)
      expect($one(host, 'CapMessage').textContent).toBe(caption('load_fail'))
      start.emit('click')
      await tick()
      expect($one(host, 'Captcha').classList.contains('ready')).toBe(true)
      stalled.resolve(testChallengeMake(3))
      await tick()
      expect(calls).toHaveLength(2)
      expect($one(host, 'FlightButton')).toBeTruthy()
    } finally {
      un()
    }
  })

  test('a stalled verification is aborted once and never resubmitted', async () => {
    using clock = fakeClock()
    const dom = localizedDom(),
      host = dom.body,
      draw = canvasShim(dom),
      calls = []
    let issued = 0
    const un = Captcha(
      host,
      () => testChallengeMake(++issued),
      (id, commands, trace, signal) => {
        calls.push(signal)
        return new Promise(() => {})
      }
    )
    try {
      await tick()
      fly(host, draw, 'mouse')
      expect(calls).toHaveLength(1)
      clock.advance(8000)
      expect(calls[0].aborted).toBe(true)
      clock.advance(30000)
      expect(issued).toBe(1)
      $one(host, 'CapResume').emit('click')
      await tick()
      expect(issued).toBe(2)
      expect(calls).toHaveLength(1)
      expect($one(host, 'Captcha').classList.contains('ready')).toBe(true)
    } finally {
      un()
    }
  })

  test('expiry neither submits nor reloads until the user retries', async () => {
    using clock = fakeClock()
    const dom = localizedDom(),
      draw = canvasShim(dom),
      host = dom.body
    let issued = 0,
      submitted = 0
    const un = Captcha(
      host,
      () => testChallengeMake(++issued),
      () => {
        ++submitted
        return [PASS]
      }
    )
    try {
      await tick()
      const gauge = $one(host, 'FlightGauge'),
        timer = $one(host, 'FlightTimer'),
        now = performance.now()
      expect(gauge.getAttribute('aria-valuenow')).toBe('100')
      draw(now + 45000)
      expect(gauge.getAttribute('aria-valuenow')).toBe('25')
      draw(now + BOARD_MS - 5000)
      expect(gauge.getAttribute('aria-valuenow')).toBe('8')
      clock.advance(BOARD_MS)
      expect(gauge.getAttribute('aria-valuenow')).toBe('0')
      expect($one(host, 'Captcha').classList.contains('fail')).toBe(true)
      expect($one(host, 'CapMessage').textContent).toBe(caption('fail'))
      expect($one(host, 'CapAction').textContent).toBe(caption('play_again'))
      clock.advance(60000)
      expect(issued).toBe(1)
      $one(host, 'CapResume').emit('click')
      await tick()
      expect(issued).toBe(2)
      expect(submitted).toBe(0)
      expect($one(host, 'FlightTimer')).toBe(timer)
      expect(gauge.getAttribute('aria-valuenow')).toBe('100')
    } finally {
      un()
    }
  })

  test('each flight owns its own verification result and disarms on a hit', async () => {
    expect(() => initCaptcha()).toThrow()
    const dom = localizedDom(),
      draw = canvasShim(dom),
      a = dom.makeNode('div'),
      b = dom.makeNode('div')
    const run = (host, status) =>
      Captcha(
        host,
        () => testChallengeMake(),
        () => [status]
      )
    const drop_a = run(a, PASS),
      drop_b = run(b, RETRY)
    try {
      await tick()
      fly(a, draw, 'key')
      await tick()
      expect($one(a, 'CapDone').textContent).toBe(caption('ok'))
      expect($one(a, 'CapHead')).toBeNull()
      expect($one(a, 'CapStage')).toBeNull()
      expect($one(b, 'Captcha').classList.contains('ready')).toBe(true)
    } finally {
      drop_a()
      drop_b()
    }
  })

  test('a rejected flight waits for a single explicit retry across language changes', async () => {
    using clock = fakeClock()
    const dom = localizedDom(),
      draw = canvasShim(dom),
      host = dom.body
    let issued = 0
    const un = Captcha(
      host,
      () => testChallengeMake(++issued),
      () => [RETRY]
    )
    try {
      await tick()
      const badge = $one(host, 'CapRound'),
        round_li = [badge.textContent]
      fly(host, (now) => {
        draw(now)
        const value = badge.textContent
        if (value !== round_li.at(-1)) round_li.push(value)
      })
      expect(round_li).toEqual(['1/6', '2/6', '3/6', '4/6', '5/6', '6/6'])
      await tick()
      expect($one(host, 'Captcha').classList.contains('fail')).toBe(true)
      const replay = $one(host, 'CapResume')
      expect($one(host, 'CapMessage').textContent).toBe(caption('fail'))
      setLang('en')
      await tick()
      expect($one(host, 'CapMessage').textContent).toBe(caption('fail', 'en'))
      expect($one(host, 'CapAction').textContent).toBe(
        caption('play_again', 'en')
      )
      clock.advance(60000)
      expect(issued).toBe(1)
      replay.emit('click')
      replay.emit('click')
      await tick()
      expect($one(host, 'Captcha').classList.contains('ready')).toBe(true)
      expect(issued).toBe(2)
      expect(badge.textContent).toBe('1/6')
    } finally {
      un()
    }
  })

  test('a network error waits for a manual retry without a verification failure', async () => {
    const dom = localizedDom(),
      host = dom.makeNode('div'),
      data = testChallengeMake()
    canvasShim(dom)
    let req_cnt = 0
    const [mount] = initCaptcha(
      async () => {
        if (++req_cnt === 1) throw new Error('offline')
        return data
      },
      () => [RETRY]
    )
    let un_cap
    using clock = fakeClock()
    try {
      un_cap = mount(host)
      await tick()
      expect(req_cnt).toBe(1)
      expect($one(host, 'CapMessage').textContent).toBe(caption('load_fail'))
      clock.advance(60000)
      expect(req_cnt).toBe(1)
      $one(host, 'CapResume').emit('click')
      await tick()
      expect(req_cnt).toBe(2)
      expect($one(host, 'CapMessage').textContent).toBe('')
      expect(findByClass(host, 'CapTipIco').length).toBe(1)
      expect(findByClass(host, 'CapTitle')[0].textContent).not.toBe('')
    } finally {
      un_cap?.()
    }
  })

  test('the dialog keeps only the success mark for 600 ms before resolving', async () => {
    using clock = fakeClock()
    const dom = localizedDom(),
      draw = canvasShim(dom),
      [, open] = initCaptcha(
        () => testChallengeMake(),
        () => [PASS]
      ),
      result = open()
    await tick()
    fly(dom.body, draw)
    await tick()
    clock.advance(599)
    expect($one(dom.body, 'CapDone').getAttribute('role')).toBe('status')
    clock.advance(1)
    expect(await result).toBe(true)
    expect($one(dom.body, 'CapBox')).toBeNull()
  })

  test('the bound captcha dialog aborts pending callbacks on close and honors AbortSignal', async () => {
    const dom = makeDomShim()
    globalThis.document = dom
    globalThis.window = dom.defaultView
    globalThis.IntersectionObserver = class {
      observe() {}
      disconnect() {}
      takeRecords() {
        return []
      }
    }
    const host = dom.body,
      ac = new AbortController(),
      sig_li = [],
      [, open] = initCaptcha(
        (signal) => {
          sig_li.push(signal)
          return new Promise(() => {})
        },
        () => [RETRY]
      )
    ac.abort()
    expect(await open(ac.signal)).toBe(false)
    expect(sig_li.length).toBe(0)
    expect(host.children.length).toBe(0)
    const manual = open()
    await tick()
    expect(sig_li[0].aborted).toBe(false)
    findByClass(host, 'Mask')[0].emit('click')
    expect(await manual).toBe(false)
    expect(sig_li[0].aborted).toBe(true)
    expect(host.children.length).toBe(0)
    const ext = new AbortController(),
      abort = open(ext.signal)
    await tick()
    expect(sig_li[1].aborted).toBe(false)
    ext.abort()
    expect(await abort).toBe(false)
    expect(sig_li[1].aborted).toBe(true)
    expect(host.children.length).toBe(0)
  })
})

describe('ui/net', () => {
  test('only accepts HTTP origins and keeps the newest binding active', () => {
    const { init, apiUrl } = netMod,
      first = init('http://127.0.0.1:8800'),
      base = 'https://api.example.com/v2',
      second = init(base)
    try {
      first()
      for (const url of [
        undefined,
        null,
        '',
        '/api',
        '//api.example.com',
        'api.example.com',
        'https://',
        'ftp://api.example.com',
        new URL(base)
      ]) {
        expect(() => init(url)).toThrow(TypeError)
      }
      expect(apiUrl('/user')).toBe(base + '/user')
    } finally {
      second()
    }
    expect(() => apiUrl('/user')).toThrow('init(url)')
  })

  test('network errors share one toast without replaying requests or exposing signed URLs', async () => {
    const dom = localizedDom(),
      { default: netToast } = await import(join(tmp_dir, 'Toast/net.js')),
      { netFetch, netError, setFetch } = netMod,
      stop = netToast(),
      url = 'https://cdn.example/file?token=private',
      signal = AbortSignal.abort(Error('closed')),
      notice = () => findByClass(dom.body, 'Toast'),
      offline = new TypeError('offline')
    let count = 0
    const unset = setFetch(async (_, init) => {
      ++count
      init?.signal?.throwIfAborted()
      if (init?.method === 'POST') throw offline
      return new Response(null, { status: 503 })
    })
    try {
      await tick()
      await expect(netFetch(url, { signal })).rejects.toBe(signal.reason)
      expect((await netFetch(url, {}, (code) => code === 503)).status).toBe(503)
      expect(notice()).toHaveLength(0)
      await Promise.all([netFetch(url), netFetch(url)])
      expect(notice()).toHaveLength(1)
      const first = notice()[0],
        text = $one(first, 'Body').textContent
      expect(text).toContain('503')
      expect(text).not.toContain('private')
      await expect(netFetch(url, { method: 'POST' })).rejects.toBe(offline)
      expect(notice()).toHaveLength(1)
      expect(notice()[0]).not.toBe(first)
      netError(url, Error('chunk'))
      expect(notice()).toHaveLength(1)
      expect(count).toBe(5)
    } finally {
      unset()
      stop()
    }
    expect(notice()).toHaveLength(0)
  })

  test('body interruptions are reported once while cancellation and malformed JSON stay local', async () => {
    const { init, setFetch, setOnError, netRead, fTxt, fBin, fRaw } = netMod,
      interrupted = new TypeError('connection lost'),
      broken = () =>
        new Response(
          new ReadableStream({
            start(controller) {
              controller.error(interrupted)
            }
          })
        ),
      err_li = [],
      stop = init('https://cdn.example'),
      unset = setFetch(broken),
      off = setOnError((_, err) => err_li.push(err))
    try {
      const malformed = new Response('{'),
        canceled = broken(),
        ac = new AbortController(),
        task = netRead(canceled, canceled.text(), ac.signal)
      ac.abort()
      await expect(task).rejects.toBe(interrupted)
      await expect(netRead(malformed, malformed.json())).rejects.toThrow(
        SyntaxError
      )
      expect(err_li).toHaveLength(0)
      for (const read of [fTxt, fBin, fRaw])
        await expect(read('/file')).rejects.toBe(interrupted)
      expect(err_li).toEqual([interrupted, interrupted, interrupted])
    } finally {
      off()
      unset()
      stop()
    }
  })

  test('net preserves explicit language headers and reports only actionable errors', async () => {
    localizedDom()
    const {
        init,
        setFetch,
        setOnError,
        apiUrl,
        fBin,
        fJson,
        fRaw,
        fReq,
        fTxt
      } = netMod,
      unset = init('https://api.example.com/v1/')
    try {
      const net_call_li = [],
        err_li = []
      setOnError((label, err) => err_li.push([label, err]))
      setFetch(async (url, init) => {
        const hdr = new Headers(init?.headers)
        net_call_li.push([String(url), init, hdr.get('accept-language')])
        if (String(url).endsWith('/json')) {
          return new Response(JSON.stringify({ ok: 1 }), { status: 200 })
        }
        if (String(url).endsWith('/fail')) {
          return new Response('nope', { status: 502 })
        }
        if (String(url).endsWith('/boom')) {
          throw new Error('offline')
        }
        if (String(url).endsWith('/aborted')) {
          const e = new Error('aborted')
          e.name = 'AbortError'
          throw e
        }
        return new Response(new Uint8Array([5, 6]), { status: 201 })
      })

      expect(apiUrl('/todo')).toBe('https://api.example.com/v1/todo')
      for (const path of ['todo', '//other.test/v', 'https://other.test/v']) {
        expect(() => apiUrl(path)).toThrow(TypeError)
      }
      expect(await fJson('/json')).toEqual({ ok: 1 })
      expect(net_call_li[0][2]).toBe('zh')
      expect(net_call_li[0][1].credentials).toBe('include')
      await fTxt('/text', { headers: { 'accept-language': 'fr' } })
      expect(net_call_li[1][2]).toBe('fr')
      expect(await fBin('/bin')).toEqual(new Uint8Array([5, 6]))
      const [raw_st, raw_u8] = await fRaw('/fail')
      expect(raw_st).toBe(502)
      expect(new TextDecoder().decode(raw_u8)).toBe('nope')
      expect(err_li.length).toBe(0)

      await expect(fReq('/fail')).rejects.toMatchObject({ status: 502 })
      await expect(fTxt('/boom')).rejects.toMatchObject({ message: 'offline' })
      await expect(fTxt('/aborted')).rejects.toMatchObject({
        name: 'AbortError'
      })
      expect(err_li.length).toBe(2)
      expect(err_li[0]).toEqual(['api.example.com/v1/fail', 502])
      expect(err_li[1][0]).toBe('api.example.com/v1/boom')
    } finally {
      unset()
      setFetch(null)
      setOnError(null)
    }
  })
})

describe('ui/Auth', () => {
  const accept = () => 1,
    signedIn = () => [1, 'Mira'],
    initAccounts = (
      auth,
      list,
      select = signedIn,
      signout = accept,
      all = accept,
      forget = accept,
      url
    ) => auth.init(list, select, signout, all, forget, undefined, url),
    authModule = async () => {
      const id = crypto.randomUUID(),
        [
          proto,
          shell,
          { default: authAccount },
          { default: authMail },
          { default: authSms },
          { default: authOauth }
        ] = await Promise.all([
          import(join(tmp_dir, 'user', '_.js') + '?' + id),
          import(join(tmp_dir, 'Auth', '_.js') + '?' + id),
          import(join(tmp_dir, 'AuthAccount', '_.js') + '?' + id),
          import(join(tmp_dir, 'AuthMail', '_.js') + '?' + id),
          import(join(tmp_dir, 'AuthSms', '_.js') + '?' + id),
          import(join(tmp_dir, 'AuthOauth', '_.js') + '?' + id)
        ]),
        [init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use] =
          shell.authBind(),
        off_account = use(authAccount())
      return {
        ...proto,
        init,
        onAuth,
        authRefresh,
        setBroadcast,
        Auth,
        authDialog,
        authOpen: (dom) => authDialog(dom)[0],
        use,
        offAccount: off_account,
        setEmail: (...args) => use(authMail(...args)),
        setSms: (...args) => use(authSms(...args)),
        setProvider: (...args) => use(authOauth(...args)),
        setAccount: (renderAvatar) => use(authAccount(renderAvatar))
      }
    },
    authFixture = async () => {
      const dom = localizedDom(),
        auth = await authModule(),
        byClass = (cls) => findByClass(dom.body, cls),
        inputs = () =>
          byClass('Input')
            .map((el) => el.children[0])
            .filter((el) => el.getAttribute('role') !== 'combobox')
      initAccounts(auth, () => [])
      return { dom, auth, byClass, inputs, open: auth.authOpen }
    }

  test('Switch preserves the checked state on relabel and releases the change listener', async () => {
    const dom = localizedDom(),
      { default: Switch } = await import(join(tmp_dir, 'Switch/_.js')),
      seen = [],
      [input, init, drop] = Switch(dom.body, true, (value) => seen.push(value))
    init('已有头像')
    expect(input.type).toBe('checkbox')
    expect(input.getAttribute('role')).toBe('switch')
    expect(input.defaultChecked).toBe(true)
    input.checked = false
    input.emit('change')
    init('Has avatar')
    expect(input.checked).toBe(false)
    expect(findByClass(dom.body, 'SwitchLabel')[0].textContent).toBe(
      'Has avatar'
    )
    drop()
    drop()
    input.emit('change')
    expect(seen).toEqual([false])
    expect(dom.body.children).toHaveLength(0)
  })

  test('UserConf demo switches the avatar in an embedded card and cleans up a live editor', async () => {
    const dom = localizedDom(),
      demo = await demoLoad('UserConf'),
      unmount = demo(dom.body)
    await tick()
    const card = findByClass(dom.body, 'BoxCard')[0],
      toggle = findByClass(dom.body, 'Switch')[0].children[1]
    expect(findByClass(dom.body, 'Mask')).toHaveLength(0)
    expect(findByClass(card, 'AvatarRow')).toHaveLength(1)
    toggle.checked = false
    toggle.emit('change')
    await waitForClass(card, 'AvatarUpload')
    expect(findByClass(card, 'AvatarRow')).toHaveLength(0)
    toggle.checked = true
    toggle.emit('change')
    await waitForClass(card, 'AvatarRow')
    const starts = findByClass(card, 'EditStart')
    expect(starts).toHaveLength(5)
    starts[3].emit('click')
    expect(findByClass(dom.body, 'Skeleton')).toHaveLength(1)
    await waitForClass(dom.body, 'InputCode')
    expect(findByClass(dom.body, 'InputCode')).toHaveLength(1)
    unmount()
    expect(dom.body.children).toHaveLength(0)
  })

  test('settings belong to the selected signed-in user and survive a language change', async () => {
    const { dom, auth, byClass, inputs, open } = await authFixture(),
      { init, nameField } = await import(join(tmp_dir, 'UserConf/_.js')),
      rows = [
        [1, 'Mira', auth.CURRENT, auth.EMAIL],
        [2, 'Kai', auth.SIGNIN, auth.EMAIL],
        [3, 'Alex', auth.EXITED, auth.EMAIL]
      ],
      calls = [],
      saved = Promise.withResolvers(),
      mount = init((uid) => [rows[uid - 1][1]]).push(
        nameField(async (uid, name) => {
          calls.push([uid, name])
          await saved.promise
          rows[uid - 1][1] = name
          return auth.ACCEPTED
        })
      )
    auth.init(() => rows, signedIn, accept, accept, accept, mount)
    const opened = open()
    await waitForClass(dom.body, 'DropLabel')
    await tick()
    expect(byClass('DropLabel')).toHaveLength(4)
    byClass('DropTrigger')[1].emit('click')
    tapOption(byClass('AuthConfOpen')[1])
    await tick()
    expect(byClass('Box')).toHaveLength(1)
    expect(byClass('EditValue')[0].textContent).toBe('Kai')
    byClass('EditStart')[0].emit('click')
    const [input] = inputs()
    input.value = ' Sky '
    await setLang('en')
    expect(inputs()[0]).toBe(input)
    expect(input.value).toBe(' Sky ')
    await setLang('zh')
    const form = byClass('EditForm')[0]
    form.emit('submit')
    form.emit('submit')
    expect(calls).toEqual([[2, 'Sky']])
    byClass('StepBack')[0].emit('click')
    expect(byClass('EditForm')[0]).toBe(form)
    saved.resolve()
    await tick()
    byClass('StepBack')[0].emit('click')
    await tick()
    expect(byClass('AuthName')[1].textContent).toBe('Sky')
    expect(rows[0][2]).toBe(auth.CURRENT)
    tapOption(byClass('AuthConfOpen')[1])
    await tick()
    rows[1][2] = auth.EXITED
    await auth.authRefresh()
    expect(byClass('UserConf')).toHaveLength(0)
    expect(byClass('AuthConfOpen')).toHaveLength(1)
    byClass('Mask')[0].emit('click')
    expect(await opened).toBe(false)
  })

  test.each([
    ['emailField', 'mira@example.com', 'sky@example.com'],
    ['phoneField', '+8613800000000', '+8613900000000']
  ])(
    '%s can add, edit, promote and remove verified contacts',
    async (field, first, second) => {
      const { dom, byClass, inputs } = await authFixture(),
        mod = await import(join(tmp_dir, 'UserConf/_.js')),
        calls = [],
        notify = [],
        send = Promise.withResolvers(),
        mount = mod
          .init(() => ['Mira', [], []])
          .push(
            mod[field](
              (uid, value, signal) => {
                calls.push([uid, value, signal])
                return send.promise
              },
              (uid, old, next, code) => {
                calls.push([uid, old, next, code])
                return Number(code === '123456')
              },
              (...args) => {
                calls.push(args)
                return 1
              },
              (...args) => {
                calls.push(args)
                return 1
              }
            )
          ),
        un = mount(dom.body, 7, () => notify.push(1)),
        values = () =>
          byClass('ManageItem').map(
            (el) => findByClass(el, 'EditValue')[0].textContent
          ),
        fill = (value, token) => {
          const [target, code] = inputs()
          target.value = value
          target.emit('input')
          code.value = token
          return target
        },
        submit = async () => {
          byClass('EditForm')[0].emit('submit')
          await tick()
        },
        click = (cls, index = 0) => byClass(cls)[index].emit('click')
      await tick()
      click('EditStart')
      expect(byClass('Skeleton').length + byClass('InputCode').length).toBe(1)
      await waitForClass(dom.body, 'InputCode')
      const target = fill(first, '123456')
      target.reportValidity = () => true
      byClass('InputCodeSend')[0].emit('click')
      expect(calls[0].slice(0, 2)).toEqual([7, first])
      click('EditCancel')
      expect(calls[0][2].aborted).toBe(true)
      send.resolve(60)
      click('EditStart')
      expect(byClass('Load')).toHaveLength(0)
      expect(byClass('InputCode')).toHaveLength(1)
      await tick()
      fill(first, 'wrong')
      await submit()
      expect(byClass('EditError')[0].textContent).not.toBe('')
      inputs()[1].value = '123456'
      await submit()
      expect(byClass('EditValue')[0].textContent).toBe(first)
      click('EditStart')
      expect(byClass('Load').length + byClass('ManageItem').length).toBe(1)
      click('StepBack')
      await import(join(tmp_dir, 'UserConf/manage.js'))
      expect(byClass('Load')).toHaveLength(0)
      expect(byClass('ManageItem')).toHaveLength(0)
      click('EditStart')
      await waitForClass(dom.body, 'ManageItem')
      expect(byClass('Load')).toHaveLength(0)
      expect(values()).toEqual([first])
      expect(byClass('EditLabel')[0].textContent).not.toBe('')
      click('ContactAdd')
      await waitForClass(dom.body, 'InputCode')
      fill(second, '123456')
      await submit()
      expect(byClass('Load')).toHaveLength(0)
      expect(calls.at(-1)).toEqual([7, '', second, '123456'])
      expect(values()).toEqual([first, second])
      click('DropTrigger')
      tapOption(byClass('DropItem')[0])
      await tick()
      expect(calls.at(-1)).toEqual([7, second])
      expect(values()).toEqual([second, first])
      expect(byClass('EditLabel')[0].textContent).not.toBe('')
      click('EditStart', 1)
      await waitForClass(dom.body, 'InputCode')
      const replacement =
        field === 'phoneField' ? '+8613500000000' : 'a@example.com'
      fill(replacement, '123456')
      await submit()
      expect(calls.at(-1)).toEqual([7, first, replacement, '123456'])
      expect(values()).toEqual([second, replacement])
      click('DropTrigger')
      tapOption(byClass('DropItem')[1])
      byClass('ConfirmActions')[0].children[0].emit('click')
      await tick()
      expect(values()).toEqual([second, replacement])
      click('DropTrigger')
      tapOption(byClass('DropItem')[1])
      byClass('ConfirmActions')[0].children[1].emit('click')
      await tick()
      expect(calls.at(-1)).toEqual([7, replacement])
      expect(values()).toEqual([second])
      expect(notify).toHaveLength(5)
      expect(byClass('DropTrigger')).toHaveLength(0)
      expect($has(byClass('ContactAdd')[0], 'Add')).toBe(true)
      click('StepBack')
      expect(byClass('ContactList')).toHaveLength(0)
      // The overview binds its label and value after the language bundle resolves.
      await tick()
      expect(byClass('EditLabel')[0].textContent).not.toBe('')
      expect(byClass('EditValue')[0].textContent).toBe(second)
      un()
      un()
      expect(dom.body.children).toHaveLength(0)
    }
  )

  test('InlineEdit skips unchanged text, cancels drafts and lets users retry a rejected value', async () => {
    const { dom, byClass, inputs } = await authFixture(),
      { default: InlineEdit } = await import(join(tmp_dir, 'InlineEdit/_.js')),
      calls = [],
      saved = [],
      [init, start, unmount] = InlineEdit(
        dom.body,
        'Kai',
        (name) => {
          calls.push(name)
          return Number(name !== 'Mira')
        },
        (name) => saved.push(name)
      ),
      submit = async (text) => {
        inputs()[0].value = text
        inputs()[0].emit('input')
        byClass('InlineForm')[0].emit('submit')
        await tick()
      }
    const taken = 'Unavailable'
    init('用户名', taken)
    start()
    await submit(' Kai ')
    expect(calls).toEqual([])
    byClass('EditLine')[0].emit('dblclick')
    inputs()[0].value = 'draft'
    byClass('InlineForm')[0].emit('keyup', { key: 'Escape' })
    expect(byClass('EditValue')[0].textContent).toBe('Kai')
    start()
    await submit('Mira')
    expect(byClass('EditError')[0].textContent).toBe(taken)
    expect(inputs()[0].value).toBe('Mira')
    await submit(' Sky ')
    expect(calls).toEqual(['Mira', 'Sky'])
    expect(saved).toEqual(['Sky'])
    expect(byClass('EditValue')[0].textContent).toBe('Sky')
    unmount()
  })

  test('a pending rename refreshes once without reopening settings or taking focus after unmount', async () => {
    const { dom, byClass, inputs } = await authFixture(),
      { init, nameField } = await import(join(tmp_dir, 'UserConf/_.js')),
      pending = Promise.withResolvers(),
      mount = init(() => ['Mira']).push(nameField(() => pending.promise))
    let refreshed = 0
    const drop = mount(dom.body, 1, () => ++refreshed),
      trigger = await waitForClass(dom.body, 'EditStart')
    trigger.emit('click')
    inputs()[0].value = 'Sky'
    const [form] = byClass('EditForm')
    form.emit('submit')
    form.emit('submit')
    form.emit('keyup', { key: 'Escape' })
    expect(byClass('EditForm')[0]).toBe(form)
    drop()
    expect(refreshed).toBe(0)
    pending.resolve(1)
    await tick()
    expect(refreshed).toBe(1)
    expect(trigger.focused).toBeFalsy()
    expect(dom.body.children).toHaveLength(0)
  })

  test('profile loads can retry and late results cannot resurrect closed settings', async () => {
    const { dom, byClass } = await authFixture(),
      { init, nameField } = await import(join(tmp_dir, 'UserConf/_.js')),
      pending = Promise.withResolvers(),
      signals = [],
      mount = init((uid, signal) => {
        signals.push(signal)
        if (signals.length === 1) throw new Error('offline')
        return pending.promise
      }).push(nameField(accept)),
      un = mount(dom.body, 1)
    await tick()
    byClass('Btn')[0].emit('click')
    un()
    expect(signals[1].aborted).toBe(true)
    pending.resolve(['Mira'])
    await tick()
    expect(dom.body.children).toHaveLength(0)
  })

  test('password edits wipe all fields on cancel and never show the saved value', async () => {
    const { dom, byClass, inputs } = await authFixture(),
      { init, passwordField } = await import(join(tmp_dir, 'UserConf/_.js')),
      calls = [],
      mount = init(() => ['Mira', [], [], '', true]).push(
        passwordField((...args) => {
          calls.push(args)
          return 1
        })
      ),
      un = mount(dom.body, 1)
    await tick()
    byClass('EditStart')[0].emit('click')
    expect(byClass('Skeleton')).toHaveLength(1)
    await waitForClass(dom.body, 'EditForm')
    const prev = inputs()
    prev[0].value = 'secret'
    byClass('EditForm')[0].emit('keyup', { key: 'Escape' })
    expect(prev[0].value).toBe('')
    byClass('EditStart')[0].emit('click')
    expect(byClass('Skeleton')).toHaveLength(0)
    const [old, next, repeat] = inputs()
    expect(repeat.value).toBe('')
    await tick()
    old.value = 'secret'
    next.value = 'new'
    repeat.value = 'oops'
    repeat.emit('input')
    expect(repeat.validationMessage).not.toBe('')
    expect(byClass('InputHint')).toHaveLength(0)
    repeat.emit('blur')
    const [hint] = byClass('InputHint')
    expect(hint.parentNode).toBe(byClass('EditForm')[0])
    expect(hint.textContent).not.toBe('')
    next.value = repeat.value
    next.emit('input')
    expect(hint.textContent).toBe('')
    next.value = 'new'
    next.emit('input')
    repeat.value = next.value
    repeat.emit('input')
    byClass('EditForm')[0].emit('submit')
    await tick()
    expect(calls).toEqual([[1, 'secret', 'new']])
    expect([old.value, next.value, repeat.value]).toEqual(['', '', ''])
    expect(byClass('EditValue')[0].textContent).toBe('••••••••')
    un()
  })

  test('push appends in order without replacing drafts or sharing another configuration', async () => {
    const { dom, byClass, inputs } = await authFixture(),
      { init, avatarField, nameField } = await import(
        join(tmp_dir, 'UserConf/_.js')
      ),
      load = () => ['Mira', [], [], '', true],
      mount = init(load).push(nameField(accept)),
      other = init(load),
      mounted = [],
      drop = mount(dom.body, 2),
      drop_other = other(dom.body, 3)
    await tick()
    byClass('EditStart')[0].emit('click')
    inputs()[0].value = 'draft'
    expect(
      mount.push(avatarField(accept), (root, uid) => {
        mounted.push(uid)
        return () => mounted.push(-uid)
      })
    ).toBe(mount)
    await tick()
    expect(mounted).toEqual([2])
    expect(inputs()[0].value).toBe('draft')
    const edit_labels = byClass('EditLabel')
    expect(edit_labels).toHaveLength(2)
    expect(edit_labels.every((el) => el.textContent !== '')).toBe(true)
    expect(byClass('EditValue')[1].textContent).toBe('')
    expect(byClass('EditStart')[1].getAttribute('aria-label')).toBeTruthy()
    drop()
    mount.push(() => mounted.push(99))
    expect(mounted).toEqual([2, -2])
    expect(byClass('EditRow')).toHaveLength(0)
    drop_other()
  })

  test('avatar upload opens the picker immediately and saves only the cropped PNG', async () => {
    const { dom, byClass } = await authFixture(),
      { init, avatarField } = await import(join(tmp_dir, 'UserConf/_.js')),
      uploads = [],
      image_li = [],
      draw_li = [],
      mount = init(() => ['Kai', [], [], '']).push(
        avatarField(
          (...args) => {
            uploads.push(args)
            return '/new.png'
          },
          undefined,
          undefined,
          160
        )
      )
    dom.createElement = (tag) => {
      const el = dom.makeNode(tag)
      if (tag === 'img') {
        const { promise, resolve, reject } = Promise.withResolvers()
        Object.assign(el, { decode: () => promise, resolve, reject })
        image_li.push(el)
      }
      if (tag === 'canvas') {
        el.getContext = () => ({
          clearRect() {},
          drawImage: (...args) => draw_li.push(args)
        })
        el.toBlob = (done) => done(new Blob(['crop'], { type: 'image/png' }))
      }
      return el
    }
    const un = mount(dom.body, 2)
    await waitForClass(dom.body, 'EditStart')
    const input = byClass('CropFile')[0]
    let picks = 0
    input.click = () => ++picks
    byClass('EditStart')[0].emit('click')
    expect(picks).toBe(1)
    byClass('AvatarUpload')[0].emit('click')
    expect(picks).toBe(2)
    expect(byClass('StepNav')[0].children[0].textContent).toBe('')
    expect(byClass('SettingsPage')[0].getAttribute('aria-label')).toBeTruthy()
    expect(byClass('EditLabel')[0].textContent).not.toBe('')
    expect(byClass('PopBody')[0].textContent).not.toBe('')
    input.files = [new File(['bad'], 'x.txt', { type: 'text/plain' })]
    input.emit('change')
    expect(byClass('CropFileError')[0].textContent).not.toBe('')
    input.files = [new File(['photo'], 'photo.jpg', { type: 'image/jpeg' })]
    input.emit('change')
    const stage = await waitForClass(dom.body, 'CropStage'),
      image = image_li.at(-1)
    expect(image.src.startsWith('blob:')).toBe(true)
    expect(byClass('EditSave')[0].disabled).toBe(true)
    expect(byClass('CropPreview')[0].width).toBe(512)
    expect(byClass('CropHint')).toHaveLength(0)
    const upload = byClass('CropReplace')[0]
    expect(upload.getAttribute('aria-label')).toBeTruthy()
    expect(byClass('PopBody')[0].textContent).not.toBe('')
    expect(findByClass(upload, 'Ico')).toHaveLength(1)
    byClass('CropFile')[0].click = () => ++picks
    upload.emit('click')
    expect(picks).toBe(3)
    const replace = () => {
      const picker = byClass('CropFile')[0]
      picker.files = [new File(['new'], 'photo.png', { type: 'image/png' })]
      picker.emit('change')
      return image_li.at(-1)
    }
    expect(stage.getAttribute('aria-busy')).toBe('true')
    expect(findByClass(stage, 'LoadBox')).toHaveLength(1)
    const small = replace()
    image.resolve()
    await tick()
    expect(findByClass(stage, 'Load')).toHaveLength(1)
    expect(byClass('CropFrame')).toHaveLength(0)
    Object.assign(small, { naturalWidth: 800, naturalHeight: 159 })
    small.resolve()
    await tick()
    expect(byClass('CropError')[0].textContent).not.toBe('')
    expect(byClass('EditSave')[0].disabled).toBe(true)
    expect(findByClass(stage, 'Load')).toHaveLength(0)
    const replacement = replace()
    expect(byClass('CropError')[0].textContent).toBe('')
    Object.assign(replacement, { naturalWidth: 800, naturalHeight: 400 })
    replacement.resolve()
    await tick()
    expect(stage.hasAttribute('aria-busy')).toBe(false)
    expect(findByClass(stage, 'Load')).toHaveLength(0)
    expect(byClass('EditSave')[0].disabled).toBe(false)
    const frame = byClass('CropFrame')[0],
      pointer = (type, target, clientX, clientY, pointerId = 1) =>
        (type === RAW_POINT ? dom : stage).emit(type, {
          type,
          target,
          button: 0,
          pointerType: 'touch',
          pointerId,
          clientX,
          clientY
        })
    stage.rect = { left: 20, top: 40, width: 400, height: 200 }
    expect(stage.children[0]).toBe(replacement)
    expect(frame.style).toMatchObject({
      left: '30%',
      top: '10%',
      width: '40%',
      height: '80%'
    })
    expect(draw_li[0].slice(1)).toEqual([-384, -64, 1280, 640])
    pointer('pointerdown', byClass('SE')[0], 300, 220)
    pointer(RAW_POINT, stage, 220, 140)
    pointer('pointerup', stage, 220, 140)
    expect(frame.style).toMatchObject({ width: '20%', height: '40%' })
    expect(draw_li.at(-1).slice(1)).toEqual([-768, -128, 2560, 1280])
    pointer('pointerdown', frame, 180, 100)
    pointer(RAW_POINT, stage, 200, 120)
    expect(frame.style).toMatchObject({ left: '35%', top: '20%' })
    pointer('pointerdown', frame, 240, 120, 2)
    pointer(RAW_POINT, stage, 280, 120, 2)
    expect(frame.style.width.endsWith('%')).toBe(true)
    expect(parseFloat(frame.style.width)).toBeCloseTo(40, 8)
    pointer('pointercancel', stage, 280, 120, 2)
    pointer('pointerup', stage, 200, 120)
    const released = frame.style.left
    pointer(RAW_POINT, stage, 250, 150)
    expect(frame.style.left).toBe(released)
    stage.emit('keydown', { key: 'ArrowRight' })
    expect(frame.style.left.endsWith('%')).toBe(true)
    expect(parseFloat(frame.style.left)).toBeCloseTo(31.25, 8)
    expect(stage.children[0]).toBe(replacement)
    // Scrolling outside the frame cancels the touch without moving the crop.
    const before = draw_li.length
    pointer('pointerdown', stage, 30, 140)
    pointer(RAW_POINT, stage, 30, 60)
    pointer('pointercancel', stage, 30, 60)
    expect(draw_li).toHaveLength(before)
    pointer('pointerdown', stage, 30, 60)
    pointer('pointerup', stage, 30, 60)
    expect(frame.style).toMatchObject({ left: '0%', top: '0%' })
    byClass('EditForm')[0].emit('submit')
    await waitForClass(dom.body, 'AvatarRow')
    expect(uploads).toHaveLength(1)
    expect(uploads[0][0]).toBe(2)
    expect(uploads[0][1].type).toBe('image/png')
    expect(byClass('EditLabel')[0].textContent).toBe('')
    expect(byClass('PopBody')[0].textContent).not.toBe('')
    byClass('EditStart')[0].emit('click')
    await waitForClass(dom.body, 'CropStage')
    expect(image_li.at(-1).src).toBe('/new.png')
    image_li.at(-1).reject(new Error('decode failed'))
    await tick()
    expect(byClass('LoadBox')).toHaveLength(0)
    expect(byClass('CropError')[0].textContent).not.toBe('')
    byClass('EditCancel')[0].emit('click')
    expect(byClass('Avatar')[0].children[0].src).toBe('/new.png')
    expect(uploads).toHaveLength(1)
    un()
  })

  test('account and login steps never stack loading indicators', async () => {
    const { auth, dom, open, byClass } = await authFixture(),
      create = dom.createElement
    let peak = 0
    dom.createElement = (tag) => {
      const el = create(tag),
        append = el.appendChild
      el.appendChild = (child) => {
        const added = append(child)
        if (
          child.classList.contains('LoadBox') ||
          child.classList.contains('Skeleton')
        )
          peak = Math.max(
            peak,
            byClass('LoadBox').length + byClass('Skeleton').length
          )
        return added
      }
      return el
    }
    initAccounts(auth, () => [[1, 'Mira', auth.CURRENT, auth.EMAIL]])
    auth.setEmail(signedIn)
    auth.setSms(signedIn, signedIn, accept)
    auth.setProvider(signedIn, [['Google', 'Google', 11]])
    const opened = open()
    await waitForClass(dom.body, 'AuthPick')
    expect(peak).toBe(1)
    byClass('Main')[0].emit('click')
    await waitForClass(dom.body, 'InputPasswordEye')
    expect(peak).toBe(1)
    tapOption(byClass('TabBtn')[1])
    await waitForClass(dom.body, 'DropTrigger')
    expect(peak).toBe(1)
    byClass('Mask')[0].emit('click')
    expect(await opened).toBe(false)
  })

  test('a warm Auth view replays the live account snapshot without another load', async () => {
    const { auth, dom, open, byClass } = await authFixture()
    let reads = 0
    initAccounts(auth, () => {
      ++reads
      return [[1, 'Mira', auth.CURRENT, auth.EMAIL]]
    })
    const off = auth.onAuth(() => {}),
      first = open()
    await waitForClass(dom.body, 'AuthPick')
    byClass('Mask')[0].emit('click')
    await first
    const next = open()
    expect(byClass('AuthPick')).toHaveLength(1)
    expect(byClass('Load')).toHaveLength(0)
    expect(reads).toBe(1)
    byClass('Mask')[0].emit('click')
    await next
    off()
  })

  test('a slow phone tab cannot replace a restored email draft', async () => {
    const { auth, dom, open, byClass, inputs } = await authFixture(),
      { default: authSms } = await import(join(tmp_dir, 'AuthSms/_.js')),
      phone = authSms(signedIn, signedIn, accept),
      field = Promise.withResolvers(),
      menu = Promise.withResolvers(),
      started = [],
      mounted = []
    for (const [key, gate] of [
      [auth.CH_LOAD, field],
      [auth.CH_SUB, menu]
    ]) {
      phone[key] = () => {
        started.push(key)
        return gate.promise
      }
    }
    auth.setEmail(signedIn)
    auth.use(phone)
    const opened = open()
    await waitForClass(dom.body, 'InputPasswordEye')
    inputs()[0].value = 'draft@example.com'
    tapOption(byClass('TabBtn')[1])
    expect(started).toHaveLength(2)
    expect(byClass('Skeleton')).toHaveLength(1)
    tapOption(byClass('TabBtn')[0])
    expect(byClass('Skeleton')).toHaveLength(0)
    const email = inputs()[0]
    expect(email.value).toBe('draft@example.com')
    menu.resolve(() => mounted.push('menu'))
    field.resolve(() => mounted.push('phone'))
    await tick()
    expect(mounted).toEqual([])
    expect(inputs()[0]).toBe(email)
    byClass('Mask')[0].emit('click')
    expect(await opened).toBe(false)
  })

  test('changing plugins during an account read keeps the pending step intact', async () => {
    const { auth, dom, open, byClass } = await authFixture(),
      gate = Promise.withResolvers()
    initAccounts(auth, () => gate.promise)
    const opened = open()
    await waitForClass(dom.body, 'AuthBody')
    auth.setEmail(signedIn)
    await tick()
    expect(byClass('Input')).toHaveLength(0)
    expect(byClass('Load')).toHaveLength(1)
    gate.resolve([[1, 'Mira', auth.CURRENT, auth.EMAIL]])
    await waitForClass(dom.body, 'AuthPick')
    expect(byClass('Load')).toHaveLength(0)
    byClass('Mask')[0].emit('click')
    expect(await opened).toBe(false)
  })

  test('account rows omit missing or broken avatars without inserting placeholders', async () => {
    const { auth, byClass, open } = await authFixture()
    initAccounts(auth, () => [
      [3, 'Mira', auth.CURRENT, auth.EMAIL, 'mira@example.com', '/mira.svg'],
      [4, 'Kai', auth.SIGNIN, auth.PHONE, '+8613800000000'],
      [1042, '林夏', auth.EXITED, 15, '', '/xia.webp']
    ])
    auth.setProvider(signedIn, [['微信', 'WeChat', 15]])
    const opened = open()
    await waitForClass(document.body, 'AuthPick')
    const [first, second, third] = byClass('AuthPick'),
      [mira, xia] = byClass('Avatar').map((el) => el.children[0])
    expect(mira.src).toBe('/mira.svg')
    expect(mira.alt).toBe('')
    expect(byClass('ManageTools')[1].children).toHaveLength(1)
    expect(byClass('ManageTools')[2].children[0].className).toBe('Avatar')
    expect(second.children[0].className).toBe('AuthInfo')
    expect(xia.src).toBe('/xia.webp')
    mira.emit('error')
    xia.emit('error')
    expect(byClass('Avatar')).toHaveLength(0)
    expect(first.children[0].className).toBe('AuthInfo')
    expect(third.children[0].className).toBe('AuthInfo')
    byClass('Mask')[0].emit('click')
    expect(await opened).toBe(false)
  })

  test('auth starts the account request alongside the view and cancels an obsolete field mount', async () => {
    const { dom, auth, open, byClass } = await authFixture(),
      gate = Promise.withResolvers()
    let reads = 0,
      mounts = 0
    initAccounts(auth, () => {
      ++reads
      return gate.promise
    })
    const opened = open()
    expect(reads).toBe(1)
    expect(byClass('Load')).toHaveLength(1)
    byClass('Mask')[0].emit('click')
    gate.resolve([])
    expect(await opened).toBe(false)
    await tick()
    expect(byClass('AuthBody')).toHaveLength(0)
    const { actionFields } = await import(
        join(tmp_dir, 'Auth/js/field_li.js') + '?cold'
      ),
      body = dom.makeNode('form'),
      cleanup = []
    actionFields(
      body,
      cleanup,
      () => new Promise(() => {}),
      true,
      () => {
        ++mounts
      }
    )
    expect(findByClass(body, 'Skeleton')).toHaveLength(1)
    cleanup.pop()()
    await tick()
    expect(mounts).toBe(0)
    expect(findByClass(body, 'Skeleton')).toHaveLength(0)
  })

  test('account management works independently of login methods', async () => {
    const dom = localizedDom(),
      auth = await authModule(),
      byClass = (cls) => findByClass(dom.body, cls)
    expect(await auth.authOpen()).toBe(false)
    const clear = initAccounts(auth, () => []),
      opened = auth.authOpen()
    expect(byClass('Load')).toHaveLength(1)
    await waitForClass(dom.body, 'AuthBody')
    await tick()
    expect(byClass('AuthMessage')[0].getAttribute('data-status')).toBeTruthy()
    expect(byClass('Input')).toHaveLength(0)
    const off = initAccounts(auth, () => [
      [1, 'Mira', auth.CURRENT, auth.EMAIL]
    ])
    clear()
    await tick()
    expect(byClass('AuthName')[0].textContent).toBe('Mira')
    expect(byClass('AuthPick')[0].disabled).toBeFalsy()
    expect(byClass('AuthActions')).toHaveLength(1)
    expect(byClass('DropTrigger')).toHaveLength(1)
    byClass('Mask')[0].emit('click')
    expect(await opened).toBe(false)
    off()
    expect(await auth.authOpen()).toBe(false)
  })

  test('account changes await the server and the following list query in place', async () => {
    const { auth, byClass, open } = await authFixture(),
      exit = Promise.withResolvers(),
      reload = Promise.withResolvers(),
      remove = Promise.withResolvers(),
      calls = []
    let reads = 0
    auth.init(
      () =>
        ++reads === 1
          ? [[1, 'Mira', auth.CURRENT, auth.EMAIL]]
          : reload.promise,
      accept,
      (...args) => {
        calls.push(args)
        return exit.promise
      },
      accept,
      (...args) => {
        calls.push(args)
        return remove.promise
      }
    )
    const opened = open()
    await waitForClass(document.body, 'AuthUser')
    const row = byClass('AuthUser')[0],
      trigger = byClass('DropTrigger')[0]
    trigger.emit('click')
    tapOption(byClass('AuthExit')[0])
    tapOption(byClass('AuthExit')[0])
    expect(calls).toHaveLength(1)
    expect(trigger.disabled).toBe(true)
    expect(byClass('Load')[0].parentNode).toBe(trigger)
    expect(byClass('AuthMessage')[0].getAttribute('data-status')).toBeFalsy()
    exit.resolve(1)
    await tick()
    expect(byClass('AuthUser')[0]).toBe(row)
    expect(byClass('Load')).toHaveLength(1)
    reload.resolve([[1, 'Mira', auth.EXITED, auth.EMAIL]])
    await tick()
    expect(byClass('Load')).toHaveLength(0)
    const trash = byClass('AuthForget')[0]
    trash.emit('click')
    expect(calls).toEqual([[1], [1]])
    expect(byClass('Load')[0].parentNode).toBe(trash)
    remove.reject(new Error('offline'))
    await tick()
    expect(trash.disabled).toBe(false)
    expect(byClass('AuthName')[0].textContent).toBe('Mira')
    expect(byClass('AuthMessage')[0].getAttribute('data-status')).toBeTruthy()
    byClass('Mask')[0].emit('click')
    expect(await opened).toBe(false)
  })

  for (const mobile of [true, false])
    test(
      'password reset and login by ' + (mobile ? 'phone' : 'email'),
      async () => {
        const { auth, inputs, byClass, open } = await authFixture(),
          account = mobile ? '13800000000' : 'mira@example.com',
          id_sent = mobile ? '+86' + account : account,
          calls = [],
          save = (...args) => {
            calls.push(args)
            return 1
          },
          submit = () => byClass('Auth')[0].emit('submit')
        const login = (...args) => {
          save(...args)
          return signedIn()
        }
        if (mobile) auth.setSms(undefined, login, save, save)
        else auth.setEmail(login, save, save)
        const opened = open()
        await waitForClass(document.body, 'InputPasswordEye')
        inputs()[0].value = account
        const link = byClass('AuthLink')[0]
        link.emit('click')
        expect(byClass('AuthMethod')).toHaveLength(0)
        await waitForClass(document.body, 'InputCode')
        const [id, pwd, code] = inputs()
        expect(id.value).toBe(account)
        id.reportValidity = () => true
        byClass('InputCodeSend')[0].emit('click')
        await tick()
        pwd.value = 'new'
        code.value = '123456'
        submit()
        await tick()
        expect(inputs().map((el) => el.value)).toEqual([account, ''])
        inputs()[1].value = 'new'
        submit()
        expect(await opened).toEqual([1, 'Mira'])
        expect(calls).toEqual([
          [auth.RESET, id_sent, expect.any(AbortSignal)],
          [id_sent, 'new', '123456'],
          [id_sent, 'new']
        ])
      }
    )

  test('reset chooses a channel separately from login and only carries its own identifier', async () => {
    const { auth, inputs, byClass, open } = await authFixture(),
      click = (cls) => byClass(cls)[0].emit('click'),
      saved = []
    auth.setEmail(signedIn, accept, accept)
    auth.setSms(undefined, signedIn, accept, (...args) => saved.push(args))
    const opened = open()
    await waitForClass(document.body, 'InputPasswordEye')
    inputs()[0].value = 'mira@example.com'
    inputs()[1].value = 'secret'
    click('AuthLink')
    expect(inputs()).toHaveLength(0)
    expect(byClass('AuthMethod')).toHaveLength(2)
    expect(byClass('AuthEmail')[0].focused).toBe(true)
    click('AuthPhone')
    await waitForClass(document.body, 'InputCode')
    expect(inputs().map((el) => el.value)).toEqual(['', '', ''])
    expect(inputs()[0].type).toBe('tel')
    inputs()[0].value = '13800000000'
    inputs()[1].value = 'sensitive'
    inputs()[2].value = '123456'
    expect(byClass('StepBack')[0].getAttribute('aria-label')).toBeTruthy()
    click('StepBack')
    expect(byClass('AuthPhone')[0].focused).toBe(true)
    click('AuthEmail')
    expect(inputs().map((el) => el.value)).toEqual(['mira@example.com', '', ''])
    click('StepBack')
    click('StepBack')
    expect(inputs().map((el) => el.value)).toEqual(['mira@example.com', ''])
    click('AuthLink')
    click('AuthPhone')
    expect(inputs().map((el) => el.value)).toEqual(['13800000000', '', ''])
    inputs()[1].value = 'changed'
    inputs()[2].value = '654321'
    byClass('Auth')[0].emit('submit')
    await tick()
    expect(saved).toEqual([['+8613800000000', 'changed', '654321']])
    expect(inputs()[0].type).toBe('tel')
    expect(inputs().map((el) => el.value)).toEqual(['13800000000', ''])
    click('Mask')
    expect(await opened).toBe(false)
  })

  test('signup and reset use only the channels configured for each action', async () => {
    const { auth, inputs, byClass, open } = await authFixture(),
      click = (cls, i = 0) => byClass(cls)[i].emit('click'),
      saved = [],
      stale = auth.setSms(signedIn, signedIn, accept, accept, signedIn)
    auth.setSms(signedIn, signedIn, accept, undefined, (...args) => {
      saved.push(args)
      return [94, args[1]]
    })
    stale()
    auth.setEmail(signedIn, accept, accept, signedIn)
    const opened = open()
    await waitForClass(document.body, 'InputPasswordEye')
    inputs()[0].value = 'mira@example.com'
    click('AuthLink', 1)
    await waitForClass(document.body, 'InputCode')
    expect(byClass('AuthMethod')).toHaveLength(0)
    expect(inputs()[0].type).toBe('email')
    click('StepBack')
    click('AuthLink')
    expect(byClass('AuthMethod')).toHaveLength(2)
    click('AuthPhone')
    await waitForClass(document.body, 'InputPhone')
    expect(inputs()[0].type).toBe('tel')
    expect(inputs()[0].value).toBe('')
    inputs()[0].value = '13800000000'
    inputs()[2].value = 'secret'
    click('StepBack')
    expect(byClass('AuthPhone')[0].focused).toBe(true)
    click('AuthEmail')
    expect(inputs()[0].value).toBe('mira@example.com')
    click('StepBack')
    click('AuthPhone')
    expect(inputs().map((el) => el.value)).toEqual(['13800000000', '', '', ''])
    inputs()[1].value = 'Mira'
    inputs()[2].value = 'new'
    inputs()[3].value = '012345'
    byClass('Auth')[0].emit('submit')
    expect(await opened).toEqual([94, 'Mira'])
    expect(saved).toEqual([['+8613800000000', 'Mira', 'new', '012345']])
  })

  test('SMS restores the last edited phone and region without saving codes or passwords', async () => {
    const { auth, inputs, byClass, open } = await authFixture(),
      store = new Map(),
      prev = globalThis.localStorage
    globalThis.localStorage = {
      getItem: store.get.bind(store),
      setItem: store.set.bind(store)
    }
    try {
      auth.setSms(signedIn, signedIn, accept)
      const first = open()
      await waitForClass(document.body, 'InputPhone')
      const [input, pwd] = inputs(),
        dial = byClass('SelectSearch')[0].children[0].children[0]
      pwd.value = 'password-secret'
      input.value = '0012 3456'
      input.emit('input')
      dial.emit('focus')
      dial.value = '香港'
      dial.emit('input')
      dial.emit('keydown', { key: 'Enter' })
      tapOption(byClass('DropItem')[1])
      await waitForClass(document.body, 'InputCode')
      inputs()[1].value = '987654'
      byClass('Mask')[0].emit('click')
      expect(await first).toBe(false)
      expect([...store.values()]).toEqual(['HK+852:00123456'])
      const again = open()
      await waitForClass(document.body, 'InputPhone')
      expect(inputs().map((el) => el.value)).toEqual(['00123456', ''])
      expect(byClass('SelectSearch')[0].children[0].children[0].value).toBe(
        '+852'
      )
      byClass('Mask')[0].emit('click')
      expect(await again).toBe(false)
    } finally {
      if (prev) globalThis.localStorage = prev
      else delete globalThis.localStorage
    }
  })

  test('SMS uses the complete number for sending, cooldowns and login', async () => {
    const { auth, byClass, inputs, open } = await authFixture(),
      sent = [],
      login_li = []
    auth.setSms(
      (...args) => {
        login_li.push(args)
        return signedIn()
      },
      undefined,
      (kind, account, signal) => {
        sent.push([kind, account, signal])
        return 60
      }
    )
    const opened = open()
    await waitForClass(document.body, 'InputCode')
    const [phone, code] = inputs(),
      dial = byClass('SelectSearch')[0].children[0].children[0],
      send = byClass('InputCodeSend')[0],
      change = (text) => {
        dial.emit('focus')
        dial.value = text
        dial.emit('input')
        dial.emit('blur')
      }
    phone.reportValidity = () => !phone.validationMessage
    phone.value = '0612 3456'
    phone.emit('input')
    change('852')
    send.emit('click')
    await tick()
    expect(sent).toEqual([[auth.SMS, '+85206123456', expect.any(AbortSignal)]])
    expect(send.disabled).toBe(true)
    code.value = '012345'
    dial.emit('focus')
    dial.value = '8'
    dial.emit('input')
    setLang('en')
    await tick()
    expect(send.disabled).toBe(true)
    dial.emit('keydown', { key: 'Escape' })
    dial.emit('keyup', { key: 'Escape' })
    expect(dial.value).toBe('+852')
    expect(dial.getAttribute('aria-label')).toContain('Hong Kong')
    expect(code.value).toBe('012345')
    expect(send.disabled).toBe(true)
    change('+853')
    expect(code.value).toBe('')
    expect(send.disabled).toBe(false)
    change('999')
    send.emit('click')
    expect(sent).toHaveLength(1)
    change('HK')
    expect(send.disabled).toBe(true)
    code.value = '012345'
    byClass('Auth')[0].emit('submit')
    expect(await opened).toEqual([1, 'Mira'])
    expect(login_li).toEqual([['+85206123456', '012345']])
  })

  test('phone drafts keep shared prefixes across login, signup and back', async () => {
    const { auth, byClass, inputs, open } = await authFixture(),
      dial = () => byClass('SelectSearch')[0].children[0].children[0]
    auth.setSms(signedIn, signedIn, accept, undefined, signedIn)
    initAccounts(auth, () => [
      [4, 'Noah', auth.EXITED, auth.PHONE, '+14165550123']
    ])
    const opened = open()
    await waitForClass(document.body, 'AuthPick')
    byClass('AuthPick')[0].emit('click')
    await waitForClass(document.body, 'InputPhone')
    expect(inputs()[0].value).toBe('4165550123')
    dial().emit('focus')
    dial().value = '加拿大'
    dial().emit('input')
    dial().emit('keydown', { key: 'Enter' })
    const selected_dial = dial().getAttribute('aria-label')
    tapOption(byClass('DropItem')[1])
    await waitForClass(document.body, 'InputCode')
    expect(dial().getAttribute('aria-label')).toBe(selected_dial)
    byClass('AuthLink')[0].emit('click')
    await tick()
    expect(dial().value).toBe('+1')
    expect(inputs()[0].value).toBe('4165550123')
    byClass('StepBack')[0].emit('click')
    await tick()
    expect(dial().getAttribute('aria-label')).toBe(selected_dial)
    byClass('Mask')[0].emit('click')
    expect(await opened).toBe(false)
  })

  test('phone login keeps the tab title and checks the active method in the menu', async () => {
    const { auth, inputs, byClass, open } = await authFixture(),
      click = (cls, i = 0) => byClass(cls)[i].emit('click'),
      checked = () =>
        byClass('DropItem').map((btn) => btn.getAttribute('aria-checked')),
      sent = []
    auth.setSms(
      (...args) => {
        sent.push(args)
        return [4, 'Noah']
      },
      signedIn,
      accept
    )
    const opened = open()
    await waitForClass(document.body, 'InputPhone')
    expect(byClass('AuthLink')).toHaveLength(0)
    expect(checked()).toEqual(['true', 'false'])
    inputs()[0].value = '13800000000'
    inputs()[1].value = 'secret'
    click('DropTrigger')
    tapOption(byClass('DropItem')[1])
    await waitForClass(document.body, 'InputCode')
    expect(checked()).toEqual(['false', 'true'])
    expect(inputs().map((el) => el.value)).toEqual(['13800000000', ''])
    expect(inputs()[1].name).toBe('code')
    const [panel] = byClass('DropPanel')
    panel.scrollHeight = 500
    panel.clientHeight = 80
    panel.rect = { top: 0, bottom: 80 }
    byClass('DropItem')[1].rect = { top: 180, bottom: 220 }
    click('DropTrigger')
    expect(panel.scrollTop).toBe(140)
    expect(byClass('DropItem')[1].focused).toBe(true)
    tapOption(byClass('DropItem')[1])
    inputs()[1].value = '012345'
    byClass('Auth')[0].emit('submit')
    expect(await opened).toEqual([4, 'Noah'])
    expect(sent).toEqual([['+8613800000000', '012345']])
  })

  test('an optional agreement loads in a second dialog with language substitution and retry', async () => {
    const { auth, byClass, inputs, open } = await authFixture(),
      { default: markdown } = await import(join(tmp_dir, 'BoxMd.api/_.js')),
      requests = [],
      off = netMod.setFetch(async (url, { signal }) => {
        requests.push([url, signal])
        if (requests.length === 1) return new Response('', { status: 503 })
        return new Response('# Terms\n\n---\n\nContent\n\n---\n\nEnd')
      })
    auth.init(
      () => [],
      accept,
      accept,
      accept,
      accept,
      undefined,
      markdown('/legal/$LANG/terms.md')
    )
    auth.setEmail(signedIn, accept, undefined, signedIn)
    const opened = open()
    try {
      await waitForClass(document.body, 'AuthLink')
      expect(byClass('AuthAgreement')).toHaveLength(0)
      byClass('AuthLink')[0].emit('click')
      await waitForClass(document.body, 'AuthAgreement')
      const name = await waitFor(() => inputs()[1], 'signup name input'),
        link = byClass('AuthAgreement')[0].children[1]
      name.value = 'Mira'
      link.emit('click')
      await waitForClass(document.body, 'LoadErr')
      expect(byClass('Box')).toHaveLength(2)
      expect(requests[0][0]).toBe('/legal/zh/terms.md')
      findByClass(byClass('LoadBox')[0], 'Btn')[0].emit('click')
      await waitForClass(document.body, 'BoxTitle')
      expect(byClass('BoxTitle')[0].textContent).toBe('Terms')
      const doc = findByClass(byClass('BoxMd')[0], 'Md')[0]
      expect(doc.children.map((el) => el.tagName)).toEqual([
        'HR',
        'P',
        'HR',
        'P'
      ])
      expect(doc.children[1].children[0].textContent).toBe('Content')
      expect(findByClass(byClass('BoxMd')[0], 'Scroll')).toHaveLength(1)
      await setLang('en')
      await tick()
      expect(requests.at(-1)[0]).toBe('/legal/en/terms.md')
      expect(requests[1][1].aborted).toBe(true)
      byClass('Mask')[1].emit('click')
      await tick()
      expect(byClass('Box')).toHaveLength(1)
      expect(inputs()[1]).toBe(name)
      expect(name.value).toBe('Mira')
      expect(link.focused).toBe(true)
    } finally {
      off()
      byClass('Mask')[0].emit('click')
      await opened
    }
  })

  test('account list keeps the current account first and login uses only a back arrow', async () => {
    const { auth, dom, byClass, open } = await authFixture(),
      users = [
        [1, 'Alex', auth.EXITED, auth.EMAIL, 'demo@example.com'],
        [2, 'Kai', auth.SIGNIN, auth.EMAIL, 'kai@example.com'],
        [3, 'Mira', auth.CURRENT, auth.EMAIL, 'mira@example.com']
      ],
      labels = (cls) => byClass(cls).map((node) => node.textContent),
      click = async (cls, i = 0) => {
        byClass(cls)[i].emit('click')
        await tick()
      },
      picked = []
    auth.init(
      () => users,
      (uid) => {
        picked.push(uid)
        return [uid, users.find((row) => row[0] === uid)[1]]
      },
      (uid) => {
        users.find((row) => row[0] === uid)[2] = auth.EXITED
        return auth.ACCEPTED
      },
      () => {
        for (const row of users) row[2] = auth.EXITED
        return auth.ACCEPTED
      },
      (uid) => {
        users.splice(
          users.findIndex((row) => row[0] === uid),
          1
        )
        return auth.ACCEPTED
      }
    )
    auth.setEmail(signedIn)
    auth.setSms(signedIn, undefined, () => 10)
    const opened = open()
    await waitForClass(document.body, 'AuthPick')
    expect(byClass('Auth')[0].focused).toBe(true)
    expect(byClass('StepNav')).toHaveLength(0)
    expect(byClass('AuthActions')[0].children).toHaveLength(2)
    expect(labels('AuthName')).toEqual(['Mira', 'Kai', 'Alex'])
    expect(labels('AuthAccount')).toEqual([
      'mira@example.com',
      'kai@example.com',
      'demo@example.com'
    ])
    expect(users[0][1]).toBe('Alex')
    expect(byClass('TabBtn')).toHaveLength(0)
    expect(byClass('AuthEnter')).toHaveLength(2)
    expect(byClass('Scroll')).toHaveLength(1)
    expect(byClass('DropTrigger')).toHaveLength(2)
    const trigger = byClass('DropTrigger')[1]
    expect(trigger.hasAttribute('title')).toBe(false)
    expect(findByClass(byClass('DropMenu')[1], 'Pop')).toHaveLength(0)
    await click('DropTrigger')
    expect(byClass('DropPanel')[0].popoverOpen).toBe(true)
    expect(byClass('DropLabel')).toHaveLength(2)
    const again = byClass('AuthPick')[2]
    expect(again.hasAttribute('title')).toBe(false)
    await setLang('en')
    await tick()
    byClass('DropMenu')[0].emit('keyup', { key: 'Escape' })
    expect(byClass('DropPanel')[0].popoverOpen).toBe(false)
    expect(byClass('DropTrigger')[0].focused).toBe(true)
    await setLang('zh')
    await tick()
    await click('AuthPick', 2)
    await waitForClass(document.body, 'InputPasswordEye')
    expect(byClass('TabBtn')).toHaveLength(2)
    const mail = byClass('Input')[0].children[0]
    expect(mail.value).toBe('demo@example.com')
    await setLang('en')
    await tick()
    expect(byClass('Input')[0].children[0]).toBe(mail)
    byClass('TabNav')[0].emit('keydown', {
      target: byClass('TabBtn')[0],
      key: 'ArrowLeft'
    })
    expect(byClass('TabBtn')[1].focused).toBe(true)
    await click('StepBack')
    expect(byClass('TabBtn')).toHaveLength(0)
    await click('AuthPick')
    expect(await opened).toEqual([3, 'Mira'])
    expect(picked).toEqual([3])
    const second = open()
    await waitForClass(document.body, 'AuthPick')
    Box(() => {}, dom.body)
    dom.body.emit('keyup', { key: 'Escape' })
    expect(byClass('Box')).toHaveLength(1)
    await click('DropTrigger', 1)
    expect(picked).toEqual([3])
    tapOption(byClass('AuthExit')[1])
    await tick()
    expect(byClass('TabBtn')).toHaveLength(0)
    await click('AuthForget')
    expect(labels('AuthName')).toEqual(['Mira', 'Kai'])
    await click('Main')
    expect(byClass('TabBtn')).toHaveLength(2)
    await click('StepBack')
    expect(byClass('AuthExit')).toHaveLength(1)
    await click('AuthExitAll')
    expect(byClass('AuthActions')[0].children).toHaveLength(1)
    expect(byClass('AuthForget')).toHaveLength(2)
    expect(byClass('AuthExit')).toHaveLength(0)
    await click('Mask')
    expect(await second).toBe(false)
  })

  test('empty authorization keeps the form, input, feedback and account session intact', async () => {
    const { auth, byClass, inputs, open } = await authFixture(),
      pending = Promise.withResolvers()
    let reads = 0,
      calls = 0
    initAccounts(auth, () => {
      ++reads
      return []
    })
    auth.setEmail(() => auth.REJECTED, accept, undefined, signedIn)
    auth.setProvider(() => {
      ++calls
      if (calls === 1) return pending.promise
      if (calls === 2) throw new Error('offline')
      return [1042, '林夏']
    }, [['微信', 'WeChat', 15]])
    const opened = open()
    await waitForClass(document.body, 'InputPasswordEye')
    const form = byClass('Auth')[0],
      [email, secret] = inputs(),
      trigger = byClass('WeChat')[0],
      message = byClass('AuthMessage')[0]
    email.value = 'draft@example.com'
    secret.value = 'draft'
    form.emit('submit')
    await tick()
    const status = message.getAttribute('data-status')
    expect(status).toBeTruthy()
    trigger.emit('click')
    expect(form.inert).toBe(true)
    expect(message.getAttribute('data-status')).toBe(status)
    pending.resolve()
    await tick()
    expect(form.inert).toBe(false)
    expect(byClass('Auth')[0]).toBe(form)
    expect(inputs()[0]).toBe(email)
    expect(inputs().map((el) => el.value)).toEqual([
      'draft@example.com',
      'draft'
    ])
    expect(message.getAttribute('data-status')).toBe(status)
    expect(reads).toBe(1)
    trigger.emit('click')
    await tick()
    expect(message.getAttribute('data-status')).not.toBe(status)
    trigger.emit('click')
    expect(await opened).toEqual([1042, '林夏'])
  })

  test('dismissed provider authorization keeps the same account list and allows retry', async () => {
    const { auth, byClass, open } = await authFixture()
    const wechat = ['微信', 'WeChat', 15]
    let calls = 0
    initAccounts(auth, () => [[1042, '林夏', auth.EXITED, 15]])
    auth.setProvider(() => {
      if (++calls === 1) return
      return [1042, '林夏']
    }, [wechat])
    const opened = open()
    await waitForClass(document.body, 'AuthPick')
    const btn = byClass('AuthPick')[0],
      source = byClass('AuthAccount')[0]
    expect(source.textContent).toBe(wechat[0])
    wechat[0] = 'WeChat'
    await setLang('en')
    await tick()
    expect(source.textContent).toBe(wechat[0])
    wechat[0] = '微信'
    await setLang('zh')
    await tick()
    btn.emit('click')
    await tick()
    expect(byClass('AuthPick')[0]).toBe(btn)
    expect(btn.disabled).toBe(false)
    expect(byClass('AuthMessage')[0].textContent).toBe('')
    expect(byClass('Load')).toHaveLength(0)
    btn.emit('click')
    expect(await opened).toEqual([1042, '林夏'])
  })

  test('an exited provider account reopens its own authorization flow', async () => {
    const { auth, byClass, open } = await authFixture()
    const picked = []
    initAccounts(auth, () => [
      [217, 'Mira', auth.EXITED, 57],
      [341, 'Mira', auth.EXITED, 57]
    ])
    auth.setProvider(
      (...args) => {
        picked.push(args)
        return [args[1], 'Mira']
      },
      [['Company SSO', 'CompanyLogin', 57]]
    )
    const opened = open()
    await waitForClass(document.body, 'AuthPick')
    expect(byClass('AuthAccount').map((el) => el.textContent)).toEqual([
      'Company SSO',
      'Company SSO'
    ])
    byClass('AuthPick')[1].emit('click')
    expect(await opened).toEqual([341, 'Mira'])
    expect(picked).toEqual([[57, 341]])
  })

  test('provider-only login can go back and a failed refresh discards stale sessions', async () => {
    const { auth, byClass, open } = await authFixture()
    auth.setProvider(signedIn, [['GitHub', 'GitHub', 13]])
    initAccounts(auth, () => [
      [1, 'Mira', auth.CURRENT, auth.EMAIL],
      [2, 'Kai', auth.SIGNIN, auth.EMAIL]
    ])
    const opened = open()
    await waitForClass(document.body, 'AuthPick')
    expect(byClass('AuthPick')[0].disabled).toBeFalsy()
    byClass('Main')[0].emit('click')
    await waitForClass(document.body, 'GitHub')
    expect(byClass('GitHub')).toHaveLength(1)
    byClass('StepBack')[0].emit('click')
    expect(byClass('AuthUser')).toHaveLength(2)
    initAccounts(auth, () => Promise.reject(new Error('offline')))
    byClass('DropTrigger')[0].emit('click')
    tapOption(byClass('AuthExit')[0])
    await tick()
    expect(byClass('AuthMessage')[0].getAttribute('data-status')).toBeTruthy()
    const [add, retry] = byClass('AuthActions')[0].children
    expect(retry.focused).toBe(true)
    add.emit('click')
    expect(byClass('StepBack')).toHaveLength(0)
    expect(byClass('GitHub')).toHaveLength(1)
    byClass('Mask')[0].emit('click')
    expect(await opened).toBe(false)
  })

  test('email-only without AuthAccount skips tabs, chooser, and account list', async () => {
    const { auth, byClass, inputs, open } = await authFixture()
    auth.offAccount()
    initAccounts(auth, () => [[1, 'Mira', auth.CURRENT, auth.EMAIL]])
    auth.setEmail(signedIn, accept, accept, signedIn)
    const opened = open()
    await waitForClass(document.body, 'InputPasswordEye')
    expect(byClass('TabBtn')).toHaveLength(0)
    expect(byClass('StepBack')).toHaveLength(0)
    expect(byClass('AuthUser')).toHaveLength(0)
    expect(byClass('AuthLink')).toHaveLength(2)
    inputs()[0].value = 'new@example.com'
    byClass('AuthLink')[0].emit('click')
    await waitForClass(document.body, 'InputCode')
    expect(byClass('AuthMethod')).toHaveLength(0)
    expect(inputs()[0].type).toBe('email')
    byClass('StepBack')[0].emit('click')
    await waitForClass(document.body, 'InputPasswordEye')
    byClass('AuthLink')[1].emit('click')
    await waitForClass(document.body, 'InputCode')
    expect(byClass('AuthMethod')).toHaveLength(0)
    byClass('Mask')[0].emit('click')
    expect(await opened).toBe(false)
  })

  test('Auth demo checkboxes toggle plugins live', async () => {
    const dom = localizedDom(),
      demo_dir = join(tmp_dir, 'Auth/demo')
    for (const file of ['mock.js', 'account_li.js'])
      cpSync(join(ROOT_DIR, 'ui/Auth/demo', file), join(demo_dir, file))
    const demo = await demoLoad('Auth'),
      unmount = demo(dom.body)
    await tick()
    const switches = findByClass(dom.body, 'Switch').map((el) => el.children[1])
    expect(switches).toHaveLength(5)
    expect(switches.every((el) => el.checked)).toBe(true)
    const open_btn = findByClass(dom.body, 'Main')[0]
    open_btn.emit('click')
    await waitForClass(dom.body, 'AuthPick')
    // Turn off account, phone_pwd, sms, oauth -> email-only login form
    for (const idx of [0, 2, 3, 4]) {
      switches[idx].checked = false
      switches[idx].emit('change')
    }
    await waitForClass(dom.body, 'InputPasswordEye')
    expect(findByClass(dom.body, 'TabBtn')).toHaveLength(0)
    expect(findByClass(dom.body, 'AuthProvider')).toHaveLength(0)
    expect(findByClass(dom.body, 'AuthUser')).toHaveLength(0)
    findByClass(dom.body, 'Mask')[0].emit('click')
    unmount()
    expect(dom.body.children).toHaveLength(0)
  })

  test('account notifications preserve forms and update the list after a failed concurrent switch', async () => {
    const { auth, byClass, inputs, open } = await authFixture(),
      pending = Promise.withResolvers(),
      name = () => byClass('AuthName').map((node) => node.textContent)
    let rows = []
    initAccounts(
      auth,
      () => rows,
      () => pending.promise
    )
    auth.setEmail(signedIn)
    const opened = open()
    await waitForClass(document.body, 'InputPasswordEye')
    const [email] = inputs()
    email.value = 'draft@example.com'
    expect(byClass('StepBack')).toHaveLength(0)
    rows = [
      [1, 'Mira', auth.CURRENT, auth.EMAIL],
      [2, 'Kai', auth.SIGNIN, auth.EMAIL]
    ]
    await auth.authRefresh()
    expect(inputs()[0]).toBe(email)
    expect(email.value).toBe('draft@example.com')
    byClass('StepBack')[0].emit('click')
    await waitForClass(document.body, 'AuthName')
    expect(name()).toEqual(['Mira', 'Kai'])
    byClass('AuthPick')[1].emit('click')
    rows = [[2, 'Kai', auth.CURRENT, auth.EMAIL]]
    await auth.authRefresh()
    pending.resolve(auth.REJECTED)
    await tick()
    expect(name()).toEqual(['Kai'])
    byClass('Mask')[0].emit('click')
    expect(await opened).toBe(false)
  })

  test('only a successful switch notifies other registries and unmount removes the dialog listener', async () => {
    const { auth, byClass, open } = await authFixture(),
      peer = await authModule(),
      channel = crypto.randomUUID(),
      unLocal = auth.setBroadcast(channel),
      unPeer = peer.setBroadcast(channel),
      switched = Promise.withResolvers(),
      seen = []
    let uid = 1,
      reads = 0
    const rows = () => [[uid, 'Demo', auth.CURRENT, auth.EMAIL]]
    initAccounts(peer, rows)
    let ready = false
    initAccounts(
      auth,
      () => {
        ++reads
        return rows()
      },
      () => {
        if (!ready) return auth.REJECTED
        uid = 2
        return [uid, 'Demo']
      }
    )
    const un = peer.onAuth((id) => {
      seen.push(id)
      if (id === 2) switched.resolve()
    })
    try {
      const opened = open()
      await waitForClass(document.body, 'AuthPick')
      byClass('AuthPick')[0].emit('click')
      await tick()
      expect(seen).toEqual([1])
      ready = true
      byClass('AuthPick')[0].emit('click')
      expect(await opened).toEqual([2, 'Demo'])
      await switched.promise
      expect(seen).toEqual([1, 2])
      await peer.authRefresh()
      await tick()
      expect(reads).toBe(1)
    } finally {
      un()
      unLocal()
      unPeer()
    }
  })

  test('NOT_REGISTERED keeps the dialog open until registration succeeds', async () => {
    const { auth, byClass, inputs, open } = await authFixture(),
      submit = () => byClass('Auth')[0].emit('submit'),
      sent = []
    expect(auth.NOT_REGISTERED).toBe(-1)
    auth.setEmail(async () => -2)
    const opened = open()
    await waitForClass(document.body, 'InputPasswordEye')
    const [mail, secret] = inputs()
    mail.value = ' new@example.com '
    secret.value = 'demo'
    submit()
    await tick()
    const invalid_status = byClass('AuthMessage')[0].getAttribute('data-status')
    expect(invalid_status).toBeTruthy()
    auth.setEmail(async () => auth.NOT_REGISTERED)
    submit()
    await tick()
    const not_reg_status = byClass('AuthMessage')[0].getAttribute('data-status')
    expect(not_reg_status).toBeTruthy()
    expect(not_reg_status).not.toBe(invalid_status)
    expect(inputs()).toHaveLength(2)
    auth.setEmail(
      () => auth.NOT_REGISTERED,
      () => 10,
      undefined,
      (...args) => {
        sent.push(args)
        return [86, args[1]]
      }
    )
    submit()
    await waitForClass(document.body, 'InputCode')
    const [email, name, pwd, code] = inputs()
    expect(byClass('AuthAgreement')).toHaveLength(0)
    expect(email.value).toBe('new@example.com')
    expect(secret.value).toBe('')
    expect(pwd.value).toBe('')
    expect(name.focused).toBe(true)
    expect(sent).toHaveLength(0)
    name.value = 'New'
    pwd.value = 'new password'
    code.value = '123456'
    submit()
    expect(await opened).toEqual([86, 'New'])
    expect(sent).toEqual([['new@example.com', 'New', 'new password', '123456']])
  })

  test('the send button shows progress and a per-account countdown without moving feedback above the form', async () => {
    const { auth, byClass, inputs, open } = await authFixture(),
      gate = Promise.withResolvers()
    auth.setSms(signedIn, undefined, () => gate.promise)
    const opened = open()
    await waitForClass(document.body, 'InputCode')
    const [phone, code] = inputs(),
      send = byClass('InputCodeSend')[0],
      label = $one(send, 'InputCodeLabel'),
      ring = $one(send, 'Countdown'),
      message = byClass('AuthMessage')[0]
    phone.reportValidity = () => true
    phone.value = '13800000000'
    code.value = '123456'
    send.emit('click')
    expect($has(label, 'Load')).toBe(true)
    expect($get(send, 'aria-busy')).toBe('true')
    expect(send.disabled).toBe(true)
    expect(message.getAttribute('data-status')).toBeFalsy()
    gate.resolve(60)
    await tick()
    expect($has(label, 'Load')).toBe(false)
    expect($get(send, 'aria-busy')).toBe('')
    expect(ring.hidden).toBe(false)
    expect(ring.textContent).toBe('60')
    expect($get(send.parentNode, 'tabindex')).toBe('0')
    expect(message.getAttribute('data-status')).toBeFalsy()
    expect(code.value).toBe('')
    expect(code.focused).toBe(true)
    await setLang('en')
    await tick()
    expect(ring.hidden).toBe(false)
    phone.value = '13800000001'
    phone.emit('input')
    expect(ring.hidden).toBe(true)
    expect(send.parentNode.hasAttribute('tabindex')).toBe(false)
    expect(send.disabled).toBe(false)
    auth.setSms(signedIn, undefined, () => auth.REJECTED)
    send.emit('click')
    await tick()
    expect(send.disabled).toBe(false)
    expect(message.getAttribute('data-status')).toBeTruthy()
    phone.value = '13800000000'
    phone.emit('input')
    expect(send.disabled).toBe(true)
    byClass('Mask')[0].emit('click')
    expect(await opened).toBe(false)
  })

  test('returning from signup restores the SMS number without retaining its code', async () => {
    const { auth, byClass, inputs, open } = await authFixture()
    auth.setSms(
      () => auth.NOT_REGISTERED,
      undefined,
      () => 10,
      undefined,
      accept
    )
    const opened = open()
    await waitForClass(document.body, 'InputCode')
    const [phone, code] = inputs()
    phone.value = '13800000000'
    code.value = '123456'
    byClass('Auth')[0].emit('submit')
    await tick()
    expect(code.value).toBe('')
    expect(inputs()[0].value).toBe('13800000000')
    byClass('StepBack')[0].emit('click')
    expect(inputs().map((el) => el.value)).toEqual(['13800000000', ''])
    byClass('Mask')[0].emit('click')
    expect(await opened).toBe(false)
  })

  test('a provider can request signup without filling an email or closing the dialog', async () => {
    const { auth, byClass, inputs, open } = await authFixture()
    auth.setProvider(() => auth.NOT_REGISTERED, [['GitHub', 'GitHub', 13]])
    auth.setEmail(undefined, () => 10, undefined, accept)
    const opened = open()
    await waitForClass(document.body, 'GitHub')
    byClass('GitHub')[0].emit('click')
    await waitForClass(document.body, 'InputCode')
    expect(byClass('Input')).toHaveLength(4)
    const [email] = inputs()
    expect(email.value).toBe('')
    expect(email.focused).toBe(true)
    byClass('StepBack')[0].emit('click')
    expect(byClass('GitHub')).toHaveLength(1)
    byClass('Mask')[0].emit('click')
    expect(await opened).toBe(false)
  })

  test('login groups additional providers in a keyboard-accessible menu', async () => {
    const { auth, byClass, open, dom } = await authFixture(),
      picked = []
    let resize,
      disconnected = 0
    let direction = 'ltr'
    globalThis.getComputedStyle = (el) =>
      el.classList.contains('DropGrid')
        ? {
            columnGap: '4px',
            paddingLeft: '7px',
            borderLeftWidth: '1px',
            maxHeight: '320px',
            direction
          }
        : { columnGap: '10px' }
    dom.defaultView.ResizeObserver = function (notify) {
      this.observe = () => {
        resize = (width) => {
          for (const btn of byClass('BtnC')) btn.offsetWidth = 44
          notify([{ contentRect: { width } }])
        }
      }
      this.disconnect = () => ++disconnected
    }
    const provider_li = [
        'Google',
        'Apple',
        'GitHub',
        'Microsoft',
        'WeChat',
        'Telegram',
        'Discord',
        'GitLab',
        'Facebook'
      ].map((name, i) => [name, name, 11 + i]),
      login = (id, uid) => {
        picked.push([id, uid])
        return id === 15 ? [1042, '林夏'] : [1072, 'Theo']
      }
    const stale = auth.setProvider(login, provider_li.slice(0, 4))
    const few = open()
    await waitForClass(document.body, 'Microsoft')
    resize(206)
    expect(byClass('DropTrigger')).toHaveLength(0)
    expect(byClass('Microsoft')).toHaveLength(1)
    byClass('Mask')[0].emit('click')
    expect(await few).toBe(false)
    auth.setProvider(login, provider_li.slice(0, 5))
    stale()
    const opened = open()
    await waitForClass(document.body, 'Google')
    resize(260)
    expect(byClass('DropTrigger')).toHaveLength(0)
    resize(259)
    expect(byClass('DropLabel')).toHaveLength(2)
    resize(40)
    expect(byClass('DropLabel')).toHaveLength(5)
    resize(320)
    expect(byClass('DropTrigger')).toHaveLength(0)
    expect(byClass('WeChat')).toHaveLength(1)
    resize(234)
    const [trigger] = byClass('DropTrigger'),
      [menu] = byClass('DropMenu'),
      [panel] = byClass('DropPanel')
    expect(trigger.getAttribute('aria-label')).toBeTruthy()
    expect(byClass('DropLabel').map((el) => el.textContent)).toEqual([
      'Microsoft',
      'WeChat'
    ])
    trigger.emit('click')
    expect(panel.popoverOpen).toBe(true)
    dom.emit('click', { target: dom.body })
    expect(panel.popoverOpen).toBe(false)
    trigger.emit('click')
    dom.emit('scroll', { target: dom.body })
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    panel.scrollHeight = 240
    menu.emit('keydown', { key: 'ArrowUp', target: trigger })
    expect(panel.scrollTop).toBe(240)
    expect(byClass('WeChat')[0].focused).toBe(true)
    tapOption(byClass('WeChat')[0])
    expect(await opened).toEqual([1042, '林夏'])
    expect(picked).toEqual([[15, 0]])
    expect(panel.popoverOpen).toBe(false)

    auth.setProvider(login, provider_li)
    const expanded = open()
    await waitForClass(document.body, 'Google')
    resize(306)
    expect(byClass('DropLabel').map((el) => el.textContent)).toEqual([
      'WeChat',
      'Telegram',
      'Discord',
      'GitLab',
      'Facebook'
    ])
    const cells = byClass('DropItem'),
      [grid] = byClass('DropMenu'),
      [icons] = byClass('DropGrid'),
      [more] = byClass('DropTrigger')
    cells.forEach((btn, i) => {
      btn.offsetTop = Math.floor(i / 3) * 70
      btn.rect = { width: i === 4 ? 64.25 : 64, height: 65.25 }
    })
    icons.rect = { width: 219, height: 152 }
    byClass('AuthProvider')[0].rect = { left: 100, width: 306 }
    more.rect = { top: 420, bottom: 464, right: 406 }
    more.emit('click')
    expect(icons.style['--drop-cell']).toBe('65px')
    expect(icons.style.width).toBe('219px')
    expect(icons.style.left).toBe('187px')
    expect(icons.style.top).toBe('262px')
    grid.emit('keydown', { key: 'ArrowDown', target: cells[0] })
    expect(cells[3].focused).toBe(true)
    grid.emit('keydown', { key: 'ArrowRight', target: cells[3] })
    expect(cells[4].focused).toBe(true)
    grid.emit('keydown', { key: 'ArrowUp', target: cells[4] })
    expect(cells[1].focused).toBe(true)
    direction = 'rtl'
    grid.emit('keydown', { key: 'ArrowLeft', target: cells[1] })
    expect(cells[2].focused).toBe(true)
    more.emit('click')
    more.rect = { top: 80, bottom: 124, left: 100, right: 144 }
    cells[4].rect.width = 78
    more.emit('click')
    expect(icons.style.width).toBe('176px')
    expect(icons.style.left).toBe('100px')
    expect(icons.style.top).toBe('130px')
    more.emit('click')
    dom.defaultView.innerHeight = 320
    more.rect = { top: 138, bottom: 182, left: 0, right: 44 }
    more.emit('click')
    expect(icons.style.maxHeight).toBe('124px')
    expect(icons.style.left).toBe('8px')
    expect(icons.style.width).toBe('258px')
    tapOption(byClass('GitLab')[0])
    expect(await expanded).toEqual([1072, 'Theo'])
    expect(picked).toEqual([
      [15, 0],
      [18, 0]
    ])
    expect(disconnected).toBe(3)
  })

  test('email login preserves the form after failure and blocks duplicate submits', async () => {
    const { auth, byClass, open, inputs } = await authFixture(),
      gate = Promise.withResolvers(),
      sent_li = [],
      check = async (mail, password) => {
        sent_li.push([mail, password])
        return sent_li.length === 1 ? 0 : gate.promise
      }
    const off = auth.setEmail(check),
      prompt = open()
    try {
      await waitForClass(document.body, 'InputPasswordEye')
      expect(byClass('AuthBox')).toHaveLength(1)
      const form = byClass('Auth')[0],
        [mail, secret] = inputs()
      mail.value = ' demo@example.com '
      secret.value = ' 123 '
      byClass('InputPasswordEye')[0].emit('click')
      expect(secret.type).toBe('text')
      form.emit('submit')
      await tick()
      expect(byClass('AuthMessage')[0].getAttribute('data-status')).toBeTruthy()
      expect(sent_li[0]).toEqual(['demo@example.com', ' 123 '])
      secret.value = 'new'
      form.emit('input')
      form.emit('submit')
      form.emit('submit')
      expect(sent_li).toHaveLength(2)
      expect(form.inert).toBe(true)
      const submit = byClass('Main')[0]
      expect(submit.disabled).toBe(true)
      expect(byClass('Load')[0].parentNode).toBe(submit)
      await setLang('en')
      await tick()
      expect(byClass('Load')[0].parentNode).toBe(submit)
      gate.resolve(signedIn())
      expect(await prompt).toEqual(signedIn())
      expect(secret.value).toBe('')
      expect(byClass('AuthBox')).toHaveLength(0)
    } finally {
      off()
    }
  })

  test('dismissal clears the form but completed login still refreshes the session', async () => {
    const { auth, dom, byClass, open, inputs } = await authFixture(),
      gate = Promise.withResolvers(),
      seen = [],
      calls = []
    let rows = []
    initAccounts(auth, (...args) => {
      expect(args).toEqual([])
      return rows
    })
    const off = auth.onAuth((uid) => seen.push(uid))
    auth.setEmail(async (...args) => {
      calls.push(args)
      const user = await gate.promise
      rows = [[...user, auth.CURRENT, auth.EMAIL, args[0]]]
      return user
    })
    const opened = open()
    await waitForClass(document.body, 'InputPasswordEye')
    const [mail, secret] = inputs()
    mail.value = 'demo@example.com'
    secret.value = 'demo'
    byClass('Auth')[0].emit('submit')
    byClass('Mask')[0].emit('click')
    expect(await opened).toBe(false)
    expect(calls).toEqual([['demo@example.com', 'demo']])
    expect(secret.value).toBe('')
    gate.resolve(signedIn())
    await tick()
    expect(dom.body.children).toHaveLength(0)
    expect(seen).toEqual([0, 1])
    off()
  })

  test('sign out all takes no arguments and finishes after closing the dialog', async () => {
    const { auth, byClass, open } = await authFixture(),
      gate = Promise.withResolvers(),
      seen = [],
      calls = []
    let state = auth.CURRENT
    initAccounts(
      auth,
      () => [[73, 'Kai', state, auth.EMAIL, 'kai@example.com']],
      signedIn,
      accept,
      async (...args) => {
        calls.push(args)
        await gate.promise
        state = auth.EXITED
        return auth.ACCEPTED
      }
    )
    const off = auth.onAuth((uid) => seen.push(uid)),
      opened = open()
    await waitForClass(document.body, 'AuthExitAll')
    byClass('AuthExitAll')[0].emit('click')
    byClass('Mask')[0].emit('click')
    expect(await opened).toBe(false)
    expect(calls).toEqual([[]])
    gate.resolve()
    await tick()
    expect(seen).toEqual([73, 0])
    expect(byClass('AuthBox')).toHaveLength(0)
    off()
  })

  test('dismissing the login form cancels only its verification code request', async () => {
    const { auth, byClass, open, inputs } = await authFixture(),
      gate = Promise.withResolvers()
    let pending
    auth.setSms(signedIn, undefined, (kind, account, signal) => {
      pending = signal
      return gate.promise
    })
    const opened = open()
    await waitForClass(document.body, 'InputCodeSend')
    const [phone] = inputs()
    phone.value = '13800000000'
    phone.reportValidity = () => true
    byClass('InputCodeSend')[0].emit('click')
    expect(pending.aborted).toBe(false)
    byClass('Mask')[0].emit('click')
    expect(await opened).toBe(false)
    expect(pending.aborted).toBe(true)
    gate.resolve(10)
    await tick()
    expect(byClass('AuthBox')).toHaveLength(0)
  })
})

describe('standalone input variants', () => {
  test('inline errors belong to their input, localize native failures and leave other descriptions intact', async () => {
    const dom = localizedDom(),
      { inputValidity, inputRequired } = await import(
        join(tmp_dir, 'Input/_.js')
      ),
      [email, label, drop] = Input(dom.body, 'bad', 'email'),
      [name, , dropName] = Input(dom.body),
      hints = () => findByClass(dom.body, 'InputHint')
    label('邮箱')
    inputRequired(name)
    expect(name.required).toBe(true)
    expect(new RegExp('^' + name.pattern + '$').test('    ')).toBe(false)
    await tick()
    email.setAttribute('aria-describedby', 'existing')
    email.validity = { typeMismatch: true }
    email.validationMessage = 'Invalid'
    email.emit('input')
    expect(hints()).toHaveLength(0)
    email.emit('blur')
    const email_error = hints()[0].textContent
    expect(email_error).not.toBe('')
    expect(hints()[0].getAttribute('role')).toBe('alert')
    expect(email.getAttribute('aria-errormessage')).toBe(hints()[0].id)
    expect(email.getAttribute('aria-describedby')).toBe('existing')
    name.validity = { valueMissing: true }
    let prevented = false
    name.emit('invalid', { preventDefault: () => (prevented = true) })
    expect(prevented).toBe(true)
    expect(name.focused).toBe(true)
    const name_error = hints()[1].textContent
    expect(name_error).not.toBe('')
    expect(hints()[1].id).not.toBe(hints()[0].id)
    email.emit('input')
    expect(email.getAttribute('aria-invalid')).toBe('false')
    expect(email.hasAttribute('aria-errormessage')).toBe(false)
    expect(hints()[0].textContent).toBe('')
    expect(hints()[1].textContent).toBe(name_error)
    email.validity = {}
    inputValidity(email, 'Unavailable', true)
    const updated_error = 'Conflict'
    inputValidity(email, updated_error)
    expect(hints()[0].textContent).toBe(updated_error)
    expect(hints()).toHaveLength(2)
    drop()
    dropName()
    name.emit('invalid')
    expect(dom.body.children).toHaveLength(0)
  })

  test('the Input demo clears its example error and validates again on blur', async () => {
    const dom = localizedDom(),
      demo = await demoLoad('Input'),
      un = demo(dom.body)
    await tick()
    const [hint] = findByClass(dom.body, 'InputHint'),
      name = findByClass(dom.body, 'Err')[0].children[0]
    const initial_hint = hint.textContent
    expect(initial_hint).not.toBe('')
    name.value = 'bad@'
    name.emit('input')
    expect(hint.textContent).toBe('')
    name.emit('blur')
    expect(hint.textContent).not.toBe('')
    expect(hint.textContent).toBe(initial_hint)
    name.value = 'Kai'
    name.emit('input')
    name.emit('blur')
    expect(hint.textContent).toBe('')
    un()
    expect(dom.body.children).toHaveLength(0)
  })

  test('named phone inputs persist complete pairs and isolate independent bindings', async () => {
    const dom = localizedDom(),
      { default: InputPhone } = await import(join(tmp_dir, 'InputPhone/_.js')),
      { regionByLang } = await import(join(tmp_dir, 'InputPhone/number.js')),
      store = new Map(),
      prev = globalThis.localStorage,
      mount = (name) => {
        const phone = InputPhone(dom.body)
        if (name) phone.setName(name)
        return phone
      },
      fill = (phone, text) => {
        phone.input.value = text
        phone.input.emit('input')
      }
    let reads = 0
    globalThis.localStorage = {
      getItem: (key) => {
        ++reads
        return store.get(key)
      },
      setItem: store.set.bind(store)
    }
    try {
      const first = mount('first'),
        peer = mount('first'),
        other = mount('other'),
        free = mount()
      await tick()
      expect(regionByLang('zh-TW')).toEqual(['TW', '+886'])
      expect(regionByLang('en-GB')).toEqual(['GB', '+44'])
      expect(first.selection()).toBe('CN+86')
      reads = 0
      first.setName('first')
      expect(reads).toBe(0)
      setLang('ja')
      await tick()
      expect(first.selection()).toBe('JP+81')
      expect(store.has('webc:phone:first')).toBe(false)
      fill(free, '12345')
      expect(store.has('webc:phone:other')).toBe(false)
      fill(first, '+44 20 0123-4567')
      expect(peer.selection()).toBe('GB+44')
      expect(peer.input.value).toBe('2001234567')
      expect(other.number()).toBe('')
      expect(free.number()).toBe('+8112345')
      setLang('en')
      await tick()
      expect(other.selection()).toBe('US+1')
      expect(first.selection()).toBe('GB+44')
      expect(free.selection()).toBe('JP+81')
      first.unmount()
      fill(peer, '0123')
      expect(first.input.value).toBe('2001234567')
      const next = mount('first')
      expect(next.number()).toBe('+440123')
      fill(peer, '')
      expect(next.number()).toBe('')
      expect(next.selection()).toBe('GB+44')
      other.setName('first')
      expect(other.selection()).toBe('GB+44')
      other.setName('other')
      expect(other.selection()).toBe('US+1')
      reads = 0
      store.set('webc:phone:first', 'CA+1:4165550123')
      dom.defaultView.emit('storage', { key: 'webc:phone:first' })
      expect(reads).toBe(1)
      expect(next.number()).toBe('+14165550123')
      expect(next.selection()).toBe('CA+1')
      expect(peer.number()).toBe(next.number())
      expect(other.number()).toBe('')
      fill(peer, '＋１ (４１６) ５５５-０１２４')
      expect(next.selection()).toBe('CA+1')
      expect(next.number()).toBe('+14165550124')
      for (const raw of [
        'US+1',
        'CA+1:42:0',
        'XX+1:42',
        'CN+86:12345678901234'
      ]) {
        store.set('webc:phone:first', raw)
        dom.defaultView.emit('storage', { key: 'webc:phone:first' })
        expect(next.number()).toBe('+14165550124')
      }
      store.delete('webc:phone:first')
      dom.defaultView.emit('storage', { key: 'webc:phone:first' })
      expect(next.selection()).toBe('US+1')
      expect(next.number()).toBe('')
      expect(store.has('webc:phone:first')).toBe(false)
      for (const phone of [peer, next, other, free]) phone.unmount()
    } finally {
      if (prev) globalThis.localStorage = prev
      else delete globalThis.localStorage
    }
  })

  test('phone options search by code and localized name, survive relabels and clean up', async () => {
    const dom = localizedDom(),
      { default: InputPhone } = await import(
        join(tmp_dir, 'InputPhone', '_.js')
      ),
      phone = InputPhone(dom.body, '+1 (876) 555-0123'),
      second = InputPhone(dom.body),
      first = (cls) => findByClass(dom.body, cls)[0],
      dial = first('SelectSearch').children[0].children[0],
      menu = first('SelectSearchList'),
      list = findByClass(menu, 'Inner')[0],
      query = (text) => {
        dial.value = text
        dial.emit('input')
      },
      key = (key) => dial.emit('keydown', { key })
    await tick()
    expect(phone.selection()).toBe('JM+1876')
    expect(phone.number()).toBe('+18765550123')
    expect(second.selection()).toBe('CN+86')
    dial.emit('focus')
    const { default: dialOptions } = await import(
        join(tmp_dir, 'InputPhone/dial.js')
      ),
      option_li = dialOptions('zh').map(([key]) => key)
    expect(list.children.length).toBeLessThan(20)
    expect(list.children[0].getAttribute('aria-setsize')).toBe(
      String(option_li.length)
    )
    expect(
      list.children.some((el) => el.getAttribute('data-val') === 'JM+1876')
    ).toBe(true)
    expect(new Set(option_li).size).toBe(option_li.length)
    query('jap')
    expect(list.children[0].getAttribute('data-val')).toBe('JP+81')
    query('+1')
    key('ArrowDown')
    key('Enter')
    expect(phone.selection()).toBe('CA+1')
    expect(phone.number()).toBe('+15550123')
    dial.emit('focus')
    setLang('en')
    await tick()
    expect(menu.popoverOpen).toBe(true)
    expect(dial.value).toBe('+1')
    query('United States')
    expect(list.children[0].getAttribute('data-val')).toBe('US+1')
    list.emit('click', { target: list.children[0] })
    expect(phone.selection()).toBe('US+1')
    query('999')
    expect(first('SelectSearchEmpty')).toBeTruthy()
    expect(phone.number()).toBe('')
    key('Escape')
    dial.emit('keyup', { key: 'Escape' })
    expect(phone.number()).toBe('+15550123')
    expect(menu.popoverOpen).toBe(false)
    const fill = (val) => {
      phone.input.value = val
      phone.input.emit('input')
    }
    fill('+44 (20) 0012-3456')
    expect(dial.value).toBe('+44')
    expect(phone.number()).toBe('+442000123456')
    expect(phone.input.validationMessage).toBe('')
    fill('abc')
    expect(phone.input.getAttribute('aria-invalid')).toBe('false')
    phone.input.emit('blur')
    expect(phone.input.getAttribute('aria-invalid')).toBe('true')
    expect(phone.input.parentNode.classList.contains('Err')).toBe(true)
    const hint = first('InputHint')
    expect(hint.parentNode).toBe(dom.body)
    expect(hint.textContent).toBe(phone.input.validationMessage)
    fill('123456')
    expect(phone.input.getAttribute('aria-invalid')).toBe('false')
    expect(phone.input.parentNode.classList.contains('Err')).toBe(false)
    for (const invalid of ['+99912345', 'abc', '12345678901234', '---', '']) {
      fill(invalid)
      expect(phone.number()).toBe('')
    }
    dial.emit('focus')
    phone.unmount()
    phone.unmount()
    expect(menu.popoverOpen).toBe(false)
    expect(second.number()).toBe('')
    second.unmount()
    expect(dom.body.children).toHaveLength(0)
  })

  test('SelectCountry shares names and codes, keeps multiple prefixes in one option and relabels in place', async () => {
    const dom = localizedDom(),
      { default: SelectCountry } = await import(
        join(tmp_dir, 'SelectCountry/_.js')
      ),
      changes = [],
      field = SelectCountry(dom.body, (iso) => changes.push(iso), 'CA'),
      { input, getVal, setVal, unmount } = field,
      list = () => findByClass(dom.body, 'SelectSearchOption'),
      search = (text) => {
        input.value = text
        input.emit('input')
      }
    await tick()
    expect(getVal()).toBe('CA')
    input.emit('focus')
    const codes = list().map((opt) => opt.getAttribute('data-val'))
    expect(new Set(codes).size).toBe(codes.length)
    expect(codes.length).toBeLessThan(20)
    expect(codes).toContain('CA')
    search('VA')
    expect(list().map((opt) => opt.getAttribute('data-val'))).toContain('VA')
    for (const key of ['牙买加', 'Jamaica', 'JM', '+1876', '1658']) {
      search(key)
      expect(list().map((opt) => opt.getAttribute('data-val'))).toEqual(['JM'])
    }
    input.emit('keydown', { key: 'Enter' })
    expect(getVal()).toBe('JM')
    expect(changes).toEqual(['JM'])
    search('Japan')
    setLang('en')
    await tick()
    expect(input.value).toBe('Japan')
    expect(getVal()).toBe('JM')
    input.emit('blur')
    expect(getVal()).toBe('JP')
    const original_country = input.value
    setVal('US')
    expect(getVal()).toBe('US')
    expect(input.value).not.toBe(original_country)
    expect(changes).toEqual(['JM', 'JP'])
    unmount()
    unmount()
    setLang('zh')
    const demo = await demoLoad('SelectCountry')
    for (let i = 0; i < 2; ++i) {
      const drop = demo(dom.body)
      await tick()
      const field = findByClass(dom.body, 'SelectCountry')[0].children[0]
      expect(field.value).toBe(
        new Intl.DisplayNames('zh', { type: 'region' }).of('CN')
      )
      field.emit('focus')
      field.value = 'gb'
      field.emit('input')
      const option = list().find((opt) => opt.getAttribute('data-val') === 'GB')
      findByClass(dom.body, 'Inner')[0].emit('click', { target: option })
      expect(findByClass(dom.body, 'Mono')[0].textContent).toBe('GB')
      drop()
      expect(dom.body.children).toHaveLength(0)
    }
  })

  test('SelectSearch reuses a bounded window and maps clicks and wraparound to the full list', async () => {
    const dom = localizedDom(),
      { default: SelectSearch } = await import(
        join(tmp_dir, 'SelectSearch/_.js')
      ),
      { input, init, getVal, unmount } = SelectSearch(dom.body),
      view = findByClass(dom.body, 'View')[0],
      list = findByClass(dom.body, 'Inner')[0],
      key = (key) => input.emit('keydown', { key }),
      options = Array.from({ length: 1000 }, (_, i) => [
        String(i),
        'Name ' + i,
        '+' + i
      ])
    view.clientHeight = 200
    init('Item', options, '0')
    await tick()
    input.emit('focus')
    expect(list.children.length).toBeLessThan(15)
    const first = list.children[0]
    let reads = 0
    first.getBoundingClientRect = () => {
      ++reads
      return first.rect
    }
    key('ArrowDown')
    expect(reads).toBe(0)
    key('ArrowUp')
    view.clientHeight = 80
    view.emit('scroll')
    view.clientHeight = 200
    view.emit('scroll')
    expect(list.children.at(-1).getAttribute('data-val')).toBe('8')
    key('ArrowUp')
    expect(list.children[0]).toBe(first)
    const last = list.children.at(-1)
    expect(last.getAttribute('aria-posinset')).toBe('1000')
    expect(input.getAttribute('aria-activedescendant')).toBe(last.id)
    key('ArrowDown')
    expect(input.getAttribute('aria-activedescendant')).toBe(first.id)
    view.scrollTop = 20000
    view.emit('scroll')
    expect(input.hasAttribute('aria-activedescendant')).toBe(false)
    expect(list.children[3].getAttribute('data-val')).toBe('500')
    list.emit('click', { target: list.children[3].children[0] })
    expect(getVal()).toBe('500')
    input.emit('focus')
    input.value = 'name 999'
    input.emit('input')
    expect(list.children).toHaveLength(1)
    expect(list.children[0]).toBe(first)
    expect(list.style.paddingTop).toBe('')
    key('Enter')
    expect(getVal()).toBe('999')
    unmount()
    expect(dom.body.children).toHaveLength(0)
  })

  test('SelectSearch keeps keyboard focus and updates the empty message in place on language changes', async () => {
    const dom = localizedDom(),
      { default: SelectSearch } = await import(
        join(tmp_dir, 'SelectSearch/_.js')
      ),
      { input, init, getVal, unmount } = SelectSearch(dom.body)
    init('City', [
      ['a', 'Athens'],
      ['b', 'Berlin']
    ])
    await tick()
    input.emit('focus')
    input.emit('keydown', { key: 'ArrowDown' })
    input.emit('keydown', { key: 'Enter', defaultPrevented: true })
    input.emit('keydown', { key: 'Enter', isComposing: true })
    expect(getVal()).toBe('a')
    await setLang('en')
    await tick()
    input.emit('keydown', { key: 'Enter' })
    expect(getVal()).toBe('b')
    input.value = 'missing'
    input.emit('input')
    const note = $one(dom.body, 'SelectSearchEmpty')
    const note_text = note.textContent
    expect(note_text).not.toBe('')
    await setLang('zh')
    await tick()
    expect($one(dom.body, 'SelectSearchEmpty')).toBe(note)
    expect(note.textContent).not.toBe(note_text)
    unmount()
  })

  test('SelectSearch refreshes exact matches after backspace, clearing and closed-panel updates', async () => {
    const dom = localizedDom(),
      { default: SelectSearch } = await import(
        join(tmp_dir, 'SelectSearch/_.js')
      ),
      { input, init, getVal, unmount } = SelectSearch(dom.body),
      query = (value) => {
        input.value = value
        input.emit('input')
      }
    init('Item', [
      ['a', 'Apple'],
      ['b', 'Berry', '', ['blue']]
    ])
    await tick()
    query('bl')
    query('blueberry')
    query('blue')
    input.emit('blur')
    expect(getVal()).toBe('b')
    query('apple')
    query('')
    input.emit('blur')
    expect(getVal()).toBe('b')
    query('apple')
    dom.defaultView.emit('resize')
    init('Updated', [
      ['a', 'Apple pie'],
      ['b', 'Berry'],
      ['c', 'Apple']
    ])
    input.emit('blur')
    expect(getVal()).toBe('c')
    unmount()
  })

  test('SelectSearch reindexes changed labels and aliases inside a shallow frozen array', async () => {
    const dom = localizedDom(),
      { default: SelectSearch } = await import(
        join(tmp_dir, 'SelectSearch/_.js')
      ),
      { input, init, unmount } = SelectSearch(dom.body),
      alias_li = ['one'],
      row = ['id', 'First', '', alias_li],
      source = Object.freeze([row])
    init('Label', source)
    row[1] = 'Second'
    alias_li[0] = 'two'
    init('Label', source)
    expect(input.value).toBe('Second')
    input.value = 'two'
    input.emit('input')
    expect(findByClass(dom.body, 'SelectSearchOption')).toHaveLength(1)
    unmount()
  })

  test('SelectSearch keeps a shared prefix on Enter and clears the active option when the panel closes', async () => {
    const dom = localizedDom(),
      { default: SelectSearch } = await import(
        join(tmp_dir, 'SelectSearch/_.js')
      ),
      seen_li = [],
      { input, init, unmount, getVal } = SelectSearch(dom.body, (v) =>
        seen_li.push(v)
      )
    init(
      'Region',
      [
        ['us', 'USA', '+1'],
        ['ca', 'Canada', '+1']
      ],
      'ca'
    )
    await tick()
    input.value = '＋１'
    input.emit('input')
    input.emit('keydown', { key: 'Enter' })
    expect(getVal()).toBe('ca')
    expect(seen_li).toEqual([])
    input.emit('focus')
    expect(input.hasAttribute('aria-activedescendant')).toBe(true)
    dom.defaultView.emit('resize')
    expect(input.hasAttribute('aria-activedescendant')).toBe(false)
    input.emit('focus')
    const list = findByClass(dom.body, 'Inner')[0]
    list.emit('click', { target: list.children[0].children[0] })
    expect(seen_li).toEqual(['us'])
    unmount()
  })

  test('SelectSearch supports plain labels, aliases, controlled updates and empty lists', async () => {
    const dom = localizedDom(),
      { default: SelectSearch } = await import(
        join(tmp_dir, 'SelectSearch/_.js')
      ),
      change_li = [],
      { input, init, getVal, setVal, isEditing, unmount } = SelectSearch(
        dom.body,
        (val) => change_li.push(val)
      ),
      query = (value) => {
        input.value = value
        input.emit('input')
      }
    const cities = [
      ['tokyo', '东京'],
      ['paris', '巴黎']
    ]
    init('城市', cities)
    await tick()
    expect(input.value).toBe(cities[0][1])
    setVal('paris')
    query('tok')
    init('City', [
      ['tokyo', 'Tokyo', 'TYO', ['Tokyo city']],
      ['paris', 'Paris', 'PAR']
    ])
    expect(input.value).toBe('tok')
    expect(isEditing()).toBe(true)
    expect(getVal()).toBe('paris')
    query('TOKYO CITY')
    input.emit('blur')
    expect(input.value).toBe('TYO')
    expect(getVal()).toBe('tokyo')
    setVal('missing', true)
    setVal('paris', true)
    setVal('paris', true)
    expect(change_li).toEqual(['tokyo', 'paris'])
    query('missing')
    input.emit('blur')
    expect(input.getAttribute('aria-invalid')).toBe('true')
    expect(input.parentNode.classList.contains('Err')).toBe(true)
    init('City', [])
    expect(input.getAttribute('aria-invalid')).toBe('false')
    expect(input.disabled).toBe(true)
    expect(getVal()).toBe('')
    expect(isEditing()).toBe(false)
    init('城市', [cities[0]])
    expect(input.disabled).toBe(false)
    expect(input.value).toBe(cities[0][1])
    unmount()
    unmount()
    expect(dom.body.children).toHaveLength(0)
  })

  test('SelectSearch demo chooses airports without any phone data', async () => {
    const dom = localizedDom(),
      demo = await demoLoad('SelectSearch'),
      drop = demo(dom.body),
      input = findByClass(dom.body, 'Input')[0].children[0]
    await tick()
    expect(input.value).toBe('PVG')
    input.emit('focus')
    input.value = '羽田'
    input.emit('input')
    input.emit('keydown', { key: 'Enter' })
    expect(input.value).toBe('HND')
    drop()
    expect(dom.body.children).toHaveLength(0)
  })

  test('phone demo shows normalized numbers locally and can remount', async () => {
    const dom = localizedDom(),
      demo = await demoLoad('InputPhone')
    using fetch_spy = spyOn(globalThis, 'fetch').mockImplementation(
      async () => {
        throw new Error('Unexpected network request')
      }
    )
    for (let i = 0; i < 2; ++i) {
      const drop = demo(dom.body)
      await tick()
      const input = findByClass(dom.body, 'Input')[1].children[0]
      input.value = '+81 90 1234 5678'
      input.emit('input')
      expect(findByClass(dom.body, 'Mono')[0].textContent).toBe('+819012345678')
      drop()
      expect(dom.body.children).toHaveLength(0)
    }
    expect(fetch_spy).not.toHaveBeenCalled()
  })

  test('date edits, invalid drafts and selections remain separate across language changes', async () => {
    const dom = localizedDom(),
      { default: InputDate } = await import(join(tmp_dir, 'InputDate', '_.js')),
      change_li = [],
      { input, init, getVal, setVal, unmount } = InputDate(dom.body, (v) =>
        change_li.push(v)
      ),
      first = (cls) => findByClass(dom.body, cls)[0],
      edit = (raw) => {
        input.value = raw
        input.emit('input')
      }
    init('日期')
    await tick()
    edit('20280229')
    input.emit('keydown', { key: 'Enter' })
    input.emit('blur')
    expect(input.value).toBe('2028-02-29')
    expect(change_li).toEqual(['2028-02-29'])
    edit('2027/2/29')
    input.emit('blur')
    expect(input.validationMessage).toContain('YYYY-MM-DD')
    expect(first('InputHint').textContent).toBe(input.validationMessage)
    expect(getVal()).toBe('2028-02-29')
    init('Date')
    await setLang('en')
    await tick()
    expect(input.value).toBe('2027/2/29')
    input.emit('keydown', { key: 'Escape' })
    expect(input.validationMessage).toBe('')
    expect(input.value).toBe('2028-02-29')
    expect(setVal('2026-13-01')).toBe(false)
    expect(setVal('2026/12/31')).toBe(true)
    const panel = first('DatePanel'),
      trigger = first('DateTrigger')
    let positions = 0
    panel.getBoundingClientRect = () => {
      ++positions
      return panel.rect
    }
    input.emit('keydown', { key: 'ArrowDown' })
    expect(positions).toBe(1)
    expect(panel.popoverOpen).toBe(true)
    first('DateNext').emit('click')
    const month_en = first('DateMonth').textContent
    expect(month_en).not.toBe('')
    expect(getVal()).toBe('2026-12-31')
    await setLang('zh')
    await tick()
    expect(first('DateYear').textContent).not.toBe('')
    expect(first('DateMonth').textContent).not.toBe(month_en)
    first('DateYear').emit('click')
    const choose = (text) =>
      tapOption(
        findByClass(panel, 'DateCell').find(
          (el) => !el.hidden && !$has(el, 'Outside') && el.textContent === text
        )
      )
    choose('2024')
    choose('2月')
    choose('29')
    expect(getVal()).toBe('2024-02-29')
    expect(panel.popoverOpen).toBe(false)
    expect(trigger.focused).toBe(true)
    trigger.emit('click')
    first('DateClear').emit('click')
    expect(change_li).toEqual(['2028-02-29', '2024-02-29', ''])
    trigger.emit('click')
    unmount()
    unmount()
    trigger.emit('click')
    expect(panel.popoverOpen).toBe(false)
    expect(dom.body.children).toHaveLength(0)
  })

  test('month and year pickers commit only their own precision', async () => {
    const dom = localizedDom(),
      { InputMonth, InputYear } = await import(
        join(tmp_dir, 'InputDate', '_.js')
      ),
      month = InputMonth(dom.body),
      year = InputYear(dom.body),
      [m, y] = dom.body.children
    month.init('月份')
    year.init('年份')
    await tick()
    expect(month.setVal('202502')).toBe(true)
    expect(month.setVal('2025-02-01')).toBe(false)
    expect(year.setVal('2021')).toBe(true)
    expect(year.setVal('0000')).toBe(false)
    findByClass(m, 'DateTrigger')[0].emit('click')
    tapOption(findByClass(m, 'DateCell')[11])
    expect(month.getVal()).toBe('2025-12')
    findByClass(y, 'DateTrigger')[0].emit('click')
    tapOption(
      findByClass(y, 'DateCell').find((el) => el.textContent === '2023')
    )
    expect(year.getVal()).toBe('2023')
    expect(month.getVal()).toBe('2025-12')
    year.unmount()
    month.unmount()
  })

  test('password toggles preserve the input, update accessible labels and clear on teardown', async () => {
    const dom = localizedDom(),
      { default: InputPassword } = await import(
        join(tmp_dir, 'InputPassword', '_.js')
      ),
      [input, init, drop] = InputPassword(dom.body, 'secret', 'Sm'),
      eye = findByClass(dom.body, 'InputPasswordEye')[0]
    init('密码', '提示')
    await tick()
    expect(input.getAttribute('autocomplete')).toBe('current-password')
    expect(input.type).toBe('password')
    expect(eye.type).toBe('button')
    const reveal_label = eye.getAttribute('aria-label')
    expect(reveal_label).toBeTruthy()
    eye.emit('click')
    expect(input.type).toBe('text')
    expect(eye.getAttribute('aria-pressed')).toBe('true')
    await setLang('en')
    await tick()
    expect(eye.getAttribute('aria-label')).not.toBe(reveal_label)
    expect(input.value).toBe('secret')
    eye.emit('click')
    expect(input.type).toBe('password')
    drop()
    eye.emit('click')
    expect(input.type).toBe('password')
    expect(input.value).toBe('')
    expect(dom.body.children).toHaveLength(0)
  })

  test('Countdown restores the original fraction, replaces timers and stops on unmount', async () => {
    const dom = localizedDom(),
      { default: Countdown } = await import(join(tmp_dir, 'Countdown/_.js')),
      ticks = [],
      [init, drop] = Countdown(dom.body, (rest) => ticks.push(rest)),
      ring = $one(dom.body, 'Countdown')
    using clock = fakeClock()
    let canceled = 0
    ring.animate = () => ({ cancel: () => ++canceled })
    expect(ring.hidden).toBe(true)
    init(60, Date.now() + 30000)
    expect(ring.textContent).toBe('30')
    expect(ring.style['--countdown-angle']).toBe('0.5turn')
    clock.advance(1000)
    init(2)
    clock.advance(2000)
    expect(ticks).toEqual([30, 29, 2, 1, 0])
    expect(ring.hidden).toBe(true)
    init(8)
    drop()
    drop()
    clock.advance(8000)
    expect(ticks.at(-1)).toBe(8)
    expect(canceled).toBe(3)
    expect(dom.body.children).toHaveLength(0)
  })

  test('account and code labels update together without resetting a pending cooldown', async () => {
    const dom = localizedDom(),
      { default: InputCode } = await import(join(tmp_dir, 'InputCode', '_.js')),
      [[email, code], init, drop] = InputCode(dom.body, async () => 10),
      send = $one(dom.body, 'InputCodeSend'),
      labels = () =>
        findByClass(dom.body, 'Input').map((el) => el.children[1].textContent)
    init('邮箱', '验证码', '请输入邮件中的验证码')
    const original = labels()
    expect(email.type).toBe('email')
    expect(email.required).toBe(true)
    const { inputValidity } = await import(join(tmp_dir, 'Input/_.js'))
    inputValidity(code, 'expired', true)
    email.value = 'mira@example.com'
    email.emit('input')
    expect(code.validationMessage).toBe('')
    expect(findByClass(dom.body, 'InputHint')[0].textContent).toBe('')
    email.reportValidity = () => true
    let canceled = 0
    $one(send, 'Countdown').animate = () => ({ cancel: () => ++canceled })
    send.emit('click')
    await tick()
    code.value = '001023'
    await setLang('en')
    await tick()
    expect(canceled).toBe(0)
    expect($one(send, 'InputCodeLabel').textContent).not.toBe('')
    init('Email', 'Code')
    expect(labels()).not.toEqual(original)
    expect(email.value).toBe('mira@example.com')
    email.emit('input')
    expect(code.value).toBe('001023')
    expect(send.disabled).toBe(true)
    drop()
    expect(dom.body.children).toHaveLength(0)
    const [[phone], initSms, un_sms] = InputCode(
      dom.body,
      async () => 10,
      'tel'
    )
    initSms('手机', '短信验证码')
    expect(phone.type).toBe('tel')
    un_sms()
  })

  test('one-time codes retain cooldowns only for their own account and sender', async () => {
    const dom = localizedDom(),
      { init } = await import(join(tmp_dir, 'InputCode', '_.js')),
      [email, , dropEmail] = Input(dom.body, 'mira@example.com', 'email'),
      first = Promise.withResolvers(),
      next = Promise.withResolvers(),
      requests = [],
      mount = init((account, signal) => {
        requests.push([account, signal])
        return requests.length === 1 ? first.promise : next.promise
      }),
      [code, , drop] = mount(dom.body, email),
      send = () => $one(dom.body, 'InputCodeSend')
    email.reportValidity = () => true
    expect(code.getAttribute('autocomplete')).toBe('one-time-code')
    expect(code.getAttribute('inputmode')).toBe('numeric')
    send().emit('click')
    expect(send().disabled).toBe(true)
    email.value = 'kai@example.com'
    email.emit('input')
    code.value = '012345'
    first.resolve(10)
    await tick()
    expect(send().disabled).toBe(false)
    expect(code.value).toBe('012345')
    email.value = 'mira@example.com'
    email.emit('input')
    expect(code.value).toBe('')
    expect(send().disabled).toBe(true)
    drop()
    const [, , dropAgain] = mount(dom.body, email)
    expect(send().disabled).toBe(true)
    dropAgain()
    const [, , dropOther] = init(async () => {
      throw new Error('offline')
    })(dom.body, email)
    expect(send().disabled).toBe(false)
    await tick()
    const idle_label = $one(send(), 'InputCodeLabel').textContent
    expect(idle_label).not.toBe('')
    send().emit('click')
    await tick()
    expect(send().disabled).toBe(false)
    expect($one(send(), 'InputCodeLabel').textContent).not.toBe(idle_label)
    dropOther()
    email.value = 'kai@example.com'
    const [last, , dropPending] = mount(dom.body, email)
    send().emit('click')
    last.value = '123'
    dropPending()
    expect(requests[1][1].aborted).toBe(true)
    next.resolve(10)
    await tick()
    expect(last.value).toBe('')
    dropEmail()
    expect(dom.body.children).toHaveLength(0)
  })
})

describe('DOM and component lifecycle', () => {
  test('Escape and outside taps share native listeners until the last unsubscribe', async () => {
    const dom = localizedDom()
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
  })

  test('Input relabeling preserves the value and resets an omitted hint', () => {
    const dom = localizedDom()
    const in_host = dom.makeNode('div'),
      [ipt, initInput, un_input] = Input(in_host, 'a@b.c', 'email', 'Sm Err')
    expect(ipt.type).toBe('email')
    expect(ipt.value).toBe('a@b.c')
    initInput('Email')
    expect(in_host.children[0].children[1].textContent).toBe('Email')
    expect(ipt.value).toBe('a@b.c')
    initInput('Correo', 'Hint text')
    expect(in_host.children[0].children[1].textContent).toBe('Correo')
    initInput('邮箱')
    un_input()
    expect(in_host.children.length).toBe(0)
  })

  test('Captcha demo works inline and in a dialog without contacting a configured API', async () => {
    const dom = makeDomShim(),
      draw = canvasShim(dom)
    globalThis.document = dom
    globalThis.window = dom.defaultView
    globalThis.IntersectionObserver = class {
      observe() {}
      disconnect() {}
      takeRecords() {
        return []
      }
    }
    using fetch_spy = spyOn(globalThis, 'fetch').mockImplementation(
      async () => {
        throw new Error('Unexpected network request')
      }
    )

    const unset = netMod.init('https://api.example.com')
    try {
      unLang?.()
      unLang = initLang(['zh'], 'zh', 'zh')
      const CaptchaDemo = await demoLoad('Captcha'),
        host = dom.makeNode('div'),
        un_demo = CaptchaDemo(host)

      await waitForClass(host, 'ready')
      expect(findByClass(host, 'Input')).toHaveLength(0)
      const stage = $one(host, 'CapStage'),
        scene = $one(host, 'FlightScene')
      for (const el of [$one(host, 'Captcha'), scene]) {
        expect(el.style['--flight-aspect']).toBe(
          FLIGHT_WIDTH + ' / ' + FLIGHT_HEIGHT
        )
      }
      stage.rect = {
        left: 0,
        top: 0,
        width: 280,
        height: (280 * FLIGHT_HEIGHT) / FLIGHT_WIDTH
      }
      expect(findByClass(host, 'CapTipIco')).toHaveLength(1)
      fly(host, draw, 'touch')
      await waitForClass(host, 'suc')
      findByClass(host, 'Btn')[0].emit('click')
      await tick()
      expect(findByClass(dom.body, 'CapStage')).toHaveLength(1)
      expect(fetch_spy).not.toHaveBeenCalled()
      expect(netMod.apiUrl('/user')).toBe('https://api.example.com/user')
      un_demo()
      expect(findByClass(dom.body, 'CapStage')).toHaveLength(0)
      expect(host.children.length).toBe(0)
    } finally {
      unset()
      unLang?.()
    }
  })

  test('Md unmount accepts an iterable HTMLCollection without array methods', () => {
    const dom = localizedDom()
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
  })

  test('Code copies the updated source and ignores stale clipboard results', async () => {
    const dom = localizedDom()
    const prev_nav = globalThis.navigator,
      copied_li = []
    globalThis.navigator = {
      clipboard: {
        writeText: async (s) => copied_li.push(s)
      }
    }
    try {
      const code_host = dom.makeNode('div'),
        [setCode, un_code] = Code(code_host, 'echo 1', 'sh', true)
      expect($has($one(code_host, 'Code'), 'Inline')).toBe(true)
      setCode('echo 2')
      expect($one(code_host, 'Code').children[0].textContent).toBe('echo 2')
      const copy = findByClass(code_host, 'BtnIco')[0],
        tip = findByClass(code_host, 'PopBody')[0]
      await tick()
      const idle_tip = tip.textContent
      expect(idle_tip).not.toBe('')
      copy.emit('click')
      await tick()
      expect(copied_li).toEqual(['echo 2'])
      const done_tip = tip.textContent
      expect(done_tip).not.toBe(idle_tip)
      const pending = Promise.withResolvers()
      globalThis.navigator.clipboard.writeText = () => pending.promise
      copy.emit('click')
      expect(tip.textContent).toBe(idle_tip)
      globalThis.navigator.clipboard.writeText = async () => {
        throw new Error('Permission denied')
      }
      copy.emit('click')
      await tick()
      const failed_tip = tip.textContent
      expect(failed_tip).not.toBe(idle_tip)
      expect(failed_tip).not.toBe(done_tip)
      pending.resolve()
      await tick()
      expect(tip.textContent).toBe(failed_tip)
      un_code()
    } finally {
      if (prev_nav === undefined) delete globalThis.navigator
      else globalThis.navigator = prev_nav
    }
  })

  test('Http404 skips motion listeners and layers when reduced motion is requested', () => {
    const dom = localizedDom(),
      previous = globalThis.matchMedia
    globalThis.matchMedia = () => ({ matches: true })
    try {
      const [, unmount] = Http404(dom.body),
        ghost = findByClass(dom.body, 'ghost')[0]
      ghost.emit('click')
      expect(ghost.classList.contains('angry')).toBe(false)
      expect(findByClass(dom.body, 'Http404Lasers')).toHaveLength(0)
      expect(dom.body.classList.contains('Http404Burn')).toBe(false)
      unmount()
      expect(dom.body.children).toHaveLength(0)
    } finally {
      if (previous) globalThis.matchMedia = previous
      else delete globalThis.matchMedia
    }
  })

  test('ui/Http404 mounts centered ghost error scene, updates href/i18n live, handles clicks, and cleans up', async () => {
    const dom = localizedDom(),
      host = dom.makeNode('div'),
      picked_li = [],
      [setHref, un_404] = Http404(host, '/zh/', (href) => picked_li.push(href))

    await tick()
    const root = host.children[0],
      [btn, h1] = root.children[0].children,
      ghost = findByClass(root, 'ghost')[0]

    expect(root.className).toBe('Http404')
    expect(btn.getAttribute('href')).toBe('/zh/')
    const home_text = btn.textContent
    const msg_text = h1.textContent
    expect(home_text).not.toBe('')
    expect(msg_text).not.toBe('')

    setHref('/en/')
    expect(btn.getAttribute('href')).toBe('/en/')

    btn.emit('click')
    expect(picked_li).toEqual(['/en/'])

    setLang('en')
    await tick()
    expect(btn.textContent).not.toBe(home_text)
    expect(h1.textContent).not.toBe(msg_text)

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

describe('VirtualList & Load/demo regressions', () => {
  test('rowIndex preserves measured heights across incremental growth', async () => {
    const { default: rowIndex } = await import('../ui/VirtualList/row_li.js'),
      first = rowIndex(40, 78, 6)
    first.measure(2, 120)
    first.measure(10, 96)
    const grown = rowIndex(60, 78, 6, first.heights())
    expect(grown.position(3) - grown.position(2)).toBe(126)
    expect(grown.position(11) - grown.position(10)).toBe(102)
    expect(grown.position(50) - grown.position(49)).toBe(84)
  })

  test('Load/demo mounts cleanly when LANG is empty string', async () => {
    const { body } = localizedDom(),
      demo = await demoLoad('Load')
    setLang('')
    const prev_raf = globalThis.requestAnimationFrame
    globalThis.requestAnimationFrame = () => 1
    let un
    try {
      expect(() => {
        un = demo(body)
      }).not.toThrow()
      const pct = findByClass(body, 'BarPct')[0]
      expect(pct.textContent).not.toContain('NaN')
      expect(pct.textContent).not.toContain('-')
    } finally {
      un?.()
      globalThis.requestAnimationFrame = prev_raf
      setLang('zh')
    }
    expect(body.children.length).toBe(0)
  })
})

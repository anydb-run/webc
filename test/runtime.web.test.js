import { afterEach, describe, expect, spyOn, test } from 'bun:test'
import { setImmediate as tick } from 'node:timers/promises'
import { i18nFile } from '../pkg/compile/src/intl/transform.js'
import { css, cssLoad } from '../pkg/rsbuild/src/css.js'
import {
  devWait,
  i18nDemo,
  i18nDev,
  i18nDevDrop,
  init as initLang,
  setPacks,
  LANG,
  langWait,
  i18nReg,
  onLang,
  setProdLoad,
  setLang
} from '../ui/$i18n/dev.js'
import * as loaders from '../ui/$i18n/load.js'
import { langReady, viewBind } from '../ui/$i18n/ready.js'
import { bind, calc, hook, val } from '../ui/rx/_.js'
import debounce from '../ui/rx/debounce.js'
import filterList from '../ui/VirtualList/filter.js'
import rowIndex from '../ui/VirtualList/row_li.js'
import { $hub, $onEsc, $trimChildren, $unRoot } from '../ui/dom/_.js'
import { makeDomShim } from './helper/dom.js'
import { moduleRead, uiPack } from './helper/pack.js'

let unLang
afterEach(() => unLang?.())

describe('web runtime + rx + live i18n', () => {
  test('each document gets one copy of a stylesheet and its inline styles', () => {
    const url = new URL('https://webc.site/Copy/_.css'),
      text = '.Copy{display:flex}'
    for (const doc of [makeDomShim(), makeDomShim()]) {
      expect(cssLoad(url, doc).href).toBe(url.href)
      expect(cssLoad(new URL(url.href), doc)).toBeNull()
      expect(css(text, doc).textContent).toBe(text)
      expect(css(text, doc)).toBeNull()
      expect(doc.head.children).toHaveLength(2)
    }
  })

  test('dev preloads and production bundles have independent caches', async () => {
    using load = spyOn(loaders, 'moduleLoad').mockImplementation(
      async (url) => ({ title: url })
    )
    unLang = initLang(['zh', 'en'], 'zh', 'zh')
    setProdLoad(async (code) => [[code]])
    expect(await langWait('en-US')).toEqual([['en']])
    expect(await devWait('site', 'en')).toEqual({ title: '/_i18n/site/en.js' })
    await devWait('site', 'en')
    await devWait('ui/Box', 'en')
    i18nDevDrop('site')
    await devWait('ui/Box', 'en')
    await devWait('site', 'en')
    expect(load.mock.calls).toEqual([
      ['/_i18n/site/en.js'],
      ['/_i18n/ui/Box/en.js'],
      ['/_i18n/site/en.js?v=1']
    ])
  })

  test('first render tracks nested subscriptions and the latest language independently of other views', async () => {
    unLang = initLang(['zh', 'en'], 'zh', 'zh')
    const slow = Promise.withResolvers(),
      child = Promise.withResolvers(),
      unrelated = Promise.withResolvers(),
      seen = []
    viewBind(
      onLang,
      () => unrelated.promise,
      () => seen.push('outside')
    )
    const ready = langReady(() => {
      viewBind(
        onLang,
        async (code) => (code === 'en' ? slow.promise : code),
        (code) => {
          seen.push(code)
          if (code === 'zh')
            viewBind(
              onLang,
              (lang) => (lang === 'zh' ? child.promise : lang),
              (lang) => seen.push('child-' + lang)
            )
        }
      )
    })
    await tick()
    expect(seen).toEqual(['zh'])
    setLang('en')
    let visible = false
    void ready.then(() => {
      visible = true
    })
    await tick()
    expect(visible).toBe(false)
    expect(seen).toEqual(['zh', 'child-en'])
    slow.resolve('en')
    await ready
    child.resolve('late')
    await tick()
    expect(seen).toEqual(['zh', 'child-en', 'en'])
  })

  test('language listeners replay once and are isolated across teardown', () => {
    const seen = []
    onLang((code) => seen.push('early-' + code))
    unLang = initLang(['zh', 'en'], 'zh', 'zh')
    const off = onLang((code) => seen.push('late-' + code))
    setLang('en')
    off()
    unLang()
    unLang = initLang(['zh', 'en'], 'zh', 'zh')
    expect(seen).toEqual(['early-zh', 'late-zh', 'early-en', 'late-en'])
  })

  test('production packs follow language order and fall back to the source', async () => {
    setPacks('data:text/javascript,export%20default%20', ['[[1]]', '[[2]]'])
    unLang = initLang(['en', 'zh'], 'zh', 'en')
    expect(await langWait('en-US')).toEqual([[1]])
    expect(await langWait('xx')).toEqual([[2]])
  })

  test('preloading and subscriptions share a request and drop stale results', async () => {
    const gate = Promise.withResolvers(),
      seen_li = [],
      request_li = []
    setProdLoad(async (lang) => {
      request_li.push(lang)
      return lang === 'zh' ? gate.promise : [['Copy']]
    })
    unLang = initLang(['zh', 'en'], 'zh', 'zh')
    const pending = langWait('zh'),
      first = i18nReg(0, ([label]) => seen_li.push(label)),
      second = i18nReg(0, () => seen_li.push('unmounted'))
    second()
    setLang('en')
    await langWait('en')
    gate.resolve([['复制']])
    await pending
    await tick()
    expect(request_li).toEqual(['zh', 'en'])
    expect(seen_li).toEqual(['Copy'])
    first()
  })

  test('only the latest initializer can close bindings, including pending requests', async () => {
    const gate = Promise.withResolvers(),
      seen = [],
      old = initLang(['zh'], 'zh', 'zh')
    unLang = initLang(['zh', 'en'], 'zh', 'en')
    old()
    expect(LANG).toBe('en')
    setProdLoad(async () => gate.promise)
    i18nReg(0, (label) => seen.push(label))
    unLang()
    expect(LANG).toBe('')
    gate.resolve([['old']])
    await tick()
    expect(seen).toEqual([])
  })

  test('a failed preload can be retried', async () => {
    unLang = initLang(['en'], 'en', 'en')
    let calls = 0
    setProdLoad(async () => {
      if (++calls === 1) throw new Error('offline')
      return [['ready']]
    })
    await expect(langWait('en')).rejects.toThrow('offline')
    expect(await langWait('en')).toEqual([['ready']])
  })

  test('subscriptions report only active failures and retry on the next switch', async () => {
    using report = spyOn(console, 'error').mockImplementation(() => {})
    const old = Promise.withResolvers(),
      seen = []
    let failed = true
    setProdLoad(async (lang) => {
      if (lang === 'fr') return old.promise
      if (lang === 'en' && failed) throw new Error('offline')
      return [[lang]]
    })
    unLang = initLang(['zh', 'fr', 'en'], 'zh', 'zh')
    const un = i18nReg(0, ([label]) => seen.push(label))
    await tick()
    setLang('fr')
    setLang('en')
    old.reject(new Error('stale'))
    await tick()
    expect(seen).toEqual(['zh'])
    expect(report).toHaveBeenCalledTimes(1)
    expect(report.mock.calls[0].at(-1).message).toBe('offline')
    failed = false
    setLang('zh')
    setLang('en')
    await tick()
    un()
    expect(seen).toEqual(['zh', 'en'])
  })

  test('online demos match each language to its own content-addressed pack', async () => {
    const lang_li = ['zh', 'en'],
      seen_li = []
    unLang = initLang(lang_li, 'zh', 'en')
    const un = i18nDemo(
      'zh',
      lang_li,
      'data:text/javascript,export%20default%20',
      ['[1]', '[2]'],
      ([value]) => seen_li.push(value)
    )
    await tick()
    setLang('zh')
    await tick()
    un()
    expect(seen_li).toEqual([2, 1])
  })

  test('transforms Copy and updates a live i18n binding on language switch', async () => {
    const [prod, dict_by_lang] = await uiPack(process.cwd(), 'ui/Copy'),
      src =
        "import { $i18n as bind } from '../$i18n/_.js'\nexport default show => bind((failed, copy) => show([copy, failed]))",
      { code } = await i18nFile(src, 'ui/Copy/_.js', process.cwd(), 'zh', {
        mode: 'prod',
        manifest: prod.manifest
      }),
      bind = await moduleRead(
        code.replace('../$i18n/_.js', import.meta.resolve('../ui/$i18n/_.js'))
      ),
      seen_li = []
    setProdLoad(async (lang) => dict_by_lang[lang])
    unLang = initLang(['zh', 'en'], 'zh', 'zh')
    const un = bind((pair) => seen_li.push(pair))
    await tick()
    setLang('en')
    await tick()
    un()
    setLang('zh')
    await tick()
    expect(seen_li).toEqual([
      ['复制', '复制失败'],
      ['Copy', 'Copy failed']
    ])
  })

  test('hot updates refresh live bindings, evict cached URLs and reset on close', async () => {
    using load = spyOn(loaders, 'moduleLoad').mockImplementation(
      async (url) => ({ copy: url })
    )
    unLang = initLang(['zh'], 'zh', 'zh')
    const seen = [],
      un = i18nDev('ui/Copy', ({ copy }) => seen.push(copy))
    await tick()
    i18nDevDrop('ui/Copy')
    await tick()
    un()
    i18nDevDrop('ui/Copy')
    await tick()
    expect(seen).toEqual(['/_i18n/ui/Copy/zh.js', '/_i18n/ui/Copy/zh.js?v=1'])
    expect(load).toHaveBeenCalledTimes(2)
    unLang()
    unLang = initLang(['zh'], 'zh', 'zh')
    expect((await devWait('ui/Copy', 'zh')).copy).toBe('/_i18n/ui/Copy/zh.js')
  })

  test('rx val, calc, bind drive imperative updates cleanly', () => {
    const [getN, setN, subN] = val(2),
      [getDouble, stopCalc, subDouble] = calc(
        [[getN, setN, subN]],
        (n) => n * 2
      ),
      log_li = [],
      stopBind = bind([getDouble, null, subDouble], (v) => log_li.push(v))

    setN(5)
    expect(log_li).toEqual([4, 10])
    stopBind()
    stopCalc()
    setN(9)
    expect(log_li).toEqual([4, 10])
  })

  test('a stale unsubscribe cannot detach the next registration of the same callback', () => {
    const [on, emit] = hook(),
      seen_li = [],
      listen = (value) => seen_li.push(value),
      stale = on(listen),
      duplicate = on(listen)
    emit('first')
    stale()
    const off = on(listen)
    stale()
    duplicate()
    emit('current')
    off()
    emit('after')
    expect(seen_li).toEqual(['first', 'current'])
  })

  test('component cleanup detaches once after releasing children and Escape handlers', () => {
    const { body, makeNode } = makeDomShim(),
      root = makeNode('div'),
      child = makeNode('span'),
      seen = []
    body.append(root)
    root.append(child, makeNode('span'), makeNode('span'))
    $trimChildren(root, 1)
    expect(root.children).toEqual([child])
    const drop = $unRoot(root, [
      $onEsc(root, () => seen.push('escape')),
      () => seen.push(root.parentNode === body),
      () => seen.push('child')
    ])
    root.emit('keyup', { key: 'Escape', isComposing: true })
    root.emit('keyup', { key: 'Escape' })
    drop()
    drop()
    root.emit('keyup', { key: 'Escape' })
    expect(seen).toEqual(['escape', 'child', true])
    expect(body.children).toHaveLength(0)
  })

  test('incremental filtering keeps source indices and rescans only on a new prefix', () => {
    const items = ['pear', 'apple', 'pineapple', 'plum', 'apricot']
    let visits = 0
    const { filter, at } = filterList(items, (term) => (name, idx) => {
      ++visits
      expect(items[idx]).toBe(name)
      return name.includes(term)
    })
    expect(filter('ap')).toBe(3)
    expect(visits).toBe(5)
    expect(filter('app')).toBe(2)
    expect(at(1)).toBe('pineapple')
    expect(visits).toBe(8)
    expect(filter('app')).toBe(2)
    expect(visits).toBe(8)
    expect(filter('apps')).toBe(0)
    expect(filter('apps2')).toBe(0)
    expect(visits).toBe(10)
    expect(filter('ap')).toBe(3)
    expect(at(2)).toBe('apricot')
    expect(filter('plum')).toBe(1)
    expect(at(0)).toBe('plum')
    expect(filter('')).toBe(5)
    expect(at(0)).toBe('pear')
    expect(visits).toBe(20)
  })

  test('virtual rows preserve offsets after wrapping, shrinking and far jumps', () => {
    const fixed = rowIndex(1000000, 40, 0)
    expect(fixed.position(999999)).toBe(39999960)
    expect(fixed.rowAt(39999999)).toBe(999999)
    const count = 137,
      gap = 4,
      rows = rowIndex(count, 40, gap),
      height_li = Array(count).fill(40)
    for (const [idx, h] of [
      [0, 80],
      [61, 75.5],
      [1, 25],
      [136, 92],
      [61, 40],
      [0, 40],
      [1, 40],
      [136, 40],
      [70, 18],
      [71, 62],
      [71, 40]
    ]) {
      rows.measure(idx, h)
      height_li[idx] = h
      let top = 0
      height_li.forEach((size, i) => {
        expect(rows.position(i)).toBe(top)
        expect(rows.rowAt(top)).toBe(i)
        top += size + gap
        expect(rows.rowAt(top - 0.5)).toBe(i)
      })
      expect(rows.position(count)).toBe(top)
      expect(rows.rowAt(top)).toBe(count - 1)
    }
  })

  test('hub reuses one native listener across remounts and defers new callbacks to the next event', () => {
    const { body } = makeDomShim(),
      seen_li = [],
      watch = (fn) => $hub(body, 'scroll', fn),
      stale = watch(() => {})
    stale()
    using add = spyOn(body, 'addEventListener')
    using remove = spyOn(body, 'removeEventListener')
    let off_next
    const off = watch(() => {
      seen_li.push(1)
      off()
      off_next = watch(() => seen_li.push(3))
    })
    stale()
    const other = watch(() => seen_li.push(2))
    body.emit('scroll')
    body.emit('scroll')
    expect(seen_li).toEqual([1, 2, 2, 3])
    other()
    off_next()
    expect(add).toHaveBeenCalledTimes(1)
    expect(remove).toHaveBeenCalledTimes(1)
  })

  test('hook Set hub supports pub-sub and optional replay', () => {
    const [onEvt, emitEvt] = hook(),
      seen_li = []
    emitEvt('early')
    const un1 = onEvt((v) => seen_li.push('1:' + v)),
      un2 = onEvt((v) => seen_li.push('2:' + v))
    emitEvt('a')
    un1()
    emitEvt('b')
    un2()
    expect(seen_li).toEqual(['1:a', '2:a', '2:b'])

    const [onRep, emitRep] = hook(true),
      rep_li = []
    emitRep(true, false)
    const un_r = onRep((h, f) => rep_li.push([h, f]))
    expect(rep_li).toEqual([[true, false]])
    un_r()
  })
})

test('virtual grids measure each mounted row once and keep row heights when paging starts', async () => {
  const { default: VirtualList } = await import('../ui/VirtualList/_.js'),
    prev_doc = globalThis.document,
    prev_style = globalThis.getComputedStyle,
    doc = makeDomShim(),
    view = doc.makeNode('div'),
    list = doc.makeNode('div')
  view.clientHeight = 120
  list.clientWidth = 400
  globalThis.document = doc
  globalThis.getComputedStyle = () => ({
    gridTemplateColumns: '200px 200px',
    rowGap: '0px'
  })
  let reads = 0
  const grid = VirtualList(
    view,
    list,
    40,
    (start, end) => {
      const cells = []
      for (let i = start; i < end; ++i) {
        const el = doc.makeNode('div')
        el.getBoundingClientRect = () => {
          ++reads
          return { height: i === 30 || i === 31 ? 80 : 40 }
        }
        cells.push(el)
      }
      list.replaceChildren(...cells)
    },
    true
  )
  try {
    grid.init(32)
    grid.init(40, false)
    reads = 0
    view.emit('resize')
    expect(reads).toBe(list.children.length / 2)
    expect(list.style.paddingBottom).toBe('560px')
    grid.unmount()
    reads = 0
    view.emit('resize')
    expect(reads).toBe(0)
  } finally {
    grid.unmount()
    globalThis.document = prev_doc
    globalThis.getComputedStyle = prev_style
  }
})

test('debounce coalesces rapid calls and supports cancel', async () => {
  const seen = [],
    [run, cancel] = debounce((v) => seen.push(v), 20)
  run(1)
  run(2)
  run(3)
  await Bun.sleep(40)
  expect(seen).toEqual([3])
  run(4)
  cancel()
  await Bun.sleep(40)
  expect(seen).toEqual([3])
})

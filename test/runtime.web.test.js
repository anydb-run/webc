import { afterEach, describe, expect, test } from 'bun:test'
import { setTimeout as sleep } from 'node:timers/promises'
import read from '@1-/read'
import { compileNt } from '../pkg/compile/src/nt.js'
import { i18nTransform } from '../pkg/compile/src/transform.js'
import {
  devUrl,
  i18nDev,
  i18nDevDrop,
  i18nReg,
  i18nReset,
  langConf,
  langSet
} from '../pkg/i18n/src/state.js'
import { bind, calc, val } from '../ui/rx/_.js'
import { $add, $b, $cls, $div, $on, $txt } from '../pkg/web/src/dom.js'

// Lightweight DOM shim for testing @webc.site/web without browser globals
const makeDomShim = () => {
  const makeNode = (tag) => {
    const listeners = new Map(),
      words = () => (el.className || '').split(/\s+/).filter(Boolean),
      el = {
        tagName: tag.toUpperCase(),
        className: '',
        textContent: '',
        style: {},
        attrs: new Map(),
        children: [],
        parentNode: null,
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
          for (const c of child_li) {
            c.parentNode = el
            el.children.push(c)
          }
        },
        insertBefore: (child, ref) => {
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
          for (const c of [...el.children]) el.removeChild(c)
          el.append(...child_li)
        },
        setAttribute: (k, v) => el.attrs.set(k, v),
        removeAttribute: (k) => el.attrs.delete(k),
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
        emit: (evt) => listeners.get(evt)?.forEach((fn) => fn())
      }
    return el
  }
  return {
    createElement: (tag) => makeNode(tag),
    makeNode
  }
}

afterEach(() => {
  i18nReset()
  delete globalThis.document
})

describe('web runtime + rx + live i18n', () => {
  test('mounts compiled Copy component and switches language live without reload', async () => {
    const dom_shim = makeDomShim()
    globalThis.document = dom_shim

    const prod = await compileNt({
        dir_li: ['ui'],
        cwd: process.cwd(),
        target: 'lynx',
        mode: 'prod'
      }),
      dict_by_lang = Object.fromEntries(
        prod.asset_li.map((a) => [a.lang, JSON.parse(a.code)])
      ),
      copy_meta = prod.manifest['ui/Copy'],
      src = await read('ui/Copy/_.js'),
      transformed = i18nTransform(
        src,
        'ui/Copy/_.js',
        'ui/Copy',
        copy_meta.keys,
        true,
        copy_meta.id
      )

    expect(transformed.changed).toBe(true)

    langConf({
      lang_li: ['zh', 'en'],
      lang: 'zh',
      lang_map: { zh: 'zh.json', en: 'en.json' },
      prod_load: async (code) => dict_by_lang[code]
    })

    const root_host = dom_shim.makeNode('div'),
      btn = $b('BtnIco'),
      tip = $div('Tip')
    $add(root_host, btn, tip)

    let count = 0,
      t_copy = '',
      t_done = '',
      t_copied_n = (n) => String(n)

    const un_lang = i18nReg(copy_meta.id, (l) => {
        t_copy = l[0]
        t_done = l[1]
        t_copied_n = l[2]
        $txt(btn, t_copy)
        if (count > 0) $txt(tip, t_done + ' · ' + t_copied_n(count))
      }),
      un_tap = $on(btn, 'tap', () => {
        ++count
        $cls(root_host, 'Copy Done')
        $txt(tip, t_done + ' · ' + t_copied_n(count))
      })

    const tick = () => sleep()
    await tick()
    expect(btn.textContent).toBe('复制')

    btn.emit('click')
    expect(tip.textContent).toBe('复制成功 · 已复制 1 次')

    langSet('en')
    await tick()
    expect(btn.textContent).toBe('Copy')
    expect(tip.textContent).toBe('Copy successful · Copied 1 times')

    un_lang()
    un_tap()
    langSet('zh')
    await tick()
    expect(btn.textContent).toBe('Copy')
  })

  test('dev mode loads per-component dict and invalidates via i18nDevDrop', async () => {
    let ver = 1,
      rendered = ''
    langConf({
      lang_li: ['zh', 'en'],
      lang: 'zh',
      dev_load: async (_comp, code) =>
        code === 'zh' ? ['复制v' + ver] : ['Copyv' + ver]
    })
    const un = i18nDev('ui/Copy', (l) => {
      rendered = l[0]
    })
    await sleep()
    expect(rendered).toBe('复制v1')

    ver = 2
    i18nDevDrop('ui/Copy')
    await sleep()
    expect(rendered).toBe('复制v2')
    un()
  })

  test('i18nDevDrop appends cache-busting version query over devUrl', async () => {
    let ver = 1
    langConf({
      lang_li: ['zh'],
      lang: 'zh',
      dev_load: async () => ['V' + ver]
    })
    let out = ''
    const un = i18nDev('ui/Box', (l) => {
      out = l[0]
    })
    await sleep()
    expect(out).toBe('V1')
    expect(devUrl('ui/Box', 'zh')).toBe('/_i18n/ui/Box/zh.js')

    ver = 2
    i18nDevDrop('ui/Box')
    await sleep()
    expect(out).toBe('V2')
    expect(devUrl('ui/Box', 'zh')).toBe('/_i18n/ui/Box/zh.js?v=1')
    un()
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
})

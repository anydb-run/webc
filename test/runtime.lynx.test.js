import { afterEach, describe, expect, test } from 'bun:test'
import { setTimeout as sleep } from 'node:timers/promises'
import { compileNt } from '../pkg/compile/src/nt.js'
import {
  i18nApply,
  i18nDev,
  i18nReg,
  i18nReset,
  langConf
} from '../pkg/i18n/src/state.js'
import {
  btsDevI18nBind,
  btsI18nBind,
  mtsDevLoad,
  mtsI18nBind
} from '../pkg/lynx/src/bridge.js'
import { MSG_I18N_LOAD } from '../pkg/lynx/src/const.js'
import { pageInit, renderFlagSet } from '../pkg/lynx/src/page.js'
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '../pkg/lynx/src/papi.js'

const makeLynxEnv = () => {
  let next_id = 1,
    flush_count = 0
  const nodeMake = (tag, props = {}) => ({
      id: next_id++,
      tag,
      classes: '',
      attrs: { ...props },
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

  return { page, getFlushCount: () => flush_count }
}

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
    '__AppendElement',
    '__InsertElementBefore',
    '__RemoveElement',
    '__AddEvent',
    '__FlushElementTree'
  ]) {
    delete globalThis[key]
  }
})

describe('lynx Element PAPI & MTS/BTS bridge', () => {
  test('creates views/text/raw-text, multiplexes events, and updates i18n across threads', async () => {
    const env = makeLynxEnv()
    renderFlagSet(true)
    pageInit(env.page)

    const prod = await compileNt({
        dir_li: ['ui'],
        cwd: process.cwd(),
        target: 'lynx',
        mode: 'prod'
      }),
      json_by_lang = Object.fromEntries(
        prod.asset_li.map((a) => [a.lang, a.code])
      )

    // In-memory dual-thread message bus mocking @lynx-js/lynx-runtime MTS & BTS
    const mts_bus = new Map(),
      bts_bus = new Map(),
      mtsOnMessage = (type, fn) => {
        mts_bus.set(type, fn)
        return () => mts_bus.delete(type)
      },
      bts_page = {
        onMessage: (type, fn) => {
          bts_bus.set(type, fn)
          return () => bts_bus.delete(type)
        },
        sendMessage: (type, data) => mts_bus.get(type)?.(data)
      },
      mtsSendToBts = (type, data) => bts_bus.get(type)?.(data)

    const un_mts = mtsI18nBind(mtsOnMessage, i18nApply),
      un_bts = btsI18nBind(
        bts_page,
        { zh: 'https://cdn.test/zh.json', en: 'https://cdn.test/en.json' },
        async (url) => ({
          json: async () =>
            JSON.parse(
              url.endsWith('en.json') ? json_by_lang.en : json_by_lang.zh
            )
        })
      )

    langConf({
      lang_li: ['zh', 'en'],
      lang: 'zh',
      prod_load: async () => JSON.parse(json_by_lang.zh)
    })

    const root = $div('Copy'),
      btn = $b('BtnIco'),
      log_li = []

    $add(root, btn)
    $add(env.page, root)

    const un_1 = $on(btn, 'tap', () => log_li.push('h1')),
      un_2 = $on(btn, 'tap', () => log_li.push('h2')),
      un_lang = i18nReg(prod.manifest['ui/Copy'].id, (l) => {
        $txt(btn, l[0])
      })

    renderFlagSet(false)
    const tick = () => sleep()
    await tick()

    expect(btn.children[0].tag).toBe('text')
    expect(btn.children[0].children[0].tag).toBe('raw-text')
    expect(btn.children[0].children[0].attrs.text).toBe('复制')

    const token = btn.events.get('bindEvent:tap')
    expect(typeof token).toBe('string')
    eventDispatch(token, {})
    expect(log_li).toEqual(['h1', 'h2'])

    // Trigger BTS fetch -> MTS push live language switch
    await mtsSendToBts(MSG_I18N_LOAD, { lang: 'en' })
    await tick()
    expect(btn.children[0].children[0].attrs.text).toBe('Copy')

    un_1()
    expect(btn.events.get('bindEvent:tap')).toBe(token)
    un_2()
    expect(btn.events.has('bindEvent:tap')).toBe(false)

    $cls(root, 'Copy Done')
    expect(root.classes).toBe('Copy Done')
    expect(env.getFlushCount() > 0).toBe(true)

    un_lang()
    un_mts()
    un_bts()
  })

  test('mtsDevLoad and btsDevI18nBind round-trip dev i18n JSON across MTS and BTS', async () => {
    const env = makeLynxEnv()
    renderFlagSet(true)
    pageInit(env.page)

    const mts_bus = new Map(),
      bts_bus = new Map(),
      url_li = [],
      mtsOnMessage = (type, fn) => {
        mts_bus.set(type, fn)
        return () => mts_bus.delete(type)
      },
      bts_page = {
        onMessage: (type, fn) => {
          bts_bus.set(type, fn)
          return () => bts_bus.delete(type)
        },
        sendMessage: (type, data) => mts_bus.get(type)?.(data)
      },
      mtsSendToBts = (type, data) => bts_bus.get(type)?.(data)

    const dev_load = mtsDevLoad(mtsSendToBts, mtsOnMessage),
      un_bts = btsDevI18nBind(
        bts_page,
        'http://127.0.0.1:3001',
        async (url) => {
          url_li.push(url)
          return {
            ok: true,
            json: async () => ['复制', '已复制']
          }
        }
      )

    langConf({ lang_li: ['zh', 'en'], lang: 'zh', dev_load })
    const btn = $b('BtnIco')
    $add(env.page, btn)
    const un_dev = i18nDev('ui/Copy', ([copy]) => $txt(btn, copy))
    renderFlagSet(false)

    await sleep()
    expect(url_li).toEqual([
      'http://127.0.0.1:3001/_i18n/ui/Copy/zh.js?target=lynx'
    ])
    expect(btn.children[0].children[0].attrs.text).toBe('复制')

    un_dev()
    un_bts()
  })
})

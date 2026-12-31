import { expect, mock, test } from 'bun:test'
import { pageLoadMake } from '../pkg/site/src/data/common.js'
import { setOnError } from '../ui/net/_.js'
import {
  SIDE_DOC,
  SIDE_SEARCH,
  VIEW_DOC,
  VIEW_404
} from '../pkg/site/src/proto.js'
import { RT_NOT_FOUND, RT_OK } from '../ui/router/_.js'

mock.module('@webc.site/meta', () => ({
  BOOT_LI: [[VIEW_DOC]],
  DATA_BASE: import.meta.dir,
  LANG_IDX: new Map([['zh', 0]]),
  PACK_LI: ['missing-language-pack.js'],
  ROUTE_IDX: new Map([['doc', 0]])
}))

test('known routes start page and side together and ignore unknown routes', async () => {
  const route = new Map([
      ['doc/a', 0],
      ['about', 1]
    ]),
    boot = [[VIEW_DOC], [VIEW_DOC]],
    page = Promise.withResolvers(),
    ac = new AbortController(),
    call_li = [],
    load = pageLoadMake(
      (_lang, out, signal) => {
        call_li.push([out, signal])
        return page.promise
      },
      (_lang, id, signal) => {
        call_li.push([id, signal])
        return ['doc/a']
      },
      route,
      boot
    ),
    task = load('en', 'doc/a', ac.signal)
  expect(call_li.map(([key]) => key)).toEqual(['doc/a', SIDE_DOC])
  page.resolve([RT_OK, [VIEW_DOC]])
  expect(await task).toEqual([RT_OK, [VIEW_DOC], ['doc/a']])
  expect(await load('en', 'about', ac.signal)).toEqual([
    RT_OK,
    [VIEW_DOC],
    null
  ])
  const [status, [view]] = await load('en', 'missing', ac.signal)
  expect([status, view]).toEqual([RT_NOT_FOUND, VIEW_404])
  expect(call_li).toHaveLength(3)
})

test('navigation cancellation reaches both pending reads', async () => {
  const ac = new AbortController(),
    events = [],
    wait = (_lang, key, signal) =>
      new Promise((_, reject) => {
        signal.addEventListener(
          'abort',
          () => {
            events.push(key)
            reject(signal.reason)
          },
          { once: true }
        )
      }),
    load = pageLoadMake(wait, wait, new Map([['doc', 0]]), [[VIEW_DOC]]),
    task = load('en', 'doc', ac.signal)
  ac.abort()
  await expect(task).rejects.toBe(ac.signal.reason)
  expect(events).toEqual(['doc', SIDE_DOC])
})

test('page errors take priority over failed or pending side requests', async () => {
  const fail = async () => {
      throw Error('side failed')
    },
    route = new Map([['doc', 0]]),
    boot = [[VIEW_DOC]],
    missing = async () => [RT_NOT_FOUND, null],
    load = (side) =>
      pageLoadMake(
        missing,
        side,
        route,
        boot
      )('en', 'doc', new AbortController().signal)
  expect((await load(fail))[0]).toBe(RT_NOT_FOUND)
  let pending
  expect(
    (
      await load((_lang, _id, signal) => {
        pending = signal
        return new Promise(() => {})
      })
    )[0]
  ).toBe(RT_NOT_FOUND)
  expect(pending.aborted).toBe(true)
  const ok = pageLoadMake(async () => [RT_OK, []], fail, route, boot)
  await expect(ok('en', 'doc', new AbortController().signal)).rejects.toThrow(
    'side failed'
  )
})

test('dev sideLoad isolates in-flight requests across reload generations', async () => {
  const prev_fetch = globalThis.fetch,
    pending = [],
    waiters = []
  globalThis.fetch = (url, { signal } = {}) =>
    new Promise((resolve, reject) => {
      pending.push(url)
      waiters.push({ resolve, reject })
      signal?.addEventListener('abort', () => reject(signal.reason), {
        once: true
      })
    })
  try {
    const dev_mod = await import('../pkg/site/src/data/dev.js'),
      [, sideLoad, , onReady] = dev_mod.default
    let trigger
    const prev_es = globalThis.EventSource,
      prev_win = globalThis.window
    globalThis.window = { addEventListener() {}, removeEventListener() {} }
    globalThis.EventSource = function () {
      this.addEventListener = (type, fn) => {
        if (type === 'message') trigger = fn
      }
      this.close = () => {}
      Object.defineProperty(this, 'onmessage', {
        set: (fn) => {
          trigger = fn
        }
      })
    }
    try {
      const un = onReady(() => {})
      const ac1 = new AbortController(),
        ac2 = new AbortController(),
        p1 = sideLoad('zh', SIDE_DOC, ac1.signal)
      trigger?.({ data: 'reload' })
      const p2 = sideLoad('zh', SIDE_DOC, ac2.signal)
      expect(pending.length).toBe(2)
      waiters[1].resolve({ ok: true, json: async () => [['doc', 'v2']] })
      waiters[0].resolve({ ok: true, json: async () => [['doc', 'v1']] })
      expect(await p1).toEqual([['doc', 'v1']])
      expect(await p2).toEqual([['doc', 'v2']])
      un?.()
    } finally {
      globalThis.EventSource = prev_es
      globalThis.window = prev_win
    }
  } finally {
    globalThis.fetch = prev_fetch
  }
})

test('production language pack failures report once across search and navigation', async () => {
  const [page, side] = (await import('../pkg/site/src/data/prod.js')).default,
    notices = [],
    stop = setOnError((url) => notices.push(url)),
    { signal } = new AbortController()
  try {
    const results = await Promise.allSettled([
      page('zh', 'doc', signal),
      side('zh', SIDE_SEARCH, signal)
    ])
    expect(results.map(({ status }) => status)).toEqual([
      'rejected',
      'rejected'
    ])
    expect(notices).toEqual([import.meta.dir + '/missing-language-pack.js'])
  } finally {
    stop()
  }
})

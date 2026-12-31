import { afterEach, expect, test } from 'bun:test'
import pusher from '../ui/idb/queue.js'
import cacheNew from '../pkg/site/src/data/cache.js'
import searchList from '../pkg/site/src/data/search.js'
import { setFetch } from '../ui/net/_.js'
import { VIEW_DOC, VIEW_HOME } from '../pkg/site/src/proto.js'
import { RT_OK, RT_NET_ERR } from '../ui/router/_.js'
import { IDBFactory } from 'fake-indexeddb'
import { idbReq, idbTx, idbOpen, idbDelete } from '../ui/idb/_.js'

const original = globalThis.indexedDB,
  opened_li = [],
  dbOpen = async () => {
    globalThis.indexedDB = new IDBFactory()
    const db = await idbOpen('test', 1, (db) =>
      db.createObjectStore('doc', { keyPath: 'id' })
    )
    opened_li.push(db)
    return db
  },
  rowsOf = (db, name) =>
    idbTx(db, [name], 'readonly', ([store]) => idbReq(store.getAll()))

afterEach(() => {
  for (const db of opened_li.splice(0)) db.close()
  if (original) globalThis.indexedDB = original
  else delete globalThis.indexedDB
})

test('pusher coalesces concurrent writes per key and flushes cleanly', async () => {
  const data = new Map(),
    [push, flush] = pusher(
      async (k) => {
        await Bun.sleep(2)
        return data.get(k) ?? []
      },
      async (k, v) => {
        await Bun.sleep(2)
        data.set(k, v)
      },
      (cur, batch) => [...cur, ...batch]
    )
  await Promise.all([push('a', 1), push('a', 2), push('a', 3), push('b', 9)])
  await flush()
  expect(data.get('a')).toEqual([1, 2, 3])
  expect(data.get('b')).toEqual([9])
})

test('pusher recovers after a rejected write', async () => {
  let fail_once = true
  const store = new Map(),
    [push, flush] = pusher(
      async (k) => store.get(k) ?? [],
      async (k, v) => {
        if (fail_once) {
          fail_once = false
          throw Error('boom')
        }
        store.set(k, v)
      },
      (cur, batch) => [...cur, ...batch]
    )
  await expect(push('k', 1)).rejects.toThrow('boom')
  await push('k', 2)
  await flush()
  expect(store.get('k')).toEqual([2])
})

test('transactions settle after commit and roll back exceptions or cancellation', async () => {
  const db = await dbOpen(),
    write = (fn, signal) =>
      idbTx(db, ['doc'], 'readwrite', ([store], tx) => fn(store, tx), signal)
  await expect(
    write((store) => {
      store.put({ id: 1 })
      throw Error('sync')
    })
  ).rejects.toThrow('sync')
  await expect(
    write(async (store) => {
      await idbReq(store.put({ id: 2 }))
      await Promise.resolve()
      throw Error('async')
    })
  ).rejects.toThrow('async')
  const ac = new AbortController()
  await expect(
    write(async (store) => {
      await idbReq(store.put({ id: 3 }))
      ac.abort(Error('cancel'))
    }, ac.signal)
  ).rejects.toThrow('cancel')
  await expect(write((_, tx) => tx.abort())).rejects.toThrow('aborted')
  expect(await rowsOf(db, 'doc')).toEqual([])
  expect(
    await write(async (store) => {
      await Promise.resolve()
      return idbReq(store.add({ id: 4 }))
    })
  ).toBe(4)
  expect(await rowsOf(db, 'doc')).toEqual([{ id: 4 }])
})

test('concurrent flushes drain later writes after a failed batch', async () => {
  const gate = Promise.withResolvers(),
    written = [],
    [push, flush] = pusher(
      async () => 0,
      async (k, n) => {
        if (n === 1) {
          await gate.promise
          throw Error('failed')
        }
        written.push([k, n])
      },
      (_, batch) => batch.reduce((a, b) => a + b, 0)
    ),
    first = push('a', 1),
    all = Promise.allSettled([first, flush(), flush()])
  await Promise.resolve()
  const next = Promise.all([push('a', 2), push('a', 3), push('b', 4)])
  gate.resolve()
  const results = await all
  expect(results.map((r) => r.status)).toEqual([
    'rejected',
    'rejected',
    'rejected'
  ])
  expect(written.sort()).toEqual([
    ['a', 5],
    ['b', 4]
  ])
  await next
  await flush()
})

test('flush observes failures added while a slower key is still pending', async () => {
  const gate = Promise.withResolvers(),
    [push, flush] = pusher(
      async () => 0,
      async (key) => {
        if (key === 'slow') await gate.promise
        else throw Error('late failure')
      },
      (_, batch) => batch[0]
    ),
    slow = push('slow', 1),
    flushed = flush()
  await expect(push('fast', 2)).rejects.toThrow('late failure')
  gate.resolve()
  await slow
  await expect(flushed).rejects.toThrow('write failed')
  await flush()
})

const pageOf = (body) => [
  VIEW_DOC,
  'Title',
  '',
  0,
  1,
  '/page.md',
  'Page',
  [],
  body
]

test('page JSON is shared across navigation and search, pruned by URL and isolated by language', async () => {
  globalThis.indexedDB = new IDBFactory()
  const [read, snapshot] = cacheNew('zh'),
    url_li = [],
    un = setFetch(async (url) => {
      url_li.push(url)
      return Response.json(pageOf('body ' + url))
    })
  try {
    const first = await read('/a'),
      [again] = cacheNew('zh'),
      [other] = cacheNew('en')
    expect(first).toEqual([RT_OK, pageOf('body /a')])
    const pages = new Set(['/a', '/b']),
      cached = await snapshot(pages, pages),
      [local, pending] = searchList(
        [
          ['a', 'A', 'Dir', '/a'],
          ['b', 'B', 'Dir', '/b']
        ],
        (url) => cached.get(url),
        read
      ),
      [[, , load]] = pending
    expect(local).toEqual([['a', 'A', 'body /a', 'Dir']])
    expect(url_li).toEqual(['/a'])
    expect(await load()).toBe('body /b')
    expect(await again('/b')).toEqual([RT_OK, pageOf('body /b')])
    expect(await other('/b')).toEqual([RT_OK, pageOf('body /b')])
    expect(url_li).toEqual(['/a', '/b', '/b'])
    const live = new Set(['/b'])
    expect([...(await snapshot(live, live)).keys()]).toEqual(['/b'])
    const db = await idbOpen('webc-page:zh', 1, () => {
      throw Error('missing')
    })
    opened_li.push(db)
    expect(Array.from(db.objectStoreNames)).toEqual(['page'])
    expect(await rowsOf(db, 'page')).toEqual([
      { url: '/b', data: pageOf('body /b') }
    ])
    await idbDelete('webc-page:zh')
    await read('/b')
    await read('/b')
    expect(url_li).toEqual(['/a', '/b', '/b', '/b'])
    expect([...(await snapshot(live, live)).keys()]).toEqual(['/b'])
  } finally {
    un()
  }
})

test('a cancelled reader does not abort navigation and failures do not enter storage', async () => {
  globalThis.indexedDB = new IDBFactory()
  const [read] = cacheNew('zh'),
    ac = new AbortController(),
    gate = Promise.withResolvers(),
    started = Promise.withResolvers(),
    url_li = [],
    un = setFetch(async (url, { signal }) => {
      url_li.push(url)
      if (url === '/failed') return new Response('', { status: 503 })
      started.resolve(signal)
      await gate.promise
      return Response.json([VIEW_HOME, 'Title', '', 0, 0, '/home.md', 'home'])
    })
  try {
    const first = read('/home', ac.signal),
      signal = await started.promise,
      [, [[, , load]]] = searchList([['/home', 'Home']], () => undefined, read),
      second = load()
    ac.abort()
    await expect(first).rejects.toHaveProperty('name', 'AbortError')
    expect(signal.aborted).toBe(false)
    gate.resolve()
    expect(await second).toBe('home')
    expect(await read('/failed')).toEqual([RT_NET_ERR, 503])
    expect(url_li).toEqual(['/home', '/failed'])
    const [, snapshot] = cacheNew('zh')
    const urls = new Set(url_li)
    expect([...(await snapshot(urls, urls)).keys()]).toEqual(['/home'])
  } finally {
    un()
  }
})

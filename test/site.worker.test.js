import { expect, test } from 'bun:test'
import { join } from 'node:path'
import read from '@1-/read'

const URL_BASE = 'https://webc.site',
  run = new Function(
    'self',
    'caches',
    'fetch',
    'Date',
    'console',
    await read(join(import.meta.dirname, '../public/S.js'))
  ),
  worker = (headers, status = 200, trace_li = [], fail_open = false) => {
    let key,
      value,
      onFetch,
      count = 0,
      now = Date.UTC(2026, 0, 1)
    const cache = {
        keys: async () => {
          trace_li.push('keys')
          return key ? [key] : []
        },
        match: async () => value.clone(),
        put: async (request, response) => {
          trace_li.push('put')
          key = request
          value = response
        },
        delete: async () => {
          trace_li.push('delete')
          key = value = undefined
        }
      },
      self = {
        location: new URL(URL_BASE),
        addEventListener: (type, fn) => {
          if (type === 'fetch') onFetch = fn
        }
      }
    run(
      self,
      {
        open: async () => {
          trace_li.push('open')
          if (fail_open) {
            fail_open = false
            throw new Error('cache temporarily unavailable')
          }
          return cache
        }
      },
      async () => new Response(String(++count), { headers, status }),
      {
        parse: Date.parse,
        now: () => {
          trace_li.push('now')
          return now
        }
      },
      { warn: (err) => void trace_li.push(err.message) }
    )
    return async (ms = 0, init, path = '') => {
      now += ms
      let result, pending
      onFetch({
        request: new Request(URL_BASE + path, init),
        respondWith: (promise) => {
          result = promise
        },
        waitUntil: (promise) => {
          pending = promise
        }
      })
      if (!result) return
      const response = await result
      await pending
      return response.text()
    }
  }

test('a failed cache open falls back to the network and retries on the next request', async () => {
  const trace_li = [],
    get = worker({ 'cache-control': 'max-age=60' }, 200, trace_li, true)
  expect(await get()).toBe('1')
  expect(trace_li.splice(0)).toEqual(['open', 'cache temporarily unavailable'])
  expect(await get()).toBe('2')
  expect(await get()).toBe('2')
})

test('cache hits, expiry and refresh avoid redundant reads and deletes', async () => {
  const trace_li = [],
    headers = { 'cache-control': 'max-age=1' },
    get = worker(headers, 200, trace_li)
  await get()
  expect(trace_li.splice(0)).toEqual(['open', 'keys', 'now', 'put'])
  await get(500)
  expect(trace_li.splice(0)).toEqual(['keys', 'now'])
  await get(500)
  expect(trace_li.splice(0)).toEqual(['keys', 'now', 'put'])
  await get(0, { cache: 'reload' })
  expect(trace_li.splice(0)).toEqual(['now', 'put'])
  headers['cache-control'] = 'no-store'
  await get(0, { headers: { 'Cache-Control': 'no-cache' } })
  expect(trace_li.splice(0)).toEqual(['now', 'delete'])
  expect(await get()).toBe('5')
  expect(trace_li).toEqual(['keys', 'now'])
})

test('GET expiry respects max-age before Expires, Date, Age and reload', async () => {
  const expires = new Date(Date.UTC(2026, 0, 1, 0, 1)).toUTCString(),
    get = worker({ expires, 'cache-control': 'public, max-age=10', age: '3' }),
    redirect = worker({ expires }, 301),
    old = worker({
      'cache-control': 'max-age=60',
      date: 'Wed, 31 Dec 2025 23:59:00 GMT'
    })
  expect(await get()).toBe('1')
  expect(await get(6999)).toBe('1')
  expect(await get(1)).toBe('2')
  expect(await get(1, { cache: 'reload' })).toBe('3')
  expect(await get()).toBe('3')
  expect(await redirect()).toBe('1')
  expect(await redirect(59999)).toBe('1')
  expect(await redirect(1)).toBe('2')
  expect(await old()).toBe('1')
  expect(await old()).toBe('2')
})

test('uncacheable responses and requests never reuse a stored body', async () => {
  const fresh = { 'cache-control': 'max-age=60' },
    get = worker(fresh)
  expect(await get()).toBe('1')
  for (const init of [
    { method: 'POST' },
    { cache: 'no-store' },
    { headers: { Range: 'bytes=1-2' } },
    { headers: { Authorization: 'Bearer test' } }
  ])
    expect(await get(0, init)).toBeUndefined()
  for (const load of [
    worker({}),
    worker(fresh, 404),
    worker(fresh, 206),
    worker({ ...fresh, vary: '*' }),
    ...['no-store', 'no-cache', 'private'].map((value) =>
      worker({ 'cache-control': value + ', max-age=60' })
    )
  ]) {
    expect(await load()).toBe('1')
    expect(await load()).toBe('2')
  }
})

test('B.js never goes through the service worker cache', async () => {
  const trace_li = [],
    get = worker({ 'cache-control': 'max-age=60' }, 200, trace_li)
  expect(await get(0, {}, '/B.js')).toBeUndefined()
  expect(await get(0, {}, '/B.js?rev=1')).toBeUndefined()
  expect(trace_li).toEqual([])
})

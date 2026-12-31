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
    'setTimeout',
    await read(join(import.meta.dirname, '../public/S.js'))
  ),
  worker = (headers, status = 200, trace_li = [], fail_open = false) => {
    let key,
      value,
      onFetch,
      failure,
      left = 0,
      count = 0,
      now = Date.UTC(2026, 0, 1)
    const vary = (response) =>
        response.headers
          .get('Vary')
          ?.split(',')
          .map((name) => name.trim()) ?? [],
      matches = (request) =>
        key?.url === request.url &&
        vary(value).every(
          (name) => key.headers.get(name) === request.headers.get(name)
        ),
      cache = {
        keys: async (request) => {
          trace_li.push('keys')
          return matches(request) ? [key] : []
        },
        match: async (request) =>
          matches(request) ? value.clone() : undefined,
        put: async (request, response) => {
          if (vary(response).includes('*')) throw new TypeError('Vary: *')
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
        navigator: { onLine: true },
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
      async (request, init) => {
        if (init?.cache) trace_li.push(init.cache)
        request.signal.throwIfAborted()
        const code = left > 0 ? (--left, failure) : status
        if (!code) throw new TypeError('offline')
        const response = new Response(String(++count), {
          headers,
          status: code
        })
        if (request.mode === 'no-cors') {
          Object.defineProperties(response, {
            type: { value: 'opaque' },
            status: { value: 0 }
          })
        }
        return response
      },
      {
        parse: Date.parse,
        now: () => {
          trace_li.push('now')
          return now
        }
      },
      {
        warn: (err) => void trace_li.push(err.message),
        error: (...args) => trace_li.push(args)
      },
      (done, ms) => {
        trace_li.push(ms)
        done()
      }
    )
    const get = async (ms = 0, init, path = '') => {
      now += ms
      const request = new Request(new URL(path, URL_BASE), init)
      // Bun's Request reports include even for anonymous browser requests.
      Object.defineProperties(request, {
        mode: { value: init?.mode ?? 'cors' },
        credentials: { value: init?.credentials ?? 'same-origin' }
      })
      let result, pending
      onFetch({
        request,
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
      if (response.type === 'error') throw new TypeError('Failed to fetch')
      return response.text()
    }
    get.fail = (code = 0, times = Infinity) => {
      failure = code
      left = times
    }
    get.offline = () => {
      self.navigator.onLine = false
      get.fail()
    }
    return get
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
  expect(trace_li.splice(0)).toEqual(['now', 'put'])
  expect(await get()).toBe('5')
  expect(trace_li).toEqual(['keys', 'now', 'put'])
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

test('three retries can recover and replace the offline copy', async () => {
  for (const code of [0, 503]) {
    const trace_li = [],
      get = worker({}, 200, trace_li)
    expect(await get()).toBe('1')
    get.fail(code, 3)
    const latest = await get()
    expect(latest).toBe(code ? '5' : '2')
    expect(trace_li.filter(Number.isFinite)).toEqual([100, 200, 400])
    trace_li.length = 0
    get.offline()
    expect(await get()).toBe(latest)
    expect(trace_li.filter(Number.isFinite)).toEqual([])
  }
})

test('retries stop after three delays, and client errors do not retry', async () => {
  const trace_li = [],
    get = worker({}, 200, trace_li)
  get.fail(503)
  expect(await get()).toBe('4')
  expect(trace_li.filter((item) => item === 'reload')).toHaveLength(3)
  get.fail(404)
  expect(await get()).toBe('5')
  expect(trace_li.filter(Number.isFinite)).toEqual([100, 200, 400])
  trace_li.length = 0
  get.fail()
  await expect(get()).rejects.toThrow('Failed to fetch')
  expect(trace_li.filter(Number.isFinite)).toEqual([100, 200, 400])
})

test('network-first responses keep the latest body for offline use, even on reload', async () => {
  for (const headers of [
    {},
    { expires: 'invalid' },
    { 'cache-control': 'max-age=0' },
    { vary: '*', 'cache-control': 'max-age=60' },
    ...['no-store', 'no-cache', 'private'].map((value) => ({
      'cache-control': value + ', max-age=60'
    }))
  ]) {
    const get = worker(headers)
    expect(await get()).toBe('1')
    expect(await get()).toBe('2')
    get.fail()
    expect(await get()).toBe('2')
    expect(await get(0, { cache: 'reload' })).toBe('2')
  }
})

test('offline fallback still matches the URL and named Vary fields', async () => {
  const get = worker({ vary: 'Accept-Language, *' }),
    zh = { headers: { 'Accept-Language': 'zh' } }
  expect(await get(0, zh)).toBe('1')
  get.fail()
  expect(await get(0, zh)).toBe('1')
  await expect(get(0, zh, '/other')).rejects.toThrow('Failed to fetch')
  await expect(get()).rejects.toThrow('Failed to fetch')
})

test('aborts and 404s do not fall back, and a 404 invalidates the stored body', async () => {
  const get = worker({})
  expect(await get()).toBe('1')
  await expect(get(0, { signal: AbortSignal.abort() })).rejects.toHaveProperty(
    'name',
    'AbortError'
  )
  get.fail(404)
  expect(await get()).toBe('2')
  get.fail()
  await expect(get()).rejects.toThrow('Failed to fetch')
})

test('expired entries survive server failures and network errors propagate on a miss', async () => {
  const get = worker({ 'cache-control': 'max-age=1' }),
    miss = worker({})
  expect(await get()).toBe('1')
  get.fail(503)
  expect(await get(1000)).toBe('1')
  get.fail()
  expect(await get()).toBe('1')
  miss.fail()
  await expect(miss()).rejects.toThrow('Failed to fetch')
})

test('bypassed requests, 404 and partial responses never reuse a stored body', async () => {
  const fresh = { 'cache-control': 'max-age=60' },
    get = worker(fresh)
  expect(await get()).toBe('1')
  for (const init of [
    { method: 'POST' },
    { cache: 'no-store' },
    { headers: { 'Cache-Control': 'no-store' } },
    { headers: { Range: 'bytes=1-2' } },
    { headers: { Authorization: 'Bearer test' } }
  ])
    expect(await get(0, init)).toBeUndefined()
  for (const load of [worker(fresh, 404), worker(fresh, 206)]) {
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

test('anonymous GETs on any HTTP origin can retry and fall back offline', async () => {
  const trace_li = [],
    get = worker({}, 200, trace_li),
    url = 'https://static.cloudflareinsights.com/beacon.min.js'
  expect(await get(0, { credentials: 'include' }, url)).toBeUndefined()
  expect(await get(0, {}, 'data:text/plain,hello')).toBeUndefined()
  expect(trace_li).toEqual([])
  get.fail(503, 1)
  expect(await get(0, {}, url)).toBe('2')
  expect(trace_li.filter(Number.isFinite)).toEqual([100])
  get.offline()
  expect(await get(0, {}, url)).toBe('2')
  expect(trace_li.filter(Array.isArray)).toEqual([])
})

test('only final failures log the URL without query or fragment', async () => {
  const trace_li = [],
    path = 'https://other.example/chunk',
    url = path + '?token=secret#private',
    get = worker({}, 200, trace_li)
  await expect(
    get(0, { signal: AbortSignal.abort() }, url)
  ).rejects.toHaveProperty('name', 'AbortError')
  for (const code of [404, 503]) {
    get.fail(code)
    await get(0, {}, url)
  }
  get.fail()
  await expect(get(0, {}, url)).rejects.toThrow('Failed to fetch')
  expect(trace_li.filter(Array.isArray)).toEqual([
    ['[S.js] GET', path, 'HTTP 404'],
    ['[S.js] GET', path, 'HTTP 503'],
    ['[S.js] GET', path, 'TypeError']
  ])
})

test('opaque third-party responses always check the network before offline fallback', async () => {
  const trace_li = [],
    get = worker({ 'cache-control': 'max-age=3600' }, 200, trace_li),
    url = 'https://assets.example/image.png',
    init = { mode: 'no-cors', credentials: 'omit' }
  expect(await get(0, init, url)).toBe('1')
  expect(await get(0, init, url)).toBe('2')
  get.offline()
  expect(await get(0, init, url)).toBe('2')
  expect(trace_li.filter(Array.isArray)).toEqual([])
})

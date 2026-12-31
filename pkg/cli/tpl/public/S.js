const cache_map = new Map(),
  CACHE_CONTROL = 'Cache-Control',
  EXPIRY = 'x-expire',
  LOCAL = self.location.origin + '/',
  RETRY_MS_LI = [100, 200, 400],
  CLIENT_ERROR = 400,
  SERVER_ERROR = 500,
  STATUS_LI = [200, 203, 204, 301, 308],
  SKIP_LI = ['no-store', 'only-if-cached', 'force-cache'],
  BYPASS_LI = ['Authorization', 'Range', 'If-None-Match', 'If-Modified-Since'],
  VARY = 'Vary',
  expiresAt = (headers, vary, now) => {
    const control = headers.get(CACHE_CONTROL) ?? ''
    if (
      /(?:^|,)\s*(?:no-store|no-cache|private)\b/i.test(control) ||
      /(?:^|,)\s*(?:\*|cookie|authorization)\s*(?:,|$)/i.test(vary)
    )
      return 0

    const max = control.match(/(?:^|,)\s*max-age\s*=\s*"?(\d+)"?\s*(?:,|$)/i),
      date = Date.parse(headers.get('Date')) || now,
      age = Number(headers.get('Age')) * 1000,
      ttl = max
        ? Number(max[1]) * 1000
        : Date.parse(headers.get('Expires')) - date
    return ttl > 0 ? Math.min(date, now - age) + ttl : 0
  },
  save = async (cache, request, response, now) => {
    const vary = response.headers.get(VARY) ?? '',
      key = new Request(request.url, { headers: request.headers }),
      copy = response.clone()
    // Expiry controls online reuse only. Keep the last good body for outages.
    key.headers.set(EXPIRY, expiresAt(response.headers, vary, now))
    if (!vary.includes('*')) return cache.put(key, copy)

    // Cache.put rejects Vary: *. Preserve named variants on the offline copy.
    const fallback = new Response(copy.body, copy),
      name_li = vary.split(',').filter((name) => name.trim() !== '*')
    if (name_li.length) fallback.headers.set(VARY, name_li.join(','))
    else fallback.headers.delete(VARY)
    return cache.put(key, fallback)
  },
  discard = (response) => response.body?.cancel().catch(console.warn),
  fetchRetry = async (request) => {
    const { signal } = request
    for (let i = 0; ; ++i) {
      signal.throwIfAborted()
      const last = i === RETRY_MS_LI.length
      try {
        // A cacheable 5xx must not satisfy every attempt from the HTTP cache.
        const response = await fetch(
          request,
          i && request.mode !== 'navigate' ? { cache: 'reload' } : undefined
        )
        if (response.status < SERVER_ERROR || last || !self.navigator.onLine)
          return response
        discard(response)
      } catch (err) {
        if (last || signal.aborted || !self.navigator.onLine) throw err
      }
      await new Promise((done) => setTimeout(done, RETRY_MS_LI[i]))
    }
  },
  requestFailed = (request, reason) => {
    const { origin, pathname } = new URL(request.url)
    console.error('[S.js] GET', origin + pathname, reason)
  },
  cacheOpen = (name) => {
    let job = cache_map.get(name)
    if (!job) {
      job = caches.open(name).catch((err) => {
        cache_map.delete(name)
        console.warn(err)
      })
      cache_map.set(name, job)
    }
    return job
  },
  serve = async (event, refresh, opaque) => {
    // Cache matching ignores request mode. Never return opaque data to CORS.
    const { request } = event,
      cache = await cacheOpen(opaque ? 'v1-opaque' : 'v1'),
      key_li =
        refresh || !cache
          ? null
          : await cache.keys(request).catch(console.warn),
      key = key_li?.[0],
      now = cache && Date.now()
    if (key && Number(key.headers.get(EXPIRY)) > now) {
      const hit = await cache.match(request).catch(console.warn)
      if (hit) return hit
    }

    let response
    try {
      response = await fetchRetry(request)
    } catch (err) {
      if (request.signal.aborted) throw err
      const hit = await cache?.match(request).catch(console.warn)
      if (hit) return hit
      requestFailed(request, err.name)
      return Response.error()
    }
    if (response.status >= SERVER_ERROR && cache) {
      const hit = await cache.match(request).catch(console.warn)
      if (hit) {
        discard(response)
        return hit
      }
    }
    if (response.status >= CLIENT_ERROR)
      requestFailed(request, 'HTTP ' + response.status)
    if (!cache) return response

    if (
      !response.redirected &&
      ((opaque && response.type === 'opaque') ||
        STATUS_LI.includes(response.status))
    ) {
      event.waitUntil(save(cache, request, response, now).catch(console.warn))
    } else if (key || refresh) {
      event.waitUntil(cache.delete(request).catch(console.warn))
    }
    return response
  }

self.addEventListener('activate', (event) =>
  event.waitUntil(self.clients.claim())
)
self.addEventListener('fetch', (event) => {
  const { method, url, cache, headers, mode, credentials } = event.request
  if (
    method !== 'GET' ||
    url.split('?', 1)[0] === LOCAL + 'B.js' ||
    SKIP_LI.includes(cache) ||
    BYPASS_LI.some((name) => headers.has(name))
  )
    return
  const cross_origin = !url.startsWith(LOCAL)
  if (cross_origin && (credentials === 'include' || !/^https?:/.test(url)))
    return

  const control = headers.get(CACHE_CONTROL)
  if (control && /\bno-store\b/i.test(control)) return
  const opaque = cross_origin && mode === 'no-cors',
    refresh =
      opaque || cache !== 'default' || control !== null || headers.has('Pragma')
  event.respondWith(serve(event, refresh, opaque))
})

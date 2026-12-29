// Lightweight streaming dev reverse proxy preserving cookies and binary payloads.
const FORWARD_HEADER_LI = [
    'host',
    'cookie',
    'content-type',
    'content-length',
    'x-captcha-token',
    'accept',
    'origin',
    'user-agent',
    'accept-language',
    'x-tz'
  ],
  bodyRead = async (req) => {
    if (req.method === 'GET' || req.method === 'HEAD') return undefined
    const chunk_li = []
    for await (const chunk of req) chunk_li.push(chunk)
    return chunk_li.length ? Buffer.concat(chunk_li) : undefined
  },
  devProxyCreate = (target_origin) => {
    const base = String(target_origin ?? '')
      .trim()
      .replace(/\/+$/, '')
    if (!base) return null
    return async (req, res) => {
      const url = base + (req.url || '/'),
        headers = new Headers()
      for (const name of FORWARD_HEADER_LI) {
        const val = req.headers[name]
        if (typeof val === 'string') headers.set(name, val)
        else if (Array.isArray(val) && val.length)
          headers.set(name, val.join(', '))
      }
      const body = await bodyRead(req),
        upstream = await fetch(url, {
          method: req.method,
          headers,
          body,
          redirect: 'manual'
        }),
        out_headers = {}
      upstream.headers.forEach((val, key) => {
        if (
          key === 'set-cookie' ||
          key === 'content-encoding' ||
          key === 'transfer-encoding'
        )
          return
        out_headers[key] = val
      })
      const cookie_li = upstream.headers.getSetCookie?.() ?? []
      if (cookie_li.length) out_headers['set-cookie'] = cookie_li
      const data = Buffer.from(await upstream.arrayBuffer())
      out_headers['content-length'] = String(data.length)
      res.writeHead(upstream.status, out_headers)
      res.end(data)
    }
  }

export default devProxyCreate

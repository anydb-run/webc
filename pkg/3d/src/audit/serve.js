import { statSync } from 'node:fs'
import { resolve, sep } from 'node:path'
import { PROBE } from './probe.js'

// Inject before the first script so async GPU errors survive until inspection.
export default (root) => {
  const base = resolve(root)
  if (!statSync(base, { throwIfNoEntry: false })?.isDirectory())
    throw Error('Audit directory not found: ' + base)
  const srv = Bun.serve({
    port: 0,
    hostname: '127.0.0.1',
    async fetch(req) {
      const rel = decodeURIComponent(new URL(req.url).pathname)
          .replace(/^\/+/, '')
          .replace(/\/+$/, ''),
        cand_li = [
          rel ? resolve(base, rel) : resolve(base, 'index.html'),
          ...(rel ? [resolve(base, rel, 'index.html')] : []),
          ...(rel && !rel.endsWith('.html')
            ? [resolve(base, rel + '.html')]
            : [])
        ],
        file = cand_li.find(
          (p) =>
            p.startsWith(base + sep) &&
            statSync(p, { throwIfNoEntry: false })?.isFile()
        )
      if (!file) return new Response('Not found', { status: 404 })
      const asset = Bun.file(file)
      if (!file.endsWith('.html')) return new Response(asset)
      const html = (await asset.text()).replace(
        /<head\b[^>]*>/i,
        (tag) => tag + PROBE
      )
      return new Response(html, {
        headers: {
          'content-type': 'text/html;charset=utf-8',
          'cache-control': 'no-store'
        }
      })
    }
  })
  return {
    url: 'http://127.0.0.1:' + srv.port,
    [Symbol.dispose]: () => srv.stop(true)
  }
}

import { existsSync, statSync } from 'node:fs'
import { extname, join, resolve } from 'node:path'
import { isPathIn } from '@webc.site/compile/fs.js'
import { ASSET_MIME_LI } from './asset.js'
import { MIME_MAP } from './const.js'
import { slashRedirect } from './url.js'

// Local preview HTTP server supporting both HTML routes and extensionless flat-hash CDN assets via MIME lookup
export default (out_dir, cdn_dir, cdn_pfx, mime_map, host, port) =>
  Bun.serve({
    hostname: host,
    port,
    fetch: (req) => {
      const url = new URL(req.url),
        redirect = slashRedirect(url)
      if (redirect) return redirect
      const pathname = decodeURIComponent(url.pathname)

      // Serve flat-hash CDN assets when prefix is local (e.g. /a/)
      if (cdn_pfx.startsWith('/') && pathname.startsWith(cdn_pfx) && cdn_dir) {
        const key = pathname.slice(cdn_pfx.length)
        if (key && !key.includes('/') && !key.includes('..')) {
          const fp = resolve(cdn_dir, key)
          if (
            isPathIn(cdn_dir, fp) &&
            existsSync(fp) &&
            !statSync(fp).isDirectory()
          ) {
            const kind = mime_map.get(key),
              type = kind
                ? ASSET_MIME_LI[kind]
                : (MIME_MAP[extname(fp)] ?? 'application/octet-stream')
            return new Response(Bun.file(fp), {
              headers: {
                'Content-Type': type,
                'Cache-Control': 'public, max-age=31536000, immutable'
              }
            })
          }
        }
      }

      const rel = pathname.replace(/^\/+/, ''),
        cand_li = [
          rel ? resolve(out_dir, rel) : resolve(out_dir, 'index.html'),
          resolve(out_dir, rel, 'index.html'),
          ...(rel && !rel.endsWith('.html')
            ? [resolve(out_dir, rel + '.html')]
            : [])
        ]

      for (const cand of cand_li) {
        if (!isPathIn(out_dir, cand)) continue
        if (existsSync(cand) && !statSync(cand).isDirectory()) {
          const type = MIME_MAP[extname(cand)] ?? 'application/octet-stream'
          return new Response(Bun.file(cand), {
            headers: { 'Content-Type': type }
          })
        }
      }

      const page_404 = join(out_dir, '404.html')
      if (existsSync(page_404)) {
        return new Response(Bun.file(page_404), {
          status: 404,
          headers: { 'Content-Type': MIME_MAP['.html'] }
        })
      }
      return new Response('Not Found', { status: 404 })
    }
  })

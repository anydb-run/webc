import { extname } from 'node:path'
import { ASSET_MIME_LI } from './asset.js'
import { BOOT_KEY, MIME_MAP } from './const.js'
import { hrefOf, slashRedirect } from './url.js'

export const pageKey = (lang, out) =>
    hrefOf(lang, out).slice(1) || 'index.html',
  put = (
    files,
    key,
    data,
    type = MIME_MAP[extname(key)] ||
      Bun.file(key).type ||
      'application/octet-stream',
    digest
  ) => {
    key = key.replace(/^\/+/, '')
    if (
      !key ||
      files.has(key) ||
      key.split('/').some((p) => !p || p === '.' || p === '..')
    )
      throw Error('Invalid or duplicate object: ' + key)
    const bytes = Buffer.isBuffer(data) ? data : Buffer.from(data)
    files.set(
      key,
      digest ? [bytes, type, digest.toString('base64')] : [bytes, type]
    )
  },
  memoryEmit = (assets, prefix, customEmit) => {
    const save = (buf, kind, key, digest) => {
      const object = key.startsWith(prefix) ? key.slice(prefix.length) : key
      if (/^https?:/.test(object)) throw Error('Asset outside S3 prefix')
      put(assets, object, buf, ASSET_MIME_LI[kind], digest)
      return key
    }
    return customEmit
      ? async (buf, kind, ext, hash) =>
          save(buf, kind, await customEmit(buf, kind, ext, hash))
      : (buf, kind, ext, hash, digest) => save(buf, kind, hash + ext, digest)
  },
  previewMemory = ([assets, pages], prefix, hostname, port) =>
    Bun.serve({
      hostname,
      port,
      fetch(req) {
        const url = new URL(req.url),
          redirect = slashRedirect(url)
        if (redirect) return redirect
        const path = decodeURIComponent(url.pathname),
          key = path.replace(/^\/+/, '') || 'index.html',
          row =
            prefix.startsWith('/') && path.startsWith(prefix)
              ? (assets.get(path.slice(prefix.length)) ?? pages.get(key))
              : pages.get(key),
          [bytes, type] = row ?? pages.get('404.html')
        return new Response(bytes, {
          status: row ? 200 : 404,
          headers: {
            'Content-Type': type,
            ...(key === BOOT_KEY ? { 'Cache-Control': 'no-store' } : {})
          }
        })
      }
    })

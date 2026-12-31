import { createHash } from 'node:crypto'
import { join } from 'node:path'
import write from '@3-/write'
import { isBuf } from '@webc.site/compile/type.js'
import { MIME_MAP } from './const.js'

const KEY_BYTES = 9,
  // A NUL separates the MIME header from arbitrary asset bytes.
  assetHash = (mime, buf) =>
    createHash('sha3-256')
      .update(mime + '\0')
      .update(buf)
      .digest()

// Numeric asset kind constants and lookup tables
export const ASSET_JS = 1,
  ASSET_CSS = 2,
  ASSET_JSON = 3,
  ASSET_FONT = 4,
  ASSET_SVG = 5,
  ASSET_PNG = 6,
  ASSET_BIN = 7,
  ASSET_MD = 8

const ASSET_NAME_LI = [
    '',
    'js',
    'css',
    'json',
    'woff2',
    'svg',
    'png',
    'bin',
    'md'
  ],
  // Normalize suffix string ('' for extensionless, or leading dot)
  suffixNorm = (val) => {
    if (!val) return ''
    return val.startsWith('.') ? val : '.' + val
  }

export const ASSET_EXT_LI = ASSET_NAME_LI.map((name, kind) =>
    name && kind !== ASSET_BIN ? '.' + name : ''
  ),
  ASSET_MIME_LI = ASSET_EXT_LI.map((ext, kind) =>
    kind === ASSET_BIN ? 'application/octet-stream' : ext && MIME_MAP[ext]
  ),
  extResolve = (kind, suffix = {}) =>
    kind === ASSET_MD
      ? ASSET_EXT_LI[kind]
      : suffixNorm(
          suffix[ASSET_NAME_LI[kind]] ?? suffix.all ?? ASSET_EXT_LI[kind]
        ),
  // Retain the real file type for Rspack even if multiple MIME types share a suffix.
  bundleExt = (kind, suffix) => {
    const ext = extResolve(kind, suffix),
      native = ASSET_EXT_LI[kind]
    return ext === native ? ext : ext + '.__webc_hash__' + native
  },
  diskEmitMake = (out_dir, mime_map) => (buf, kind, ext, hash_key) => {
    const name = hash_key + ext
    write(join(out_dir, name), buf)
    mime_map?.set(name, kind)
    return name
  },
  // The built-in memory and disk writers are synchronous. Only user callbacks queue.
  emitLimit = (writeAsset, concurrency) => {
    if (!Number.isSafeInteger(concurrency) || concurrency < 1)
      throw Error('Asset concurrency must be a positive integer')
    const queue_li = []
    let active = 0,
      head = 0
    return async (buf, kind, ext, hash) => {
      if (active < concurrency) ++active
      else await new Promise((resolve) => queue_li.push(resolve))
      try {
        return await writeAsset(buf, kind, ext, hash)
      } finally {
        if (head === queue_li.length) --active
        else {
          const resume = queue_li[head]
          queue_li[head] = undefined
          if (++head === queue_li.length) head = queue_li.length = 0
          resume()
        }
      }
    }
  },
  emitNew = (save, suffix) => {
    const cache = new Map(),
      ext_li = ASSET_NAME_LI.map((_, kind) => extResolve(kind, suffix))
    let reused = 0
    const emit = (input, kind) => {
      const buf = isBuf(input) ? input : Buffer.from(input),
        ext = ext_li[kind],
        digest = assetHash(ASSET_MIME_LI[kind], buf),
        hash = digest.toString('base64url', 0, KEY_BYTES),
        key = hash + ext
      if (cache.has(key)) {
        ++reused
        return cache.get(key)
      }
      const result = save(buf, kind, ext, hash, digest)
      cache.set(key, result)
      return result
    }
    return [emit, () => [cache.size, reused]]
  }

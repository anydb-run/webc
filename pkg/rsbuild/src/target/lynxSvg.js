import { existsSync, readFileSync, statSync } from 'node:fs'
import { Resvg } from '@resvg/resvg-js'

const CACHE = new Map(),
  PNG_WIDTH = 128,
  RESVG_OPTS = { font: { loadSystemFonts: false } }

// Rasterize local SVG icon to PNG data URI for Lynx Clay compatibility
export default (svg_path) => {
  if (!svg_path || !existsSync(svg_path)) return ''
  const key = svg_path + ':' + statSync(svg_path).mtimeMs,
    cached = CACHE.get(key)
  if (cached) return cached

  const buf = readFileSync(svg_path),
    probe = new Resvg(buf, RESVG_OPTS),
    { width, height } = probe
  if (!width || !height) return ''

  const keep_size = (height * PNG_WIDTH) / width < 1,
    img = (
      keep_size
        ? probe
        : new Resvg(buf, {
            ...RESVG_OPTS,
            fitTo: { mode: 'width', value: PNG_WIDTH }
          })
    ).render(),
    uri = 'data:image/png;base64,' + Buffer.from(img.asPng()).toString('base64')
  CACHE.set(key, uri)
  return uri
}

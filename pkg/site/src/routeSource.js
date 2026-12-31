import { posix, resolve } from 'node:path'
import { posNorm } from '@webc.site/compile/fs.js'

const NAME = '{name}',
  PATH = '{path}',
  LANG = '{lang}',
  segments = (src) => posix.normalize(posNorm(src)).split('/').filter(Boolean),
  dynamic = (part) => part.includes('{'),
  // Only {path} can span multiple segments. Its width follows from the input length.
  matcher = (pattern_li) => {
    const path_idx = pattern_li.findIndex((part) => part.includes(PATH)),
      part_li = pattern_li.map((part, idx) => {
        const token = idx === path_idx ? PATH : NAME,
          start = part.indexOf(token)
        if (start < 0) return part
        return [
          token === PATH ? 'path' : 'name',
          part.slice(0, start),
          part.slice(start + token.length)
        ]
      })
    return (rel) => {
      const actual_li = rel.split('/'),
        extra = actual_li.length - part_li.length
      if (extra < 0 || (extra && path_idx < 0)) return
      const vars = {}
      for (let i = 0, j = 0; i < part_li.length; ++i, ++j) {
        const part = part_li[i]
        if (typeof part === 'string') {
          if (part !== actual_li[j]) return
          continue
        }
        const [key, prefix, suffix] = part,
          end = i === path_idx ? j + extra : j
        if (
          !actual_li[j].startsWith(prefix) ||
          !actual_li[end].endsWith(suffix)
        )
          return
        const raw =
          j === end ? actual_li[j] : actual_li.slice(j, end + 1).join('/')
        if (raw.length <= prefix.length + suffix.length) return
        vars[key] = raw.slice(prefix.length, raw.length - suffix.length)
        j = end
      }
      return vars
    }
  }

export const langRoot = (site_dir, src) => {
    if (!src.includes(LANG)) return
    const parts = segments(src),
      idx = parts.findIndex(dynamic)
    if (idx > 0 && parts[idx] === LANG)
      return resolve(site_dir, ...parts.slice(0, idx))
  },
  sourceRoot = (site_dir, src) => {
    const parts = segments(src),
      idx = parts.findIndex(dynamic)
    // For a literal source, watch its directory across file replacements.
    return resolve(site_dir, ...parts.slice(0, idx))
  },
  sourcePattern = (site_dir, src, from) => {
    const parts = segments(src.replaceAll(LANG, from)),
      idx = parts.findIndex((s) => s.includes(NAME) || s.includes(PATH)),
      root = resolve(site_dir, ...(idx < 0 ? parts : parts.slice(0, idx)))
    return [root, idx < 0 ? '' : parts.slice(idx).join('/'), matcher(parts)]
  }

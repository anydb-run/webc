import { hrefOf, outNorm } from '../url.js'
import { FLAG_MATH, VIEW_404 } from '../proto.js'

const outOf = (pathname) => outNorm(decodeURIComponent(pathname)),
  localizedOut = (pathname) => {
    const start = pathname.indexOf('/', 1)
    return start < 0 ? 'index' : outOf(pathname.slice(start + 1))
  }

export const routeParse = (lang_idx, current, pathname, hash) => {
    const lang = pathname.split('/', 2)[1]
    if (lang_idx.has(lang))
      return [lang, localizedOut(pathname), hash, pathname]
    const out = outOf(pathname)
    return [current, out, hash, hrefOf(current, out)]
  },
  initialRoute = (pathname, route_idx, boot_li, missing, math) => {
    if (missing) return ['404', VIEW_404, 0, '']
    const out = localizedOut(pathname),
      idx = route_idx.get(out)
    if (idx === undefined) return ['404', VIEW_404, 0, '']
    const [view, flags, name = ''] = boot_li[idx]
    return [out, view, flags | (math ? FLAG_MATH : 0), name]
  }

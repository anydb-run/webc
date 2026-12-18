import { findTagClose } from './char.js'
import {
  LF,
  BANG,
  DOLLAR,
  STAR,
  LT,
  GT,
  LBRACKET,
  BACKSLASH,
  UNDER,
  TICK,
  TILDE,
  runEnd,
  isAlnum,
  isAsciiPunct,
  isDigit,
  skipWs,
  isAlpha,
  isWs
} from '../scan/_.js'
import {
  N_BR,
  N_IMG,
  N_INLINE_CODE,
  N_LINK,
  N_MATH_INLINE,
  N_RAW_HTML,
  N_TEXT
} from './const.js'
import { encodeUrlAttr, safeHtml, safeUrl } from './safe.js'
import { compact, emphasis, pushText } from './emphasis.js'
import { codeClose, linkScan } from './span.js'

const trimCodeSpan = (raw) => {
    if (raw.length < 2) return raw
    if (raw[0] === ' ' && raw.at(-1) === ' ') {
      for (let i = 0; i < raw.length; ++i) {
        if (raw[i] !== ' ') return raw.slice(1, -1)
      }
    }
    return raw
  },
  // Find inline $...$ closing delimiter without currency false positives
  findMathClose = (src, from) => {
    const len = src.length
    if (from >= len) return -1
    const first_cc = src.charCodeAt(from)
    if (isWs(first_cc) || first_cc === DOLLAR) return -1
    for (let i = from; i < len; ++i) {
      const cc = src.charCodeAt(i)
      if (cc === BACKSLASH) {
        ++i
        continue
      }
      if (cc === LF) return -1
      if (cc === DOLLAR) {
        const prev_cc = src.charCodeAt(i - 1),
          next_cc = src.charCodeAt(i + 1)
        if (isWs(prev_cc)) return -1
        if (i + 1 < len && (next_cc === DOLLAR || isDigit(next_cc))) return -1
        return i
      }
    }
    return -1
  },
  isAsciiEmail = (body) => {
    const at = body.indexOf('@')
    if (at <= 0 || at >= body.length - 1) return false
    for (let i = 0; i < body.length; ++i) {
      const cc = body.charCodeAt(i)
      if (cc <= 32 || cc > 126 || cc === LT || cc === GT) return false
    }
    const domain = body.slice(at + 1)
    return (
      domain.includes('.') && !domain.startsWith('.') && !domain.endsWith('.')
    )
  },
  parseAutolink = (src, lt_idx) => {
    let gt = lt_idx + 1
    for (; gt < src.length; ++gt) {
      const cc = src.charCodeAt(gt)
      if (cc === GT) break
      if (cc === LT || cc === LF || cc === 32) return null
    }
    if (gt === src.length || gt === lt_idx + 1) return null
    const inner = src.slice(lt_idx + 1, gt)

    const colon = inner.indexOf(':')
    if (colon >= 2 && colon <= 32) {
      let ok_scheme = isAlpha(inner.charCodeAt(0))
      for (let i = 1; ok_scheme && i < colon; ++i) {
        const cc = inner.charCodeAt(i)
        if (!isAlnum(cc) && cc !== 43 && cc !== 45 && cc !== 46) {
          ok_scheme = false
        }
      }
      if (ok_scheme) {
        const href = safeUrl(inner)
        return {
          end: gt + 1,
          node: [N_LINK, encodeUrlAttr(href), [[N_TEXT, inner]], '']
        }
      }
    }
    if (isAsciiEmail(inner)) {
      return {
        end: gt + 1,
        node: [N_LINK, 'mailto:' + inner, [[N_TEXT, inner]], '']
      }
    }
    return null
  },
  findHtmlEnd = (src, lt_idx) => {
    if (src.startsWith('<!--', lt_idx)) {
      const c = src.indexOf('-->', lt_idx + 4)
      return c === -1 ? -1 : c + 3
    }
    const next_cc = src.charCodeAt(lt_idx + 1),
      is_close = next_cc === 47,
      name_pos = is_close ? lt_idx + 2 : lt_idx + 1
    if (!isAlpha(src.charCodeAt(name_pos))) return -1
    let name_end = name_pos
    while (
      name_end < src.length &&
      (isAlnum(src.charCodeAt(name_end)) || src.charCodeAt(name_end) === 45)
    ) {
      ++name_end
    }
    const after_name = src.charCodeAt(name_end)
    if (after_name !== GT && after_name !== 47 && !isWs(after_name)) {
      return -1
    }
    if (is_close) {
      const k = skipWs(src, name_end)
      return src.charCodeAt(k) === GT ? k + 1 : -1
    }
    const end = findTagClose(src, name_end, LT)
    return end < 0 ? -1 : end + 1
  }

// Leave literal runs in the source until a recognized token ends the run.
const syntaxStart = (src, i) => {
    while (i < src.length) {
      switch (src.charCodeAt(i)) {
        case LF:
        case BANG:
        case DOLLAR:
        case STAR:
        case LT:
        case LBRACKET:
        case BACKSLASH:
        case UNDER:
        case TICK:
        case TILDE:
          return i
      }
      ++i
    }
    return i
  },
  scan = (src, i, ctx) => {
    const nodes = []
    let mark,
      link,
      start = 0
    while (i < src.length) {
      const cc = src.charCodeAt(i)
      let end, node
      switch (cc) {
        case BACKSLASH: {
          const next = src.charCodeAt(i + 1)
          if (next === LF) {
            node = [N_BR, true]
            end = skipWs(src, i + 2)
            break
          }
          if (isAsciiPunct(next)) {
            if (start < i) pushText(nodes, src.slice(start, i))
            start = ++i
          }
          ++i
          continue
        }
        case LF:
          node = [
            N_BR,
            src.charCodeAt(i - 2) === 32 && src.charCodeAt(i - 1) === 32
          ]
          end = skipWs(src, i + 1)
          break
        case TICK: {
          const after = runEnd(src, i, TICK),
            run = after - i,
            close = codeClose(src, after, run)
          if (close < 0) {
            i = after
            continue
          }
          node = [N_INLINE_CODE, trimCodeSpan(src.slice(after, close))]
          end = close + run
          break
        }
        case DOLLAR: {
          const close = findMathClose(src, i + 1)
          if (close < 0) {
            ++i
            continue
          }
          ctx.has_math = true
          node = [N_MATH_INLINE, src.slice(i + 1, close)]
          end = close + 1
          break
        }
        case BANG:
        case LBRACKET: {
          const image = cc === BANG
          if (image && src.charCodeAt(i + 1) !== LBRACKET) {
            ++i
            continue
          }
          link ??= linkScan(src, ctx.ref_map)
          const dest = link(image ? i + 1 : i)
          if (!dest) {
            i += image ? 2 : 1
            continue
          }
          const [after, url, title, label] = dest,
            safe = safeUrl(url)
          if (image) {
            node = safe
              ? [N_IMG, encodeUrlAttr(safe), label, title]
              : [N_TEXT, label]
          } else {
            node = [
              N_LINK,
              safe ? encodeUrlAttr(safe) : '',
              parseInlines(label, ctx),
              title
            ]
          }
          end = after
          break
        }
        case LT: {
          const auto = parseAutolink(src, i)
          if (auto) {
            node = auto.node
            end = auto.end
            break
          }
          end = findHtmlEnd(src, i)
          if (end < 0) {
            ++i
            continue
          }
          const cleaned = safeHtml(src.slice(i, end))
          if (cleaned) node = [N_RAW_HTML, cleaned]
          break
        }
        case STAR:
        case UNDER:
        case TILDE:
          end = runEnd(src, i, cc)
          if (cc === TILDE && end - i !== 2) {
            i = end
            continue
          }
          if (start < i) pushText(nodes, src.slice(start, i))
          mark ??= emphasis(nodes)
          mark(src, i, end, cc)
          start = i = end
          continue
        default:
          i = syntaxStart(src, i + 1)
          continue
      }
      if (start < i) pushText(nodes, src.slice(start, i))
      if (node) {
        if (node[0] === N_TEXT) pushText(nodes, node[1])
        else nodes.push(node)
      }
      start = i = end
    }
    if (start < i) pushText(nodes, src.slice(start, i))
    return mark ? compact(nodes) : nodes
  }

export const parseInlines = (src, ctx) => {
  const i = syntaxStart(src, 0)
  if (i === src.length) return i ? [[N_TEXT, src]] : []
  return scan(src, i, ctx)
}

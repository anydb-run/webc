import {
  isAlnum,
  isAsciiPunct,
  isDigit,
  isHorizWs,
  isAlpha,
  isWs
} from './char.js'
import {
  N_BR,
  N_DEL,
  N_EM,
  N_IMG,
  N_INLINE_CODE,
  N_LINK,
  N_MATH_INLINE,
  N_RAW_HTML,
  N_STRONG,
  N_TEXT
} from './const.js'
import { encodeUrlAttr, safeHtml, safeUrl } from './safe.js'

const isWordLike = (cc) => isAlnum(cc) || cc > 127,
  // Check CommonMark left/right flanking rules using char codes
  flankCheck = (src, start, end, marker_cc) => {
    const prev_cc = start > 0 ? src.charCodeAt(start - 1) : 32,
      next_cc = end < src.length ? src.charCodeAt(end) : 32,
      prev_ws = start === 0 || isWs(prev_cc),
      next_ws = end >= src.length || isWs(next_cc),
      prev_punct = !prev_ws && isAsciiPunct(prev_cc),
      next_punct = !next_ws && isAsciiPunct(next_cc),
      left = !next_ws && (!next_punct || prev_ws || prev_punct),
      right = !prev_ws && (!prev_punct || next_ws || next_punct)

    if (marker_cc === 95) {
      return {
        can_open: left && (!right || prev_punct),
        can_close: right && (!left || next_punct),
        prev_word: isWordLike(prev_cc),
        next_word: isWordLike(next_cc)
      }
    }
    return { can_open: left, can_close: right }
  },
  // Find matching closing backtick run of exact length
  findCodeClose = (src, from, tick_len) => {
    let i = from
    const len = src.length
    while (i < len) {
      if (src.charCodeAt(i) === 96) {
        let run = 1
        while (i + run < len && src.charCodeAt(i + run) === 96) ++run
        if (run === tick_len) return i
        i += run
      } else {
        ++i
      }
    }
    return -1
  },
  trimCodeSpan = (raw) => {
    if (raw.length < 2) return raw
    if (raw[0] === ' ' && raw[raw.length - 1] === ' ') {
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
    if (isWs(first_cc) || first_cc === 36) return -1
    for (let i = from; i < len; ++i) {
      const cc = src.charCodeAt(i)
      if (cc === 92) {
        ++i
        continue
      }
      if (cc === 10) return -1
      if (cc === 36) {
        if (i === from) return -1
        const prev_cc = src.charCodeAt(i - 1),
          next_cc = src.charCodeAt(i + 1)
        if (isWs(prev_cc)) return -1
        if (i + 1 < len && (next_cc === 36 || isDigit(next_cc))) return -1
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
      if (cc <= 32 || cc > 126 || cc === 60 || cc === 62) return false
    }
    const domain = body.slice(at + 1)
    return (
      domain.includes('.') && !domain.startsWith('.') && !domain.endsWith('.')
    )
  },
  parseAutolink = (src, lt_idx) => {
    const gt = src.indexOf('>', lt_idx + 1)
    if (gt === -1) return null
    const inner = src.slice(lt_idx + 1, gt)
    if (!inner || inner.includes('\n') || inner.includes('<')) return null
    if (inner.includes(' ')) return null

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
    if (after_name !== 62 && after_name !== 47 && !isWs(after_name)) {
      return -1
    }
    if (is_close) {
      let k = name_end
      while (k < src.length && isHorizWs(src.charCodeAt(k))) ++k
      return src.charCodeAt(k) === 62 ? k + 1 : -1
    }
    let quote = 0
    for (let i = name_end; i < src.length; ++i) {
      const cc = src.charCodeAt(i)
      if (quote) {
        if (cc === quote) quote = 0
      } else if (cc === 34 || cc === 39) {
        quote = cc
      } else if (cc === 60) {
        return -1
      } else if (cc === 62) {
        return i + 1
      }
    }
    return -1
  },
  // Parse inline destination + optional title inside (...) after ]
  parseParenDest = (src, paren_idx) => {
    if (src.charCodeAt(paren_idx) !== 40) return null
    let i = paren_idx + 1
    const len = src.length
    while (i < len && isWs(src.charCodeAt(i))) ++i
    let url = '',
      title = ''
    if (i < len && src.charCodeAt(i) === 60) {
      ++i
      const start = i
      while (i < len && src.charCodeAt(i) !== 62 && src.charCodeAt(i) !== 10) {
        if (src.charCodeAt(i) === 92 && i + 1 < len) ++i
        ++i
      }
      if (i >= len || src.charCodeAt(i) !== 62) return null
      url = src.slice(start, i)
      ++i
    } else {
      let depth = 0
      const start = i
      while (i < len) {
        const cc = src.charCodeAt(i)
        if (cc === 92 && i + 1 < len) {
          i += 2
          continue
        }
        if (cc === 40) ++depth
        else if (cc === 41) {
          if (depth === 0) break
          --depth
        } else if (isWs(cc)) {
          break
        }
        ++i
      }
      url = src.slice(start, i)
    }

    while (i < len && isWs(src.charCodeAt(i))) ++i
    if (i < len && src.charCodeAt(i) !== 41) {
      const q = src.charCodeAt(i)
      if (q !== 34 && q !== 39 && q !== 40) return null
      const close_q = q === 40 ? 41 : q
      ++i
      const t_start = i
      while (i < len && src.charCodeAt(i) !== close_q) {
        if (src.charCodeAt(i) === 92 && i + 1 < len) ++i
        ++i
      }
      if (i >= len) return null
      title = src.slice(t_start, i)
      ++i
      while (i < len && isWs(src.charCodeAt(i))) ++i
    }
    if (i >= len || src.charCodeAt(i) !== 41) return null
    return { url, title, end: i + 1 }
  },
  // Find matching ] from opening [, skipping code spans and escapes
  findBracketClose = (src, open_idx) => {
    let depth = 1,
      i = open_idx + 1
    const len = src.length
    while (i < len) {
      const cc = src.charCodeAt(i)
      if (cc === 92 && i + 1 < len) {
        i += 2
        continue
      }
      if (cc === 96) {
        let run = 1
        while (i + run < len && src.charCodeAt(i + run) === 96) ++run
        const c = findCodeClose(src, i + run, run)
        if (c !== -1) {
          i = c + run
          continue
        }
        i += run
        continue
      }
      if (cc === 91) ++depth
      else if (cc === 93) {
        --depth
        if (depth === 0) return i
      }
      ++i
    }
    return -1
  },
  resolveDelims = (tok_li) => {
    // Pair delimiters from left to right using stack of unmatched openers
    const open_li = []
    for (let idx = 0; idx < tok_li.length; ++idx) {
      const tok = tok_li[idx]
      if (!tok || tok.kind !== 'delim' || !tok.can_close || tok.len <= 0) {
        if (tok?.kind === 'delim' && tok.can_open && tok.len > 0) {
          open_li.push(idx)
        }
        continue
      }
      let oi = open_li.length - 1
      while (oi >= 0) {
        const open_idx = open_li[oi],
          opener = tok_li[open_idx]
        if (opener.cc === tok.cc && opener.len > 0) {
          if (
            (opener.can_close || tok.can_open) &&
            (opener.orig_len + tok.orig_len) % 3 === 0 &&
            (opener.orig_len % 3 !== 0 || tok.orig_len % 3 !== 0)
          ) {
            --oi
            continue
          }
          if (tok.cc === 126 && (opener.len < 2 || tok.len < 2)) {
            --oi
            continue
          }
          const take =
              tok.cc === 126 ? 2 : opener.len >= 2 && tok.len >= 2 ? 2 : 1,
            tag_type = tok.cc === 126 ? N_DEL : take === 2 ? N_STRONG : N_EM
          opener.len -= take
          tok.len -= take
          const inner_li = tok_li.slice(open_idx + 1, idx)
          // Clear inner unused openers from stack
          while (open_li.length > oi + 1) open_li.pop()
          const node = [tag_type, finalizeNodes(inner_li)]
          tok_li.splice(open_idx + 1, idx - open_idx - 1, {
            kind: 'node',
            node
          })
          idx = open_idx + 1
          if (opener.len === 0) open_li.splice(oi, 1)
          if (tok.len === 0) break
          oi = open_li.length - 1
          continue
        }
        --oi
      }
      if (tok.len > 0 && tok.can_open) open_li.push(idx)
    }
    return finalizeNodes(tok_li)
  },
  finalizeNodes = (tok_li) => {
    const out_li = []
    for (const tok of tok_li) {
      if (!tok) continue
      if (tok.kind === 'node') {
        const last = out_li[out_li.length - 1]
        if (last && last[0] === N_TEXT && tok.node[0] === N_TEXT) {
          last[1] += tok.node[1]
        } else {
          out_li.push(tok.node)
        }
      } else if (tok.kind === 'delim' && tok.len > 0) {
        const ch = String.fromCharCode(tok.cc).repeat(tok.len),
          last = out_li[out_li.length - 1]
        if (last && last[0] === N_TEXT) last[1] += ch
        else out_li.push([N_TEXT, ch])
      }
    }
    return out_li
  },
  pushText = (tok_li, txt) => {
    if (!txt) return
    const last = tok_li[tok_li.length - 1]
    if (last && last.kind === 'node' && last.node[0] === N_TEXT) {
      last.node[1] += txt
    } else {
      tok_li.push({ kind: 'node', node: [N_TEXT, txt] })
    }
  }

// Parse inline markdown string into inline AST nodes (zero regex)
export const parseInlines = (
  src,
  ref_map = null,
  ctx = { has_math: false }
) => {
  const tok_li = [],
    len = src.length
  let i = 0

  while (i < len) {
    const cc = src.charCodeAt(i)

    // Backslash escape or hard line break
    if (cc === 92 && i + 1 < len) {
      const next = src.charCodeAt(i + 1)
      if (next === 10) {
        tok_li.push({ kind: 'node', node: [N_BR, true] })
        i += 2
        while (i < len && isHorizWs(src.charCodeAt(i))) ++i
        continue
      }
      if (isAsciiPunct(next)) {
        pushText(tok_li, src[i + 1])
        i += 2
        continue
      }
    }

    // Soft or double-space hard newline
    if (cc === 10) {
      let sp = i - 1,
        spaces = 0
      while (sp >= 0 && src.charCodeAt(sp) === 32) {
        ++spaces
        --sp
      }
      tok_li.push({ kind: 'node', node: [N_BR, spaces >= 2] })
      ++i
      while (i < len && isHorizWs(src.charCodeAt(i))) ++i
      continue
    }

    // Inline code span
    if (cc === 96) {
      let run = 1
      while (i + run < len && src.charCodeAt(i + run) === 96) ++run
      const close = findCodeClose(src, i + run, run)
      if (close !== -1) {
        tok_li.push({
          kind: 'node',
          node: [N_INLINE_CODE, trimCodeSpan(src.slice(i + run, close))]
        })
        i = close + run
      } else {
        pushText(tok_li, src.slice(i, i + run))
        i += run
      }
      continue
    }

    // Inline math $...$
    if (cc === 36) {
      if (src.charCodeAt(i + 1) !== 36) {
        const close = findMathClose(src, i + 1)
        if (close !== -1) {
          ctx.has_math = true
          tok_li.push({
            kind: 'node',
            node: [N_MATH_INLINE, src.slice(i + 1, close)]
          })
          i = close + 1
          continue
        }
      }
      pushText(tok_li, '$')
      ++i
      continue
    }

    // Image ![alt](url) or Link [text](url) / [text][ref]
    if (cc === 33 && src.charCodeAt(i + 1) === 91) {
      const close = findBracketClose(src, i + 1)
      if (close !== -1) {
        const alt = src.slice(i + 2, close),
          paren = parseParenDest(src, close + 1)
        let dest = paren
        if (!dest && ref_map) {
          const ref_end =
            src.charCodeAt(close + 1) === 91
              ? findBracketClose(src, close + 1)
              : -1
          const key = (ref_end !== -1 ? src.slice(close + 2, ref_end) : alt)
              .trim()
              .toLowerCase(),
            found = ref_map.get(key)
          if (found) {
            dest = {
              url: found.url,
              title: found.title,
              end: ref_end !== -1 ? ref_end + 1 : close + 1
            }
          }
        }
        if (dest) {
          const safe = safeUrl(dest.url)
          if (safe) {
            tok_li.push({
              kind: 'node',
              node: [N_IMG, encodeUrlAttr(safe), alt, dest.title || '']
            })
          } else {
            pushText(tok_li, alt)
          }
          i = dest.end
          continue
        }
      }
    }

    if (cc === 91) {
      const close = findBracketClose(src, i)
      if (close !== -1) {
        const label_raw = src.slice(i + 1, close),
          paren = parseParenDest(src, close + 1)
        let dest = paren
        if (!dest && ref_map) {
          const ref_end =
            src.charCodeAt(close + 1) === 91
              ? findBracketClose(src, close + 1)
              : -1
          const key = (
              ref_end !== -1 && ref_end > close + 2
                ? src.slice(close + 2, ref_end)
                : label_raw
            )
              .trim()
              .toLowerCase(),
            found = ref_map.get(key)
          if (found) {
            dest = {
              url: found.url,
              title: found.title,
              end: ref_end !== -1 ? ref_end + 1 : close + 1
            }
          }
        }
        if (dest) {
          const label_li = parseInlines(label_raw, ref_map, ctx),
            safe = safeUrl(dest.url)
          tok_li.push({
            kind: 'node',
            node: [
              N_LINK,
              safe ? encodeUrlAttr(safe) : '',
              label_li,
              dest.title || ''
            ]
          })
          i = dest.end
          continue
        }
      }
    }

    // Autolink or inline HTML tag
    if (cc === 60) {
      const auto = parseAutolink(src, i)
      if (auto) {
        tok_li.push({ kind: 'node', node: auto.node })
        i = auto.end
        continue
      }
      const html_end = findHtmlEnd(src, i)
      if (html_end !== -1) {
        const raw = src.slice(i, html_end),
          cleaned = safeHtml(raw)
        if (cleaned) tok_li.push({ kind: 'node', node: [N_RAW_HTML, cleaned] })
        i = html_end
        continue
      }
    }

    // Emphasis / Strong / Strikethrough delimiters (*, _, ~)
    if (cc === 42 || cc === 95 || cc === 126) {
      let run = 1
      while (i + run < len && src.charCodeAt(i + run) === cc) ++run
      if (cc === 126 && run !== 2) {
        pushText(tok_li, src.slice(i, i + run))
        i += run
        continue
      }
      const f = flankCheck(src, i, i + run, cc)
      tok_li.push({
        kind: 'delim',
        cc,
        len: run,
        orig_len: run,
        can_open: f.can_open,
        can_close: f.can_close
      })
      i += run
      continue
    }

    pushText(tok_li, src[i])
    ++i
  }

  return resolveDelims(tok_li)
}

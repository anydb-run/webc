import {
  BANG,
  DOLLAR,
  GT,
  STAR,
  TICK,
  TILDE,
  UNDER,
  isAlpha,
  isHorizWs,
  runEnd,
  skipWs
} from '../scan/_.js'
import {
  ALERT_SET,
  N_ALERT,
  N_CODE,
  N_H,
  N_HR,
  N_HTML,
  N_MATH_BLOCK,
  N_P,
  N_QUOTE,
  N_TABLE
} from './const.js'
import { frontParse, stripQuotes } from './front.js'
import { parseInlines } from './inline.js'
import { safeHtml } from './safe.js'
import { tableAlignParse, tableRowCells } from './table.js'
import { countIndent, listMarker, listParse } from './list.js'

const HTML_BLOCK_TAG_SET = /*#__PURE__*/ new Set([
    'p',
    'div',
    'picture',
    'figure',
    'table',
    'pre',
    'blockquote',
    'details',
    'section',
    'article',
    'aside',
    'header',
    'footer',
    'main',
    'nav',
    'ul',
    'ol',
    'li',
    'dl',
    'dt',
    'dd',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'form',
    'fieldset',
    'address',
    'caption',
    'center',
    'video',
    'audio',
    'iframe',
    'script',
    'style',
    'template'
  ]),
  HTML_RAW_BLOCK_SET = /*#__PURE__*/ new Set([
    'div',
    'table',
    'pre',
    'blockquote',
    'details',
    'section',
    'picture',
    'figure'
  ]),
  openHtmlTag = (trimmed) => {
    if (!trimmed.startsWith('<') || trimmed.startsWith('<http')) return ''
    if (!isAlpha(trimmed.charCodeAt(1))) return ''
    let end = 2
    while (end < trimmed.length) {
      const cc = trimmed.charCodeAt(end)
      if (cc === 62 || cc === 47 || isHorizWs(cc)) break
      if (
        cc !== 45 &&
        (cc < 48 || (cc > 57 && cc < 65) || (cc > 90 && cc < 97) || cc > 122)
      )
        return ''
      ++end
    }
    return end < trimmed.length ? trimmed.slice(1, end).toLowerCase() : ''
  }

// A tab or a fourth leading space crosses the block prefix limit.
const prefix = (line) => {
    let pos = 0
    while (pos < 4 && line.charCodeAt(pos) === 32) ++pos
    return pos === 4 || line.charCodeAt(pos) === 9 ? -1 : pos
  },
  isBlank = (line) => skipWs(line, 0) >= line.length,
  parseFenceOpen = (line, pos) => {
    const cc = line.charCodeAt(pos)
    if (cc !== TICK && cc !== TILDE) return null
    const end = runEnd(line, pos, cc)
    if (end - pos < 3) return null
    const info = line.slice(end).trim()
    if (cc === TICK && info.includes('`')) return null
    return { cc, len: end - pos, info }
  },
  isFenceClose = (line, cc, min_len) => {
    const pos = prefix(line)
    if (pos < 0 || line.charCodeAt(pos) !== cc) return false
    const end = runEnd(line, pos, cc)
    return end - pos >= min_len && skipWs(line, end) === line.length
  },
  parseAtxHeading = (line, pos) => {
    if (line.charCodeAt(pos) !== 35) return null
    let level = 0
    while (line.charCodeAt(pos + level) === 35 && level <= 6) ++level
    if (level > 6) return null
    const after = pos + level
    if (after < line.length && !isHorizWs(line.charCodeAt(after))) return null
    let text = line.slice(after).trim(),
      end = text.length
    while (end > 0 && text.charCodeAt(end - 1) === 35) --end
    if (end === 0 || isHorizWs(text.charCodeAt(end - 1))) {
      text = text.slice(0, end).trimEnd()
    }
    return { level, text }
  },
  isHr = (line, pos) => {
    const ch = line.charCodeAt(pos)
    if (ch !== 45 && ch !== STAR && ch !== UNDER) return false
    let count = 0
    for (let i = pos; i < line.length; ++i) {
      const c = line.charCodeAt(i)
      if (c === ch) ++count
      else if (!isHorizWs(c)) return false
    }
    return count >= 3
  },
  interrupts = (line, pos) => {
    if (pos < 0) return false
    const cc = line.charCodeAt(pos)
    if (cc === GT) return true
    if (cc === DOLLAR) return line.charCodeAt(pos + 1) === DOLLAR
    if (cc === 35) return !!parseAtxHeading(line, pos)
    if (cc === TICK || cc === TILDE) return !!parseFenceOpen(line, pos)
    return isHr(line, pos)
  },
  parseSetext = (line, pos) => {
    if (pos < 0) return 0
    const cc = line.charCodeAt(pos)
    if (cc !== 61 && cc !== 45) return 0
    if (skipWs(line, runEnd(line, pos, cc)) !== line.length) return 0
    return cc === 61 ? 1 : 2
  },
  stripQuotePrefix = (line, pos) => {
    if (pos < 0 || line.charCodeAt(pos) !== GT) return null
    return line.charCodeAt(pos + 1) === 32
      ? line.slice(pos + 2)
      : line.slice(pos + 1)
  },
  parseRefDef = (line, pos) => {
    if (line[pos] !== '[') return null
    const close = line.indexOf(']:', pos + 1)
    if (close <= pos + 1) return null
    const label = line
        .slice(pos + 1, close)
        .trim()
        .toLowerCase(),
      rest = line.slice(close + 2).trim()
    if (!rest) return null
    const angle = rest.startsWith('<')
    let end = angle ? rest.indexOf('>', 1) : 0
    if (end < 0) return null
    if (!angle)
      while (end < rest.length && !isHorizWs(rest.charCodeAt(end))) ++end
    const url = rest.slice(angle ? 1 : 0, end),
      title_raw = rest.slice(angle ? end + 1 : end).trim(),
      stripped = stripQuotes(title_raw),
      title = stripped !== title_raw ? stripped : ''
    return { label, url, title }
  },
  parseRange = (line_li, i, len, ctx) => {
    const block_li = []

    while (i < len) {
      const raw = line_li[i]
      if (isBlank(raw)) {
        ++i
        continue
      }

      const pos = prefix(raw)
      // Indented code block (>= 4 spaces or leading tab)
      if (pos < 0) {
        const code_li = []
        let j = i
        while (j < len) {
          if (isBlank(line_li[j])) {
            ++j
            continue
          }
          const [spaces, start] = countIndent(line_li[j], 4)
          if (spaces < 4) break
          // Only keep blank lines followed by another indented line.
          while (code_li.length < j - i) code_li.push('')
          code_li.push(line_li[j].slice(start))
          ++j
        }
        block_li.push([N_CODE, '', code_li.join('\n')])
        i = j
        continue
      }

      // Reference link definition
      const ref_def = parseRefDef(raw, pos)
      if (ref_def) {
        ctx.ref_map.set(ref_def.label, ref_def)
        ++i
        continue
      }

      // Display math block $$ ... $$ (single-line or multi-line)
      const trimmed = raw.trim()
      if (trimmed.startsWith('$$')) {
        if (trimmed.length > 4 && trimmed.endsWith('$$')) {
          ctx.has_math = true
          block_li.push([N_MATH_BLOCK, trimmed.slice(2, -2).trim()])
          ++i
          continue
        }
        if (trimmed === '$$') {
          let j = i + 1
          const math_li = []
          while (j < len && line_li[j].trim() !== '$$') {
            math_li.push(line_li[j])
            ++j
          }
          if (j < len) {
            ctx.has_math = true
            block_li.push([N_MATH_BLOCK, math_li.join('\n')])
            i = j + 1
            continue
          }
        }
      }

      // Fenced code block ``` or ~~~
      const fence = parseFenceOpen(raw, pos)
      if (fence) {
        let j = i + 1
        const code_li = []
        while (j < len && !isFenceClose(line_li[j], fence.cc, fence.len)) {
          code_li.push(line_li[j])
          ++j
        }
        block_li.push([N_CODE, fence.info, code_li.join('\n')])
        i = j < len ? j + 1 : len
        continue
      }

      // ATX Heading #..######
      const atx = parseAtxHeading(raw, pos)
      if (atx) {
        block_li.push([N_H, atx.level, parseInlines(atx.text, ctx)])
        ++i
        continue
      }

      // Thematic break --- / *** / ___
      if (isHr(raw, pos)) {
        block_li.push([N_HR])
        ++i
        continue
      }

      // Blockquote or GitHub Alert (> [!NOTE])
      const first_q = stripQuotePrefix(raw, pos)
      if (first_q !== null) {
        line_li[i] = first_q
        let j = i + 1
        while (j < len) {
          const next_q = stripQuotePrefix(line_li[j], prefix(line_li[j]))
          if (next_q !== null) {
            line_li[j] = next_q
            ++j
          } else break
        }
        let alert_kind = '',
          first_body = first_q.trimStart()
        if (first_body.startsWith('[!')) {
          const rb = first_body.indexOf(']', 2)
          if (rb > 2) {
            const kind = first_body.slice(2, rb).toUpperCase()
            if (ALERT_SET.has(kind)) {
              alert_kind = kind
              const rest = first_body.slice(rb + 1).trim()
              if (rest) line_li[i] = rest
              else ++i
            }
          }
        }
        const inner = parseRange(line_li, i, j, ctx)
        block_li.push(
          alert_kind ? [N_ALERT, alert_kind, inner] : [N_QUOTE, inner]
        )
        i = j
        continue
      }

      // Ordered or unordered list
      const first = listMarker(raw, pos)
      if (first) {
        const [list, end] = listParse(
          line_li,
          i,
          len,
          first,
          ctx,
          parseRange,
          interrupts
        )
        block_li.push(list)
        i = end
        continue
      }

      // GFM Table (header + delimiter row)
      if (i + 1 < len && raw.includes('|')) {
        const align_li = tableAlignParse(line_li[i + 1]),
          head_cells = align_li ? tableRowCells(raw) : null
        if (align_li && head_cells.length === align_li.length) {
          const head_nodes = head_cells.map((c) => parseInlines(c, ctx)),
            body_rows = []
          let j = i + 2
          while (j < len && line_li[j].includes('|')) {
            const line = line_li[j]
            if (interrupts(line, prefix(line))) break
            const cells = tableRowCells(line),
              norm_row = align_li.map((_, col) =>
                parseInlines(cells[col] ?? '', ctx)
              )
            body_rows.push(norm_row)
            ++j
          }
          block_li.push([N_TABLE, align_li, head_nodes, body_rows])
          i = j
          continue
        }
      }

      // HTML block (<tag> at line start)
      if (
        trimmed.startsWith('<') &&
        !trimmed.startsWith('<http') &&
        trimmed.length > 2
      ) {
        const ch2 = trimmed.charCodeAt(1)
        if (isAlpha(ch2) || ch2 === BANG || ch2 === 47) {
          if (trimmed.endsWith('>') && !trimmed.includes('](')) {
            const open_tag = openHtmlTag(trimmed),
              is_block_tag = open_tag && HTML_BLOCK_TAG_SET.has(open_tag),
              low_line = is_block_tag ? trimmed.toLowerCase() : '',
              self_closed =
                is_block_tag &&
                (trimmed.endsWith('/>') ||
                  low_line.includes('</' + open_tag + '>')),
              has_next = i + 1 < len && !isBlank(line_li[i + 1])
            if (is_block_tag && !self_closed && has_next) {
              let j = i + 1
              while (j < len && !isBlank(line_li[j])) ++j
              const cleaned = safeHtml(line_li.slice(i, j).join('\n'))
              if (cleaned.trim()) block_li.push([N_HTML, cleaned])
              i = j
              continue
            }
            const cleaned = safeHtml(trimmed)
            if (cleaned) {
              if (!HTML_RAW_BLOCK_SET.has(open_tag) && ch2 !== 47) {
                block_li.push([N_P, parseInlines(trimmed, ctx)])
              } else {
                block_li.push([N_HTML, cleaned])
              }
            }
            ++i
            continue
          }
        }
      }

      // Paragraph (with possible Setext heading on following line)
      const text = raw.trimStart()
      let j = i + 1,
        level = 0,
        para_li
      while (j < len && !isBlank(line_li[j])) {
        const next = line_li[j],
          offset = prefix(next)
        if (j === i + 1 && (level = parseSetext(next, offset))) {
          ++j
          break
        }
        if (interrupts(next, offset) || listMarker(next, offset)) break
        para_li ??= [text]
        para_li.push(next.trimStart())
        ++j
      }
      const inline = parseInlines(para_li ? para_li.join('\n') : text, ctx)
      block_li.push(level ? [N_H, level, inline] : [N_P, inline])
      i = j
    }

    return block_li
  }

export {
  prefix as blockPrefix,
  parseFenceOpen,
  isFenceClose,
  parseRefDef,
  stripQuotePrefix
}

// A body with its header removed must not be scanned for front matter again.
export const parseBody = (body, meta) => {
    const ref_map = new Map(),
      ctx = { ref_map, has_math: false },
      line_li = body.split('\n'),
      block_li = parseRange(line_li, 0, line_li.length, ctx)
    return { block_li, meta, ref_map, has_math: ctx.has_math }
  },
  parseBlocks = (md_text = '') => {
    const { meta, body } = frontParse(md_text)
    return parseBody(body, meta)
  }

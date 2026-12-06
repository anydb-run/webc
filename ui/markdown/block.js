import { isDigit, isHorizWs, skipWs, splitLines } from './char.js'
import {
  ALERT_SET,
  N_ALERT,
  N_CHECK,
  N_CODE,
  N_H,
  N_HR,
  N_HTML,
  N_LI,
  N_MATH_BLOCK,
  N_OL,
  N_P,
  N_QUOTE,
  N_TABLE,
  N_UL
} from './const.js'
import { frontParse } from './front.js'
import { parseInlines } from './inline.js'
import { safeHtml } from './safe.js'
import { tableAlignParse, tableRowCells } from './table.js'

const countIndent = (line) => {
    let sp = 0,
      idx = 0
    while (idx < line.length) {
      const cc = line.charCodeAt(idx)
      if (cc === 32) {
        ++sp
        ++idx
      } else if (cc === 9) {
        sp += 4 - (sp % 4)
        ++idx
      } else break
    }
    return [sp, idx]
  },
  isBlank = (line) => skipWs(line, 0) >= line.length,
  parseFenceOpen = (line) => {
    const [sp, pos] = countIndent(line)
    if (sp > 3) return null
    const cc = line.charCodeAt(pos)
    if (cc !== 96 && cc !== 126) return null
    let run = 1
    while (line.charCodeAt(pos + run) === cc) ++run
    if (run < 3) return null
    const info = line.slice(pos + run).trim()
    if (cc === 96 && info.includes('`')) return null
    return { cc, len: run, info }
  },
  isFenceClose = (line, cc, min_len) => {
    const [sp, pos] = countIndent(line)
    if (sp > 3 || line.charCodeAt(pos) !== cc) return false
    let run = 1
    while (line.charCodeAt(pos + run) === cc) ++run
    if (run < min_len) return false
    return isBlank(line.slice(pos + run))
  },
  parseAtxHeading = (line) => {
    const [sp, pos] = countIndent(line)
    if (sp > 3 || line.charCodeAt(pos) !== 35) return null
    let level = 0
    while (line.charCodeAt(pos + level) === 35 && level <= 6) ++level
    if (level < 1 || level > 6) return null
    const after = pos + level
    if (after < line.length && !isHorizWs(line.charCodeAt(after))) return null
    let text = line.slice(after).trim()
    let end = text.length
    while (end > 0 && text.charCodeAt(end - 1) === 35) --end
    if (end === 0 || isHorizWs(text.charCodeAt(end - 1))) {
      text = text.slice(0, end).trimEnd()
    }
    return { level, text }
  },
  isHr = (line) => {
    const [sp, pos] = countIndent(line)
    if (sp > 3) return false
    const ch = line.charCodeAt(pos)
    if (ch !== 45 && ch !== 42 && ch !== 95) return false
    let count = 0
    for (let i = pos; i < line.length; ++i) {
      const c = line.charCodeAt(i)
      if (c === ch) ++count
      else if (!isHorizWs(c)) return false
    }
    return count >= 3
  },
  parseSetext = (line) => {
    const [sp, pos] = countIndent(line)
    if (sp > 3) return 0
    const cc = line.charCodeAt(pos)
    if (cc !== 61 && cc !== 45) return 0
    let i = pos
    while (i < line.length && line.charCodeAt(i) === cc) ++i
    if (i === pos || !isBlank(line.slice(i))) return 0
    return cc === 61 ? 1 : 2
  },
  parseListMarker = (line) => {
    const [indent, pos] = countIndent(line)
    if (pos >= line.length) return null
    const ch = line[pos]
    if (
      (ch === '-' || ch === '*' || ch === '+') &&
      isHorizWs(line.charCodeAt(pos + 1))
    ) {
      const content_col = indent + 2
      return {
        ordered: false,
        marker: ch,
        start: 1,
        indent,
        content_col,
        rest: line.slice(pos + 2)
      }
    }
    let d = pos
    while (d < line.length && isDigit(line.charCodeAt(d)) && d - pos < 9) ++d
    if (
      d > pos &&
      (line[d] === '.' || line[d] === ')') &&
      isHorizWs(line.charCodeAt(d + 1))
    ) {
      const start = Number.parseInt(line.slice(pos, d), 10)
      return {
        ordered: true,
        marker: line[d],
        start,
        indent,
        content_col: indent + (d - pos) + 2,
        rest: line.slice(d + 2)
      }
    }
    return null
  },
  stripIndent = (line, cols) => {
    let sp = 0,
      i = 0
    while (i < line.length && sp < cols) {
      const cc = line.charCodeAt(i)
      if (cc === 32) {
        ++sp
        ++i
      } else if (cc === 9) {
        sp += 4 - (sp % 4)
        ++i
      } else break
    }
    return line.slice(i)
  },
  stripQuotePrefix = (line) => {
    const [sp, pos] = countIndent(line)
    if (sp > 3 || line.charCodeAt(pos) !== 62) return null
    return line.charCodeAt(pos + 1) === 32
      ? line.slice(pos + 2)
      : line.slice(pos + 1)
  },
  parseRefDef = (line) => {
    const [sp, pos] = countIndent(line)
    if (sp > 3 || line[pos] !== '[') return null
    const close = line.indexOf(']:', pos + 1)
    if (close <= pos + 1) return null
    const label = line
      .slice(pos + 1, close)
      .trim()
      .toLowerCase()
    let rest = line.slice(close + 2).trim()
    if (!rest) return null
    if (rest.startsWith('<')) {
      const gt = rest.indexOf('>', 1)
      if (gt === -1) return null
      return { label, url: rest.slice(1, gt), title: rest.slice(gt + 1).trim() }
    }
    let sp_idx = 0
    while (sp_idx < rest.length && !isHorizWs(rest.charCodeAt(sp_idx))) ++sp_idx
    const url = rest.slice(0, sp_idx),
      title_raw = rest.slice(sp_idx).trim()
    let title = ''
    if (
      title_raw.length >= 2 &&
      ((title_raw[0] === '"' && title_raw[title_raw.length - 1] === '"') ||
        (title_raw[0] === "'" && title_raw[title_raw.length - 1] === "'"))
    ) {
      title = title_raw.slice(1, -1)
    }
    return { label, url, title }
  },
  parseBlocksFromLines = (line_li, ref_map, ctx) => {
    const block_li = []
    let i = 0
    const len = line_li.length

    while (i < len) {
      const raw = line_li[i]
      if (isBlank(raw)) {
        ++i
        continue
      }

      // Reference link definition
      const ref_def = parseRefDef(raw)
      if (ref_def) {
        ref_map.set(ref_def.label, ref_def)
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
      const fence = parseFenceOpen(raw)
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
      const atx = parseAtxHeading(raw)
      if (atx) {
        block_li.push([N_H, atx.level, parseInlines(atx.text, ref_map, ctx)])
        ++i
        continue
      }

      // Thematic break --- / *** / ___
      if (isHr(raw)) {
        block_li.push([N_HR])
        ++i
        continue
      }

      // Blockquote or GitHub Alert (> [!NOTE])
      const first_q = stripQuotePrefix(raw)
      if (first_q !== null) {
        const q_li = [first_q]
        let j = i + 1
        while (j < len) {
          const next_q = stripQuotePrefix(line_li[j])
          if (next_q !== null) {
            q_li.push(next_q)
            ++j
          } else break
        }
        let alert_kind = '',
          first_body = q_li[0].trimStart()
        if (first_body.startsWith('[!')) {
          const rb = first_body.indexOf(']', 2)
          if (rb > 2) {
            const kind = first_body.slice(2, rb).toUpperCase()
            if (ALERT_SET.has(kind)) {
              alert_kind = kind
              const rest = first_body.slice(rb + 1).trim()
              if (rest) q_li[0] = rest
              else q_li.shift()
            }
          }
        }
        const inner = parseBlocksFromLines(q_li, ref_map, ctx)
        block_li.push(
          alert_kind ? [N_ALERT, alert_kind, inner] : [N_QUOTE, inner]
        )
        i = j
        continue
      }

      // Ordered or unordered list
      const mark0 = parseListMarker(raw)
      if (mark0) {
        const list_li = []
        let j = i,
          loose = false
        while (j < len) {
          const m = parseListMarker(line_li[j])
          if (!m || m.ordered !== mark0.ordered || m.marker !== mark0.marker) {
            break
          }
          const item_lines = [m.rest]
          ++j
          let item_blank = false
          while (j < len) {
            const cur = line_li[j]
            if (isBlank(cur)) {
              let k = j + 1
              while (k < len && isBlank(line_li[k])) ++k
              if (k >= len) {
                j = k
                break
              }
              const next_ind = countIndent(line_li[k])[0],
                next_m = parseListMarker(line_li[k])
              if (
                next_m &&
                next_m.ordered === mark0.ordered &&
                next_m.marker === mark0.marker &&
                next_m.indent <= mark0.indent + 3
              ) {
                loose = true
                j = k
                break
              }
              if (next_ind >= m.content_col) {
                loose = true
                item_blank = true
                while (j < k) {
                  item_lines.push('')
                  ++j
                }
                continue
              }
              j = k
              break
            }
            const next_m = parseListMarker(cur)
            if (next_m && next_m.indent <= mark0.indent + 3) {
              break
            }
            const [ind] = countIndent(cur)
            if (ind >= m.content_col) {
              item_lines.push(stripIndent(cur, m.content_col))
              ++j
            } else if (!item_blank) {
              item_lines.push(cur.trimStart())
              ++j
            } else {
              break
            }
          }

          let checked = -1
          if (item_lines[0]?.startsWith('[ ] ')) {
            checked = 0
            item_lines[0] = item_lines[0].slice(4)
          } else if (
            item_lines[0]?.startsWith('[x] ') ||
            item_lines[0]?.startsWith('[X] ')
          ) {
            checked = 1
            item_lines[0] = item_lines[0].slice(4)
          }
          const sub = parseBlocksFromLines(item_lines, ref_map, ctx)
          if (checked >= 0 && sub[0]?.[0] === N_P) {
            sub[0][1].unshift([N_CHECK, checked === 1])
          }
          list_li.push([N_LI, sub])
        }
        block_li.push([
          mark0.ordered ? N_OL : N_UL,
          list_li,
          loose,
          mark0.start
        ])
        i = j
        continue
      }

      // GFM Table (header + delimiter row)
      if (i + 1 < len && raw.includes('|')) {
        const align_li = tableAlignParse(line_li[i + 1]),
          head_cells = align_li ? tableRowCells(raw) : null
        if (align_li && head_cells && head_cells.length === align_li.length) {
          const head_nodes = head_cells.map((c) =>
              parseInlines(c, ref_map, ctx)
            ),
            body_rows = []
          let j = i + 2
          while (j < len && !isBlank(line_li[j]) && line_li[j].includes('|')) {
            if (
              parseFenceOpen(line_li[j]) ||
              parseAtxHeading(line_li[j]) ||
              stripQuotePrefix(line_li[j]) !== null
            ) {
              break
            }
            const cells = tableRowCells(line_li[j])
            if (!cells) break
            const norm_row = align_li.map((_, col) =>
              parseInlines(cells[col] ?? '', ref_map, ctx)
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
        if (
          (ch2 >= 65 && ch2 <= 90) ||
          (ch2 >= 97 && ch2 <= 122) ||
          ch2 === 33 ||
          ch2 === 47
        ) {
          if (trimmed.endsWith('>') && !trimmed.includes('](')) {
            const cleaned = safeHtml(trimmed)
            if (cleaned) {
              if (
                !trimmed.startsWith('<div') &&
                !trimmed.startsWith('<table') &&
                !trimmed.startsWith('<pre') &&
                !trimmed.startsWith('<blockquote') &&
                !trimmed.startsWith('<details') &&
                !trimmed.startsWith('<section') &&
                !trimmed.startsWith('</')
              ) {
                block_li.push([N_P, parseInlines(trimmed, ref_map, ctx)])
              } else {
                block_li.push([N_HTML, cleaned])
              }
            }
            ++i
            continue
          }
        }
      }

      // Indented code block (>= 4 spaces or leading tab)
      const [ind0] = countIndent(raw)
      if (ind0 >= 4) {
        const code_li = []
        let j = i
        while (j < len) {
          if (isBlank(line_li[j])) {
            let k = j
            while (k < len && isBlank(line_li[k])) ++k
            if (k < len && countIndent(line_li[k])[0] >= 4) {
              while (j < k) {
                code_li.push('')
                ++j
              }
              continue
            }
            break
          }
          if (countIndent(line_li[j])[0] < 4) break
          code_li.push(stripIndent(line_li[j], 4))
          ++j
        }
        block_li.push([N_CODE, '', code_li.join('\n')])
        i = j
        continue
      }

      // Paragraph (with possible Setext heading on following line)
      const para_li = [raw.trimStart()]
      let j = i + 1
      let setext_lvl = 0
      while (j < len && !isBlank(line_li[j])) {
        const setext = j === i + 1 ? parseSetext(line_li[j]) : 0
        if (setext) {
          setext_lvl = setext
          ++j
          break
        }
        if (
          parseFenceOpen(line_li[j]) ||
          parseAtxHeading(line_li[j]) ||
          isHr(line_li[j]) ||
          stripQuotePrefix(line_li[j]) !== null ||
          parseListMarker(line_li[j]) ||
          line_li[j].trim().startsWith('$$')
        ) {
          break
        }
        para_li.push(line_li[j].trimStart())
        ++j
      }

      if (setext_lvl) {
        block_li.push([
          N_H,
          setext_lvl,
          parseInlines(para_li.join(' '), ref_map, ctx)
        ])
      } else {
        block_li.push([N_P, parseInlines(para_li.join('\n'), ref_map, ctx)])
      }
      i = j
    }

    return block_li
  }

// Parse full markdown text into AST blocks, frontmatter meta, ref_map, and has_math flag
export const parseBlocks = (md_text = '') => {
  const { meta, body } = frontParse(md_text),
    ref_map = new Map(),
    ctx = { has_math: false },
    block_li = parseBlocksFromLines(splitLines(body), ref_map, ctx)
  return { block_li, meta, ref_map, has_math: ctx.has_math }
}

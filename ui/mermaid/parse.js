import {
  BACKSLASH,
  LBRACKET,
  RBRACKET,
  TICK,
  UNDER,
  asciiEq,
  asciiWord,
  isAlnum,
  nextLine,
  scanWhile,
  skipWs
} from '../scan/_.js'
import {
  DIR_BT,
  DIR_LR,
  DIR_RL,
  DIR_TD,
  SH_CIRCLE,
  SH_CYL,
  SH_DIAM,
  SH_RECT,
  SH_ROUND,
  SH_STADIUM,
  SH_SUB
} from './const.js'
import { isFlowchart } from './detect.js'
import { parseEdgeOp } from './edge.js'
import { parseDecls } from './style.js'

const QS_NORM = 0,
  QS_QUOTE = 1,
  QS_ESC = 2,
  CC_QUOTE = 34,
  CC_PCT = 37,
  CC_SEMI = 59,
  CC_AMP = 38,
  CC_COLON = 58,
  CC_COMMA = 44,
  CC_DASH = 45,
  CC_DOT = 46,
  isIdChar = (cc) =>
    isAlnum(cc) || cc === UNDER || cc === CC_DASH || cc === CC_DOT,
  // Shared quote/escape transition for line splitting and delimited shape labels.
  quoteStep = (cc, st, quote) => {
    if (st === QS_ESC) return [QS_QUOTE, quote]
    if (st === QS_QUOTE) {
      if (cc === BACKSLASH) return [QS_ESC, quote]
      if (cc === quote) return [QS_NORM, 0]
      return [QS_QUOTE, quote]
    }
    if (cc === CC_QUOTE || cc === TICK) return [QS_QUOTE, cc]
    return [QS_NORM, 0]
  },
  parseIdRest = (stmt, after) => {
    const id_start = skipWs(stmt, after),
      id_end = scanWhile(stmt, id_start, isIdChar)
    return id_end > id_start
      ? [stmt.slice(id_start, id_end), stmt.slice(id_end)]
      : null
  },
  parseDirWord = (s, pos) => {
    const i = skipWs(s, pos)
    let end = asciiWord(s, i, 'td')
    if (end >= 0) return [DIR_TD, end]
    end = asciiWord(s, i, 'tb')
    if (end >= 0) return [DIR_TD, end]
    end = asciiWord(s, i, 'bt')
    if (end >= 0) return [DIR_BT, end]
    end = asciiWord(s, i, 'lr')
    if (end >= 0) return [DIR_LR, end]
    end = asciiWord(s, i, 'rl')
    if (end >= 0) return [DIR_RL, end]
    return [-1, -1]
  },
  splitStmts = (src, start, end) => {
    const out_li = []
    let seg = start,
      st = QS_NORM,
      quote = 0
    for (let i = start; i < end; ++i) {
      const cc = src.charCodeAt(i),
        was = st
      ;[st, quote] = quoteStep(cc, st, quote)
      if (was !== QS_NORM || st !== QS_NORM) continue
      if (cc === CC_PCT && i + 1 < end && src.charCodeAt(i + 1) === CC_PCT) {
        const part = src.slice(seg, i).trim()
        if (part) out_li.push(part)
        return out_li
      }
      if (cc === CC_SEMI) {
        const part = src.slice(seg, i).trim()
        if (part) out_li.push(part)
        seg = i + 1
      }
    }
    const tail = src.slice(seg, end).trim()
    if (tail) out_li.push(tail)
    return out_li
  },
  readDelimited = (s, i, open, close) => {
    if (!s.startsWith(open, i)) return null
    const olen = open.length,
      clen = close.length,
      len = s.length
    let j = i + olen,
      st = QS_NORM,
      quote = 0
    while (j < len) {
      const was = st
      ;[st, quote] = quoteStep(s.charCodeAt(j), st, quote)
      if (was === QS_NORM && st === QS_NORM && s.startsWith(close, j))
        return [s.slice(i + olen, j), j + clen]
      ++j
    }
    return null
  },
  parseShape = (s, i) => {
    let hit
    if ((hit = readDelimited(s, i, '([', '])')))
      return [SH_STADIUM, hit[0], hit[1]]
    if ((hit = readDelimited(s, i, '[(', ')]'))) return [SH_CYL, hit[0], hit[1]]
    if ((hit = readDelimited(s, i, '((', '))')))
      return [SH_CIRCLE, hit[0], hit[1]]
    if ((hit = readDelimited(s, i, '[[', ']]'))) return [SH_SUB, hit[0], hit[1]]
    if ((hit = readDelimited(s, i, '[', ']'))) return [SH_RECT, hit[0], hit[1]]
    if ((hit = readDelimited(s, i, '(', ')'))) return [SH_ROUND, hit[0], hit[1]]
    if ((hit = readDelimited(s, i, '{', '}'))) return [SH_DIAM, hit[0], hit[1]]
    return null
  },
  parseNodeTok = (s, raw_i) => {
    const i = skipWs(s, raw_i),
      id_end = scanWhile(s, i, isIdChar)
    if (id_end === i) return null
    const id = s.slice(i, id_end)
    let pos = id_end,
      shape = -1,
      label = null,
      cls = ''
    const sh = parseShape(s, pos)
    if (sh) {
      shape = sh[0]
      label = sh[1]
      pos = sh[2]
    }
    if (
      s.charCodeAt(pos) === CC_COLON &&
      s.charCodeAt(pos + 1) === CC_COLON &&
      s.charCodeAt(pos + 2) === CC_COLON
    ) {
      const c_start = pos + 3,
        c_end = scanWhile(s, c_start, isIdChar)
      if (c_end > c_start) {
        cls = s.slice(c_start, c_end)
        pos = c_end
      }
    }
    return [id, shape, label, cls, pos]
  },
  parseHeader = (stmt) => {
    let after = asciiWord(stmt, 0, 'flowchart')
    if (after < 0) after = asciiWord(stmt, 0, 'graph')
    if (after < 0) return -1
    const i = skipWs(stmt, after)
    if (i >= stmt.length) return DIR_TD
    const [d, end] = parseDirWord(stmt, i)
    return d >= 0 && skipWs(stmt, end) >= stmt.length ? d : -1
  },
  parseDirection = (stmt) => {
    const after = asciiWord(stmt, 0, 'direction')
    if (after < 0) return -1
    const [d, end] = parseDirWord(stmt, after)
    return d >= 0 && skipWs(stmt, end) >= stmt.length ? d : -1
  },
  parseSubgraph = (stmt, after, auto_idx) => {
    const rest = stmt.slice(skipWs(stmt, after)).trim()
    if (!rest) return ['_g' + auto_idx, '_g' + auto_idx]
    const id_end = scanWhile(rest, 0, isIdChar)
    if (id_end > 0) {
      const id = rest.slice(0, id_end),
        next = skipWs(rest, id_end)
      if (next >= rest.length) return [id, id]
      const open = rest.charCodeAt(next),
        close = rest.charCodeAt(rest.length - 1)
      if (
        (open === LBRACKET && close === RBRACKET) ||
        (open === CC_QUOTE && close === CC_QUOTE && rest.length - next >= 2)
      )
        return [id, rest.slice(next + 1, -1).trim()]
    }
    if (
      rest.charCodeAt(0) === CC_QUOTE &&
      rest.charCodeAt(rest.length - 1) === CC_QUOTE &&
      rest.length >= 2
    )
      return ['_g' + auto_idx, rest.slice(1, -1)]
    return ['_g' + auto_idx, rest]
  },
  isIgnoredStmt = (stmt) =>
    asciiWord(stmt, 0, 'linkstyle') >= 0 ||
    asciiWord(stmt, 0, 'click') >= 0 ||
    asciiWord(stmt, 0, 'acctitle') >= 0 ||
    asciiWord(stmt, 0, 'accdescr') >= 0,
  parseClassList = (stmt, after, node_map) => {
    const body = stmt.slice(skipWs(stmt, after)).trim()
    let end = body.length
    while (end > 0 && isIdChar(body.charCodeAt(end - 1))) --end
    if (end <= 0 || end === body.length) return
    const cname = body.slice(end)
    let id_start = 0
    for (let i = 0; i <= end; ++i) {
      if (i < end && body.charCodeAt(i) !== CC_COMMA) continue
      const id = body.slice(id_start, i).trim(),
        node = node_map.get(id)
      if (node && !node.cls_li.includes(cname)) node.cls_li.push(cname)
      id_start = i + 1
    }
  }

export const parseFlow = (src = '') => {
  if (!isFlowchart(src)) return null
  let dir = DIR_TD,
    header_done = false,
    auto_group = 0,
    pos = 0
  const len = src.length,
    node_li = [],
    node_map = new Map(),
    edge_li = [],
    group_li = [],
    group_map = new Map(),
    class_map = new Map(),
    style_map = new Map(),
    scope_stack = [''],
    ensureNode = (tok) => {
      const [id, shape, label, cls] = tok,
        scope = scope_stack[scope_stack.length - 1]
      let node = node_map.get(id)
      if (!node) {
        node = {
          id,
          label: label ?? id,
          shape: shape >= 0 ? shape : SH_RECT,
          parent: scope,
          cls_li: []
        }
        node_map.set(id, node)
        node_li.push(node)
      } else {
        if (label !== null) node.label = label
        if (shape >= 0) node.shape = shape
        if (!node.parent && scope) node.parent = scope
      }
      if (cls && !node.cls_li.includes(cls)) node.cls_li.push(cls)
      return id
    },
    parseChain = (stmt) => {
      const parseGroup = (start) => {
        const id_li = []
        let cur = skipWs(stmt, start)
        while (cur < stmt.length) {
          const tok = parseNodeTok(stmt, cur)
          if (!tok) return null
          id_li.push(ensureNode(tok))
          cur = skipWs(stmt, tok[4])
          if (stmt.charCodeAt(cur) === CC_AMP) {
            cur = skipWs(stmt, cur + 1)
            continue
          }
          break
        }
        return [id_li, cur]
      }
      let left = parseGroup(0)
      if (!left) return
      let cur = left[1]
      while (cur < stmt.length) {
        const op = parseEdgeOp(stmt, cur)
        if (!op) break
        const right = parseGroup(op[4])
        if (!right) break
        for (const from of left[0])
          for (const to of right[0])
            edge_li.push([from, to, op[0], op[1], op[2], op[3]])
        left = right
        cur = right[1]
      }
    }

  while (pos < len) {
    const [end, next] = nextLine(src, pos)
    for (const stmt of splitStmts(src, pos, end)) {
      if (!header_done) {
        const hd = parseHeader(stmt)
        if (hd >= 0) {
          dir = hd
          header_done = true
          continue
        }
      }
      if (stmt.length === 3 && asciiEq(stmt, 0, 'end')) {
        if (scope_stack.length > 1) scope_stack.pop()
        continue
      }
      let after = asciiWord(stmt, 0, 'subgraph')
      if (after >= 0) {
        const [gid, glabel] = parseSubgraph(stmt, after, ++auto_group),
          parent = scope_stack[scope_stack.length - 1]
        if (!group_map.has(gid)) {
          const grp = { id: gid, label: glabel, parent, dir: -1 }
          group_map.set(gid, grp)
          group_li.push(grp)
        }
        scope_stack.push(gid)
        continue
      }
      const d = parseDirection(stmt)
      if (d >= 0) {
        const cur_gid = scope_stack[scope_stack.length - 1]
        if (cur_gid && group_map.has(cur_gid)) group_map.get(cur_gid).dir = d
        else dir = d
        continue
      }
      after = asciiWord(stmt, 0, 'classdef')
      if (after >= 0) {
        const pair = parseIdRest(stmt, after)
        if (pair) class_map.set(pair[0], parseDecls(pair[1]))
        continue
      }
      after = asciiWord(stmt, 0, 'class')
      if (after >= 0) {
        parseClassList(stmt, after, node_map)
        continue
      }
      after = asciiWord(stmt, 0, 'style')
      if (after >= 0) {
        const pair = parseIdRest(stmt, after)
        if (pair) {
          const decl_li = parseDecls(pair[1]),
            prev = style_map.get(pair[0])
          style_map.set(pair[0], prev ? prev.concat(decl_li) : decl_li)
        }
        continue
      }
      if (isIgnoredStmt(stmt)) continue
      parseChain(stmt)
    }
    pos = next
  }
  if (!node_li.length) return null
  return { dir, node_li, node_map, edge_li, group_li, class_map, style_map }
}

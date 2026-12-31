import { asciiEq, asciiWord, nextLine, skipWs } from '../scan/_.js'
import { DIR_BT, DIR_LR, DIR_RL, DIR_TD, SH_RECT } from './const.js'
import { headerEnd } from './detect.js'
import { parseEdgeOp } from './edge.js'
import { nodeRead } from './node.js'
import { CC_PCT, STMT, idEnd, isIdChar, tokenEnd, unquote } from './scan.js'
import { parseDecls } from './style.js'

const CC_AMP = 38,
  parseIdRest = (stmt, after) => {
    const id_start = skipWs(stmt, after),
      id_end = idEnd(stmt, id_start)
    return id_end > id_start
      ? [stmt.slice(id_start, id_end), stmt.slice(id_end)]
      : null
  },
  DIR_MAP = /*#__PURE__*/ new Map([
    ['td', DIR_TD],
    ['tb', DIR_TD],
    ['bt', DIR_BT],
    ['lr', DIR_LR],
    ['rl', DIR_RL]
  ]),
  parseDirWord = (s, pos) =>
    DIR_MAP.get(s.slice(pos).trim().toLowerCase()) ?? -1,
  parseHeader = (stmt) => {
    const after = headerEnd(stmt, 0)
    if (after < 0) return -1
    return after === stmt.length ? DIR_TD : parseDirWord(stmt, after)
  },
  parseSubgraph = (stmt, after, auto_idx) => {
    const auto_id = '_g' + auto_idx,
      pair = parseIdRest(stmt, after)
    if (pair) {
      const [id, raw] = pair,
        title = raw.trim()
      if (!title) return [id, id]
      if (
        (title.startsWith('[') && title.endsWith(']')) ||
        (title.length > 1 && title.startsWith('"') && title.endsWith('"'))
      )
        return [id, title.slice(1, -1).trim()]
    }
    return [auto_id, unquote(stmt.slice(after).trim() || auto_id)]
  },
  IGNORED_LI = ['linkstyle', 'click', 'acctitle', 'accdescr'],
  classAdd = (node, cls) => {
    if (cls && !node.cls_li.includes(cls)) node.cls_li.push(cls)
  },
  parseClassList = (stmt, after, node_map) => {
    const body = stmt.slice(after).trim()
    let end = body.length
    while (end > 0 && isIdChar(body.charCodeAt(end - 1))) --end
    if (end <= 0 || end === body.length) return
    const cname = body.slice(end)
    for (const id of body.slice(0, end).split(',')) {
      const node = node_map.get(id.trim())
      if (node) classAdd(node, cname)
    }
  }

export const parseFlow = (src = '') => {
  let dir,
    auto_group = 0
  const edge_id_set = new Set(),
    node_map = new Map(),
    edge_li = [],
    group_map = new Map(),
    class_map = new Map(),
    style_map = new Map(),
    scope_stack = [''],
    ensureNode = (tok) => {
      const [id, shape, label, cls] = tok,
        scope = scope_stack.at(-1)
      let node = node_map.get(id)
      if (!node) {
        node = {
          id,
          label: id,
          shape: SH_RECT,
          parent: scope,
          cls_li: []
        }
        node_map.set(id, node)
      } else if (!node.parent) node.parent = scope
      if (label !== null) node.label = label
      if (shape >= 0) node.shape = shape
      classAdd(node, cls)
      return id
    },
    parseChain = (stmt) => {
      let cur = 0,
        left,
        op
      while (cur < stmt.length) {
        const right = []
        for (;;) {
          const tok = nodeRead(stmt, cur, edge_id_set)
          if (!tok) return
          right.push(ensureNode(tok))
          cur = skipWs(stmt, tok[4])
          if (stmt.charCodeAt(cur) !== CC_AMP) break
          cur = skipWs(stmt, cur + 1)
        }
        if (op)
          for (const from of left)
            for (const to of right)
              edge_li.push([from, to, op[0], op[1], op[2], op[3]])
        if (cur === stmt.length) return
        const end = idEnd(stmt, cur)
        if (end > cur && stmt[end] === '@') {
          edge_id_set.add(stmt.slice(cur, end))
          cur = end + 1
        }
        op = parseEdgeOp(stmt, cur)
        if (!op) return
        left = right
        cur = skipWs(stmt, op[4])
      }
    }

  for (let pos = 0; pos < src.length;) {
    const end = tokenEnd(src, pos, STMT),
      stmt = src.slice(pos, end).trim()
    pos = src.charCodeAt(end) === CC_PCT ? nextLine(src, end)[1] : end + 1
    if (!stmt) continue
    if (dir === undefined) {
      dir = parseHeader(stmt)
      if (dir < 0) return null
      continue
    }
    if (stmt.length === 3 && asciiEq(stmt, 0, 'end')) {
      if (scope_stack.length > 1) scope_stack.pop()
      continue
    }
    let after = asciiWord(stmt, 0, 'subgraph')
    if (after >= 0) {
      const [gid, glabel] = parseSubgraph(stmt, after, ++auto_group),
        parent = scope_stack.at(-1)
      if (!group_map.has(gid)) {
        const grp = { id: gid, label: glabel, parent, dir: -1 }
        group_map.set(gid, grp)
      }
      scope_stack.push(gid)
      continue
    }
    after = asciiWord(stmt, 0, 'direction')
    const d = after < 0 ? -1 : parseDirWord(stmt, after)
    if (d >= 0) {
      const group = group_map.get(scope_stack.at(-1))
      if (group) group.dir = d
      else dir = d
      continue
    }
    after = asciiWord(stmt, 0, 'class')
    if (after >= 0) {
      parseClassList(stmt, after, node_map)
      continue
    }
    const def = asciiWord(stmt, 0, 'classdef')
    after = def < 0 ? asciiWord(stmt, 0, 'style') : def
    if (after >= 0) {
      const pair = parseIdRest(stmt, after)
      if (pair) {
        const [id, raw] = pair,
          decl_li = parseDecls(raw)
        if (def >= 0) class_map.set(id, decl_li)
        else {
          const prev = style_map.get(id)
          if (prev) prev.push(...decl_li)
          else style_map.set(id, decl_li)
        }
      }
      continue
    }
    if (IGNORED_LI.some((word) => asciiWord(stmt, 0, word) >= 0)) continue
    parseChain(stmt)
  }
  if (!node_map.size) return null
  return {
    dir,
    node_li: [...node_map.values()],
    node_map,
    edge_li,
    group_li: [...group_map.values()],
    class_map,
    style_map
  }
}

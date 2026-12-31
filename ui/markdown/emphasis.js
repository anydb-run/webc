import { STAR, TILDE, UNDER, isAsciiPunct, isWs } from '../scan/_.js'
import { N_DEL, N_EM, N_STRONG, N_TEXT } from './const.js'

const OPEN = 1,
  CLOSE = 2,
  PENDING = 0,
  LEN = 1,
  CLASSES = 6,
  flank = (src, start, end, cc) => {
    const prev = start ? src.charCodeAt(start - 1) : 32,
      next = end < src.length ? src.charCodeAt(end) : 32,
      prev_ws = isWs(prev),
      next_ws = isWs(next),
      prev_punct = isAsciiPunct(prev),
      next_punct = isAsciiPunct(next),
      left = !next_ws && (!next_punct || prev_ws || prev_punct),
      right = !prev_ws && (!prev_punct || next_ws || next_punct)
    if (cc === UNDER && left && right)
      return (prev_punct ? OPEN : 0) | (next_punct ? CLOSE : 0)
    return (left ? OPEN : 0) | (right ? CLOSE : 0)
  },
  openerFind = (nodes, stack, cc, flags, mod, stop) => {
    for (let i = stack.length - 1; i >= 0; --i) {
      const [, , marker, other, rem, pos] = nodes[stack[i]]
      if (pos < stop) break
      if (marker !== cc) continue
      // Only nonzero complementary residues violate the rule of three.
      if (mod + rem === 3 && (other & CLOSE || flags & OPEN)) continue
      return i
    }
    return -1
  }

export const pushText = (nodes, text) => {
    if (!text) return
    const last = nodes[nodes.length - 1]
    if (last && last[0] === N_TEXT) last[1] += text
    else nodes.push([N_TEXT, text])
  },
  // Unpaired markers become literal text when their containing span closes.
  compact = (nodes) => {
    let write = 0
    for (let i = 0; i < nodes.length; ++i) {
      let node = nodes[i]
      if (node[0] === PENDING)
        node = [N_TEXT, String.fromCharCode(node[2]).repeat(node[LEN])]
      if (node[0] === N_TEXT && write && nodes[write - 1][0] === N_TEXT)
        nodes[write - 1][1] += node[1]
      else nodes[write++] = node
    }
    nodes.length = write
    return nodes
  }

// Keep the output prefix stable. Only the suffix after a matched opener moves.
export const emphasis = (nodes) => {
  const stack = []
  let floor
  return (src, start, end, cc) => {
    const flags = flank(src, start, end, cc),
      mod = (end - start) % 3
    let len = end - start
    if (flags & CLOSE && stack.length) {
      // Each marker has six closer classes: opening capability x length modulo 3.
      const group = cc === STAR ? 0 : cc === UNDER ? 1 : 2,
        key = group * CLASSES + (flags & OPEN) * 3 + mod,
        stop = floor?.[key] ?? 0
      while (stack.length) {
        const index = openerFind(nodes, stack, cc, flags, mod, stop)
        if (index < 0) {
          floor ??= new Uint32Array(3 * CLASSES)
          floor[key] = start
          break
        }
        const at = stack[index],
          open = nodes[at],
          take = open[LEN] >= 2 && len >= 2 ? 2 : 1,
          tag = cc === TILDE ? N_DEL : take === 2 ? N_STRONG : N_EM,
          inner = nodes.length === at + 2 ? [nodes.pop()] : nodes.splice(at + 1)
        if (index + 1 < stack.length) {
          compact(inner)
          stack.length = index + 1
        }
        open[LEN] -= take
        if (!open[LEN]) {
          stack.pop()
          nodes.pop()
        }
        nodes.push([tag, inner])
        len -= take
        if (!len) return
      }
    }
    if (flags & OPEN) {
      stack.push(nodes.length)
      nodes.push([PENDING, len, cc, flags, mod, start])
    } else pushText(nodes, src.slice(end - len, end))
  }
}

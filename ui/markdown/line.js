import { TICK, TILDE, isHorizWs, runEnd, skipWs } from '../scan/_.js'

export const blockPrefix = (line) => {
    let pos = 0
    while (pos < 4 && line.charCodeAt(pos) === 32) ++pos
    return pos === 4 || line.charCodeAt(pos) === 9 ? -1 : pos
  },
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
    const pos = blockPrefix(line)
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
  }

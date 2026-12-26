import {
  BACKSLASH,
  LF,
  LT,
  GT,
  LPAREN,
  RPAREN,
  LBRACKET,
  RBRACKET,
  TICK,
  isWs,
  pairEnd,
  runEnd,
  scanWhile
} from '../scan/_.js'

export const codeClose = (src, from, width) => {
    let i = src.indexOf('`', from)
    while (i >= 0) {
      const end = runEnd(src, i, TICK)
      if (end - i === width) return i
      i = src.indexOf('`', end)
    }
    return -1
  },
  // Skip complete code spans when scanning link labels and table cells.
  skipCode = (src, i, cc) => {
    if (cc !== TICK) return i
    const end = runEnd(src, i, TICK),
      width = end - i,
      close = codeClose(src, end, width)
    return (close < 0 ? end : close + width) - 1
  }

const labelEnd = (src, start) =>
    pairEnd(src, start, LBRACKET, RBRACKET, skipCode),
  quotedEnd = (src, i, close) => {
    for (; i < src.length; ++i) {
      const cc = src.charCodeAt(i)
      if (cc === close) return i
      if (close === GT && (cc === LF || cc === LT)) break
      if (cc === BACKSLASH) ++i
    }
    return -1
  },
  parseParenDest = (src, open) => {
    const pos = scanWhile(src, open + 1, isWs),
      angle = src.charCodeAt(pos) === LT,
      start = angle ? pos + 1 : pos,
      end = angle
        ? quotedEnd(src, start, GT)
        : pairEnd(src, start, LPAREN, RPAREN, undefined, isWs)
    if (end < 0) return
    let i = scanWhile(src, angle ? end + 1 : end, isWs),
      title = ''
    const q = src.charCodeAt(i)
    if (q !== RPAREN) {
      if (q !== 34 && q !== 39 && q !== LPAREN) return
      const close = quotedEnd(src, i + 1, q === LPAREN ? RPAREN : q)
      if (close < 0) return
      title = src.slice(i + 1, close)
      i = scanWhile(src, close + 1, isWs)
      if (src.charCodeAt(i) !== RPAREN) return
    }
    return [i + 1, src.slice(start, end), title]
  },
  resolveRefDest = (src, open, close, ref_map) => {
    const [end, key] = referenceLabel(src, open, close),
      found = ref_map.get(key)
    if (found) return [end, found.url, found.title]
  }

// Share full, collapsed and shortcut reference labels with the Markdown exporter.
export const referenceLabel = (src, open, close = labelEnd(src, open + 1)) => {
  if (close < 0) return [open + 1, '']
  const ref_end =
      src.charCodeAt(close + 1) === LBRACKET ? labelEnd(src, close + 2) : -1,
    key = (
      ref_end > close + 2
        ? src.slice(close + 2, ref_end)
        : src.slice(open + 1, close)
    )
      .trim()
      .toLowerCase()
  return [ref_end < 0 ? close + 1 : ref_end + 1, key]
}

export const linkScan = (src, ref_map) => {
  const last_url = src.lastIndexOf(')'),
    last_label = ref_map.size
      ? src.lastIndexOf(']')
      : src.lastIndexOf('](', last_url)
  return (open) => {
    if (open >= last_label) return
    const close = labelEnd(src, open + 1)
    if (close < 0) return
    const dest =
      (close + 1 < last_url &&
        src.charCodeAt(close + 1) === LPAREN &&
        parseParenDest(src, close + 1)) ||
      (ref_map.size && resolveRefDest(src, open, close, ref_map))
    if (!dest) return
    dest.push(src.slice(open + 1, close))
    return dest
  }
}

import {
  BACKSLASH,
  CR,
  LF,
  LPAREN,
  RPAREN,
  TICK,
  UNDER,
  isAlnum
} from '../scan/_.js'

const CC_QUOTE = 34,
  CC_COMMA = 44,
  CC_SEMI = 59,
  CC_AT = 64,
  FIELD = 1

export const CC_PCT = 37,
  CC_DASH = 45,
  CC_DOT = 46,
  STMT = 0,
  DELIM = 2,
  unquote = (s) => {
    const first = s.charCodeAt(0)
    return s.length >= 2 &&
      (first === CC_QUOTE || first === TICK) &&
      first === s.charCodeAt(s.length - 1)
      ? s.slice(1, -1)
      : s
  },
  isIdChar = (cc) =>
    isAlnum(cc) || cc === UNDER || cc === CC_DASH || cc === CC_DOT,
  // A dash belongs to the ID unless it opens a solid or dotted connector.
  idEnd = (s, i) => {
    while (isIdChar(s.charCodeAt(i))) {
      if (
        s.charCodeAt(i) === CC_DASH &&
        (s[i + 1] === '-' || s[i + 1] === '.') &&
        '-.> \t'.includes(s[i + 2])
      )
        break
      ++i
    }
    return i
  },
  // A positive quote is the closing delimiter. Its negative escapes one character.
  tokenEnd = (s, i, mode, close) => {
    let quote = 0,
      depth = 0
    for (; i < s.length; ++i) {
      const cc = s.charCodeAt(i)
      if (quote) {
        if (quote < 0) quote = -quote
        else if (cc === BACKSLASH) quote = -quote
        else if (cc === quote) quote = 0
      } else if (cc === CC_QUOTE || cc === TICK) quote = cc
      else if (mode === STMT) {
        if (cc === CC_AT && s[i + 1] === '{') i = tokenEnd(s, i + 2, DELIM, '}')
        else if (
          cc === CC_SEMI ||
          cc === LF ||
          cc === CR ||
          (cc === CC_PCT && s.charCodeAt(i + 1) === CC_PCT)
        )
          break
      } else if (mode === FIELD) {
        if (cc === LPAREN) ++depth
        else if (cc === RPAREN && depth) --depth
        else if (!depth && cc === CC_COMMA) break
      } else if (s.startsWith(close, i)) break
    }
    return i
  },
  fieldEach = (raw, visit) => {
    for (let start = 0; start < raw.length;) {
      const end = tokenEnd(raw, start, FIELD),
        field = raw.slice(start, end),
        colon = field.indexOf(':')
      if (colon > 0)
        visit(
          field.slice(0, colon).trim().toLowerCase(),
          field.slice(colon + 1).trim()
        )
      start = end + 1
    }
  }

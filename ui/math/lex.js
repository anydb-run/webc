import {
  BACKSLASH,
  CR,
  LF,
  pairEnd,
  isAlpha,
  isDigit,
  scanWhile
} from '../scan/_.js'
import { ERR_MISSING_BRACE } from './const/err.js'
import {
  TOK_CMD,
  TOK_DOT,
  TOK_EOF,
  TOK_IDENT,
  TOK_LBRACE,
  TOK_NUM,
  TOK_RIGHT,
  TOK_RBRACE
} from './const/tok.js'

const space = (cc) => cc <= 32,
  newline = (cc) => cc === LF || cc === CR

export const cleanTex = (src) => {
    if (!src.includes('\n') && !src.includes('\r')) return src
    let out = '',
      start = 0
    for (let i = 0; i < src.length; ++i) {
      if (!newline(src.charCodeAt(i))) continue
      out += src.slice(start, i) + ' '
      start = scanWhile(src, i + 1, newline)
      i = start - 1
    }
    return out + src.slice(start)
  },
  numberAt = (src, pos, cc = src.charCodeAt(pos)) =>
    isDigit(cc) || (cc === TOK_DOT && isDigit(src.charCodeAt(pos + 1))),
  // Keep one lookahead. pos points just past it, including for control words.
  next = (s, pos = s.pos) => {
    const { src } = s,
      start = scanWhile(src, pos, space)
    if (start === src.length) {
      s.type = TOK_EOF
      s.val = ''
      s.pos = start
      return
    }
    const cc = src.codePointAt(start)
    let end = start + (cc > 65535 ? 2 : 1)
    if (cc === BACKSLASH && end < src.length) {
      const from = end
      end = isAlpha(src.charCodeAt(from))
        ? scanWhile(src, from + 1, isAlpha)
        : from + (src.codePointAt(from) > 65535 ? 2 : 1)
      s.val = src.slice(from, end)
      s.type = s.val === 'right' ? TOK_RIGHT : TOK_CMD
    } else {
      s.type = isAlpha(cc) ? TOK_IDENT : numberAt(src, start, cc) ? TOK_NUM : cc
      s.val = cc > 65535 ? src.slice(start, end) : src[start]
    }
    s.pos = end
  },
  // A bare argument takes one digit (e.g. \frac12). Only scan a full number in a list.
  numberRead = (s) => {
    const { src, pos } = s
    let end = scanWhile(src, pos, isDigit)
    if (
      s.val !== '.' &&
      src.charCodeAt(end) === TOK_DOT &&
      isDigit(src.charCodeAt(end + 1))
    ) {
      end = scanWhile(src, end + 2, isDigit)
    }
    s.pos = end
    if (end !== pos) s.val = src.slice(pos - 1, end)
  },
  // Raw text and environment names bypass math tokenization.
  braceRead = (s, name) => {
    const { src, pos } = s
    if (s.type !== TOK_LBRACE) throw [ERR_MISSING_BRACE, name]
    const end = pairEnd(src, pos, TOK_LBRACE, TOK_RBRACE)
    if (end < 0) throw [ERR_MISSING_BRACE, name]
    next(s, end + 1)
    return src.slice(pos, end)
  }

import {
  LBRACKET,
  RBRACKET,
  STAR,
  UNDER as TOK_SUB,
  skipWs
} from '../scan/_.js'
import { braceRead, next, numberRead, numberAt } from './lex.js'
import {
  ERR_EXTRA_END,
  ERR_MISSING_END,
  ERR_UNEXPECTED_TOKEN,
  ERR_EXTRA_RIGHT,
  ERR_MISSING_BRACE,
  ERR_MISSING_RIGHT,
  ERR_UNKNOWN_CMD
} from './const/err.js'
import {
  SYM_MAP,
  MENCLOSE_MAP,
  FONT_MAP,
  CHAR_MAP,
  ACCENT_MAP
} from './const/sym.js'
import {
  TOK_CMD,
  TOK_IDENT,
  TOK_LBRACE,
  TOK_NUM,
  TOK_EOF,
  TOK_CELL,
  TOK_PRIME,
  TOK_RIGHT,
  TOK_RBRACE,
  TOK_SUP
} from './const/tok.js'
import {
  LIMIT_AUTO,
  LIMIT_OVER,
  LIMIT_SIDE,
  TYPE_FRAC,
  TYPE_FUNC,
  TYPE_GROUP,
  TYPE_IDENT,
  TYPE_LEFT_RIGHT,
  TYPE_LINEBREAK,
  TYPE_MATRIX,
  TYPE_MENCLOSE,
  TYPE_MPHANTOM,
  TYPE_MROOT,
  TYPE_MSQRT,
  TYPE_NUM,
  TYPE_OP,
  TYPE_SPACE,
  TYPE_SCRIPT,
  TYPE_TEXT
} from './const/type.js'

const atCmd = (s, name) => s.type === TOK_CMD && s.val === name,
  take = (s, type) => {
    if (s.type !== type) return false
    next(s)
    return true
  },
  delim = (s) => {
    const { type, val } = s
    if (type === TOK_EOF) throw [ERR_MISSING_RIGHT, val]
    next(s)
    if (val === '.')
      return [TYPE_OP, '', ' fence="true" stretchy="true" symmetric="true"']
    return [TYPE_OP, val === '<' ? '⟨' : val === '>' ? '⟩' : val]
  },
  fence = (s) => {
    const body_li = list(s, TOK_RIGHT, undefined, [delim(s)])
    body_li.push(delim(s))
    return [TYPE_LEFT_RIGHT, body_li]
  },
  optionSkip = (s) => {
    if (!take(s, LBRACKET)) return
    while (!take(s, RBRACKET)) {
      if (s.type === TOK_EOF) throw [ERR_MISSING_BRACE, ']']
      next(s)
    }
  },
  lineSkip = (s) => {
    take(s, STAR)
    if (s.type === LBRACKET && numberAt(s.src, skipWs(s.src, s.pos)))
      optionSkip(s)
  },
  matrix = (s, name, env) => {
    const row_li = []
    let row = [],
      cell = []
    while (env ? !atCmd(s, 'end') : s.type !== TOK_RBRACE) {
      if (s.type === TOK_EOF)
        throw [env ? ERR_MISSING_END : ERR_MISSING_BRACE, name]
      const line = atCmd(s, '\\')
      if (line || s.type === TOK_CELL) {
        next(s)
        row.push(cell)
        cell = []
        if (line) {
          lineSkip(s)
          row_li.push(row)
          row = []
        }
      } else cell.push(grab(s))
    }
    next(s)
    if (env && braceRead(s, 'end').trim() !== name) throw [ERR_EXTRA_END, 'end']
    if (cell.length || row.length) {
      row.push(cell)
      row_li.push(row)
    }
    return [TYPE_MATRIX, name, row_li]
  },
  begin = (s) => {
    const name = braceRead(s, 'begin').trim()
    if (name === 'array') {
      optionSkip(s)
      if (s.type === TOK_LBRACE) braceRead(s, name)
      else atom(s)
    }
    return matrix(s, name, true)
  },
  text = (s) => {
    if (s.type !== TOK_LBRACE) {
      return [TYPE_TEXT, plain(atom(s))]
    }
    const val = braceRead(s, 'text')
    let end = val.indexOf('\\\\')
    if (end < 0) return val ? [TYPE_TEXT, val] : [TYPE_GROUP, []]
    const node_li = []
    let start = 0
    while (end >= 0) {
      if (start < end) node_li.push([TYPE_TEXT, val.slice(start, end)])
      node_li.push([TYPE_LINEBREAK])
      start = end + 2
      end = val.indexOf('\\\\', start)
    }
    if (start < val.length) node_li.push([TYPE_TEXT, val.slice(start)])
    return [TYPE_GROUP, node_li]
  },
  plain = ([type, val]) => {
    if (type === TYPE_GROUP) {
      let out = ''
      for (const node of val) out += plain(node)
      return out
    }
    if (val?.constructor !== String) throw [ERR_UNEXPECTED_TOKEN, 'text']
    return val
  },
  command = (s, name, attr) => {
    const sym = SYM_MAP[name]
    if (sym)
      return attr && sym[0] === TYPE_IDENT ? [TYPE_IDENT, sym[1], attr] : sym
    const font = FONT_MAP[name]
    if (font) return atom(s, attr || font)
    const accent = ACCENT_MAP[name.startsWith('wide') ? name.slice(4) : name]
    if (accent) return [TYPE_SCRIPT, atom(s, attr), null, accent, LIMIT_OVER]
    const style = MENCLOSE_MAP[name]
    if (style) return [TYPE_MENCLOSE, style, atom(s)]
    switch (name) {
      case '\\':
        lineSkip(s)
        return [TYPE_LINEBREAK]
      case 'text':
      case 'textrm':
      case 'textbf':
      case 'textit':
      case 'textsf':
      case 'texttt':
        return text(s)
      case 'frac':
      case 'dfrac':
      case 'tfrac':
      case 'cfrac':
        return [TYPE_FRAC, atom(s), atom(s)]
      case 'stackrel':
      case 'overset':
      case 'underset': {
        const mark = atom(s),
          base = atom(s, attr)
        return name === 'underset'
          ? [TYPE_SCRIPT, base, mark, null, LIMIT_OVER]
          : [TYPE_SCRIPT, base, null, mark, LIMIT_OVER]
      }
      case 'operatorname':
        take(s, STAR)
        return [TYPE_FUNC, plain(atom(s))]
      case 'tag':
      case 'pmod': {
        const mod = name === 'pmod',
          node_li = [[TYPE_SPACE, mod ? '8px' : '2em'], CHAR_MAP['(']]
        if (mod) node_li.push([TYPE_TEXT, 'mod'], [TYPE_SPACE, '4px'])
        node_li.push(atom(s, attr), CHAR_MAP[')'])
        return [TYPE_GROUP, node_li]
      }
      case 'sqrt': {
        if (!take(s, LBRACKET)) return [TYPE_MSQRT, atom(s)]
        const index = [TYPE_GROUP, list(s, RBRACKET)]
        return [TYPE_MROOT, atom(s), index]
      }
      case 'left':
        return fence(s)
      case 'phantom':
        return [TYPE_MPHANTOM, atom(s)]
      case 'begin':
        return begin(s)
      case 'matrix':
      case 'pmatrix':
      case 'bmatrix':
      case 'vmatrix':
      case 'Vmatrix':
      case 'cases':
      case 'array':
        return take(s, TOK_LBRACE)
          ? matrix(s, name, false)
          : [TYPE_MATRIX, name, [[[atom(s)]]]]
      case 'end':
        throw [ERR_EXTRA_END, name]
      default:
        throw [ERR_UNKNOWN_CMD, '\\' + name]
    }
  },
  atom = (s, attr) => {
    const { type, val } = s
    if (type === TOK_RIGHT) throw [ERR_EXTRA_RIGHT, val]
    if (
      type === TOK_EOF ||
      type === TOK_RBRACE ||
      type === TOK_SUB ||
      type === TOK_SUP
    )
      throw [ERR_UNEXPECTED_TOKEN, val]
    next(s)
    switch (type) {
      case TOK_NUM:
      case TOK_IDENT: {
        const kind = type === TOK_NUM ? TYPE_NUM : TYPE_IDENT
        return attr ? [kind, val, attr] : [kind, val]
      }
      case TOK_CMD:
        return command(s, val, attr)
      case TOK_LBRACE:
        return [TYPE_GROUP, list(s, TOK_RBRACE, attr)]
      default:
        return CHAR_MAP[val] ?? [TYPE_OP, val]
    }
  },
  grab = (s, attr) => {
    if (s.type === TOK_NUM) numberRead(s)
    const base = atom(s, attr)
    let limits = LIMIT_AUTO,
      sub,
      sup
    if (s.type === TOK_CMD) {
      if (s.val === 'limits') limits = LIMIT_OVER
      else if (s.val === 'nolimits') limits = LIMIT_SIDE
      if (limits) next(s)
    }
    while (s.type === TOK_SUB || s.type === TOK_SUP || s.type === TOK_PRIME) {
      const type = s.type
      next(s)
      if (type === TOK_SUB) sub = atom(s)
      else if (type === TOK_SUP) sup = atom(s)
      else {
        let count = 1
        while (take(s, TOK_PRIME)) ++count
        sup = [TYPE_OP, '′'.repeat(count)]
      }
    }
    return sub || sup ? [TYPE_SCRIPT, base, sub, sup, limits] : base
  },
  list = (s, stop, attr, node_li = []) => {
    while (s.type !== stop) {
      if (s.type === TOK_EOF || s.type === TOK_RBRACE) {
        if (stop === TOK_RIGHT) throw [ERR_MISSING_RIGHT, node_li[0]]
        if (s.type === TOK_EOF)
          throw [ERR_MISSING_BRACE, String.fromCharCode(stop)]
        throw [ERR_UNEXPECTED_TOKEN, s.val]
      }
      node_li.push(grab(s, attr))
    }
    next(s)
    return node_li
  }

// Emit complete top-level nodes immediately. Only groups need a node list.
export default (src, emit) => {
  const s = { src, pos: 0, type: TOK_EOF, val: '' }
  next(s)
  let out = ''
  while (s.type !== TOK_EOF) out += emit(grab(s))
  return out
}

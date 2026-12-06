import {
  ATTR_BOLD,
  ATTR_BOLD_ITALIC,
  ATTR_DOUBLE_STRUCK,
  ATTR_FRAKTUR,
  ATTR_ITALIC,
  ATTR_MONOSPACE,
  ATTR_NORMAL,
  ATTR_SANSSERIF,
  ATTR_SCRIPT,
  ATTR_STRETCHY_FALSE
} from './const/attr.js'
import {
  ERR_EXTRA_END,
  ERR_EXTRA_RIGHT,
  ERR_MISSING_BRACE,
  ERR_MISSING_RIGHT,
  ERR_UNKNOWN_CMD
} from './const/err.js'
import { SYM_MAP } from './const/sym.js'
import {
  TOK_CMD,
  TOK_IDENT,
  TOK_LBRACE,
  TOK_NUM,
  TOK_OP,
  TOK_RBRACE,
  TOK_SUB,
  TOK_SUP
} from './const/tok.js'
import {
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
  TYPE_OVERLINE,
  TYPE_SPACE,
  TYPE_SUB,
  TYPE_SUP,
  TYPE_SUPSUB,
  TYPE_TEXT
} from './const/type.js'

const MENCLOSE_MAP = {
    __proto__: null,
    boxed: 1,
    cancel: 2,
    sout: 3
  },
  CHAR_MAP = {
    '-': [TYPE_OP, '−'],
    '*': [TYPE_OP, '∗'],
    '/': [TYPE_OP, '/', ATTR_NORMAL],
    '|': [TYPE_OP, '|', ATTR_NORMAL + ' lspace="0px" rspace="0px"'],
    '.': [TYPE_OP, '.', ATTR_NORMAL],
    "'": [TYPE_OP, '′']
  },
  at = (tokens, idx, type, val) =>
    tokens[idx] === type && tokens[idx + 1] === val,
  th = (code) => (_tokens, _ref, _val, name) => {
    throw [code, name]
  },
  delim = (tokens, ref) => {
    const idx = ref[0]
    if (tokens[idx] == null) return null
    ref[0] += 2
    const val = tokens[idx + 1]
    if (val === '.') {
      return [TYPE_OP, '', ' fence="true" stretchy="true" symmetric="true"']
    }
    return [
      TYPE_OP,
      val === '<'
        ? '⟨'
        : val === '>'
          ? '⟩'
          : val[0] === '\\'
            ? val.slice(1)
            : val
    ]
  },
  opt = (tokens, ref, check_num) => {
    let idx = ref[0]
    if (
      at(tokens, idx, TOK_OP, '[') &&
      (!check_num || tokens[idx + 2] === TOK_NUM)
    ) {
      idx += 2
      while (tokens[idx] > 0 && !at(tokens, idx, TOK_OP, ']')) idx += 2
      if (tokens[idx] > 0) idx += 2
      ref[0] = idx
    }
  },
  brace = (tokens, ref) => {
    let idx = ref[0],
      str = ''
    if (tokens[idx] === TOK_LBRACE) {
      idx += 2
      for (; tokens[idx] > 0 && tokens[idx] !== TOK_RBRACE; idx += 2) {
        str += tokens[idx + 1]
      }
      if (tokens[idx] > 0) idx += 2
      ref[0] = idx
    }
    return str
  },
  rows = (tokens, ref, end_check, env) => {
    const row_li = []
    let row = [],
      cell = []
    while (tokens[ref[0]] > 0) {
      const type = tokens[ref[0]],
        val = tokens[ref[0] + 1]
      if (!end_check && type === TOK_RBRACE) break
      if (end_check && type === TOK_CMD && val === '\\end') {
        const pos = ref[0]
        ref[0] += 2
        const end = brace(tokens, ref)
        if (end === env) break
        ref[0] = pos
      }
      if (val === '&' || val === '\\\\') {
        ref[0] += 2
        row.push(cell)
        cell = []
        if (val === '\\\\') {
          opt(tokens, ref, 1)
          row_li.push(row)
          row = []
        }
        continue
      }
      const node = grab(tokens, ref)
      if (node) cell.push(node)
    }
    if (cell.length) row.push(cell)
    if (row.length) row_li.push(row)
    if (
      row_li.length &&
      !row_li[row_li.length - 1][1] &&
      !row_li[row_li.length - 1][0][0]
    ) {
      row_li.pop()
    }
    return row_li
  },
  matrix = (tokens, ref, name) => {
    if (tokens[ref[0]] === TOK_LBRACE) {
      ref[0] += 2
      const res_li = rows(tokens, ref, 0, name)
      if (tokens[ref[0]] > 0) ref[0] += 2
      return [TYPE_MATRIX, name, res_li]
    }
    const node = readTok(tokens, ref, 1)
    return node ? [TYPE_MATRIX, name, [[[node]]]] : null
  },
  txt = (tokens, ref) => {
    if (tokens[ref[0]] === TOK_LBRACE) {
      const val = brace(tokens, ref)
      if (val === '') return [TYPE_GROUP, []]
      const part_li = val.split('\\\\')
      if (part_li.length > 1) {
        return [
          TYPE_GROUP,
          part_li.flatMap((p, i) => [
            ...(i ? [[TYPE_LINEBREAK]] : []),
            ...(p ? [[TYPE_TEXT, p]] : [])
          ])
        ]
      }
      return [TYPE_TEXT, val]
    }
    const node = readTok(tokens, ref, 1)
    if (node) return [TYPE_TEXT, node[1]]
    throw [ERR_MISSING_BRACE, 'text']
  },
  begin = (tokens, ref, val) => {
    if (tokens[ref[0]] === TOK_LBRACE) {
      const env = brace(tokens, ref)
      if (env === 'array') {
        opt(tokens, ref)
        if (tokens[ref[0]] === TOK_LBRACE) brace(tokens, ref)
        else readTok(tokens, ref)
      }
      return [TYPE_MATRIX, env, rows(tokens, ref, 1, env)]
    }
    return [TYPE_IDENT, val]
  },
  sqrt = (tokens, ref) => {
    if (at(tokens, ref[0], TOK_OP, '[')) {
      ref[0] += 2
      const node_li = []
      while (tokens[ref[0]] > 0 && !at(tokens, ref[0], TOK_OP, ']')) {
        const node = grab(tokens, ref)
        if (node) node_li.push(node)
      }
      if (tokens[ref[0]] === TOK_OP) ref[0] += 2
      return [TYPE_MROOT, readTok(tokens, ref, 1), [TYPE_GROUP, node_li]]
    }
    return [TYPE_MSQRT, readTok(tokens, ref, 1)]
  },
  fence = (tokens, ref) => {
    const left = delim(tokens, ref),
      body_li = parse(tokens, ref)
    if (at(tokens, ref[0], TOK_CMD, '\\right')) {
      ref[0] += 2
      return [
        TYPE_LEFT_RIGHT,
        [left, ...body_li, delim(tokens, ref)].filter(Boolean)
      ]
    }
    throw [ERR_MISSING_RIGHT, left]
  },
  fontNode = (node, attr) => {
    if (!node) return node
    const [type, val] = node
    if (type === TYPE_IDENT || type === TYPE_NUM) return [type, val, attr]
    if (type === TYPE_GROUP) return [type, val.map((n) => fontNode(n, attr))]
    if ((type >= TYPE_SUP && type <= TYPE_SUPSUB) || type === TYPE_OVERLINE) {
      const res = [...node]
      res[1] = fontNode(res[1], attr)
      return res
    }
    return node
  },
  mathFont = (attr) => (tokens, ref) => fontNode(readTok(tokens, ref, 1), attr),
  accent = (op) => (tokens, ref) => [
    TYPE_OVERLINE,
    readTok(tokens, ref, 1),
    op
  ],
  over = accent('¯'),
  stack = (type) => (tokens, ref) => {
    const top = readTok(tokens, ref, 1)
    return [type, readTok(tokens, ref, 1), top, 1]
  },
  mover = stack(TYPE_SUP),
  munder = stack(TYPE_SUB),
  frac = (tokens, ref) => [
    TYPE_FRAC,
    readTok(tokens, ref, 1),
    readTok(tokens, ref, 1)
  ],
  phantom = (tokens, ref) => [TYPE_MPHANTOM, readTok(tokens, ref, 1)],
  pmod = (tokens, ref) => [
    TYPE_GROUP,
    [
      [TYPE_SPACE, '8px'],
      CHAR_MAP['('],
      [TYPE_TEXT, 'mod'],
      [TYPE_SPACE, '4px'],
      readTok(tokens, ref, 1),
      CHAR_MAP[')']
    ]
  ],
  CMD_MAP = {
    __proto__: null,
    '\\': (tokens, ref) => {
      if (at(tokens, ref[0], TOK_OP, '*')) ref[0] += 2
      opt(tokens, ref, 1)
      return [TYPE_LINEBREAK]
    },
    text: txt,
    frac,
    dfrac: frac,
    tfrac: frac,
    cfrac: frac,
    overline: over,
    bar: over,
    hat: accent('^'),
    tilde: accent('~'),
    vec: accent('→'),
    dot: accent('˙'),
    ddot: accent('¨'),
    check: accent('ˇ'),
    acute: accent('´'),
    grave: accent('`'),
    breve: accent('˘'),
    mathring: accent('˚'),
    stackrel: mover,
    overset: mover,
    underset: munder,
    mathbf: mathFont(ATTR_BOLD),
    boldsymbol: mathFont(ATTR_BOLD_ITALIC),
    bm: mathFont(ATTR_BOLD_ITALIC),
    mathrm: mathFont(ATTR_NORMAL),
    mathbb: mathFont(ATTR_DOUBLE_STRUCK),
    bb: mathFont(ATTR_DOUBLE_STRUCK),
    mathcal: mathFont(ATTR_SCRIPT),
    cal: mathFont(ATTR_SCRIPT),
    mathfrak: mathFont(ATTR_FRAKTUR),
    frak: mathFont(ATTR_FRAKTUR),
    mathsf: mathFont(ATTR_SANSSERIF),
    sf: mathFont(ATTR_SANSSERIF),
    mathtt: mathFont(ATTR_MONOSPACE),
    tt: mathFont(ATTR_MONOSPACE),
    mathit: mathFont(ATTR_ITALIC),
    it: mathFont(ATTR_ITALIC),
    rm: mathFont(ATTR_NORMAL),
    bf: mathFont(ATTR_BOLD),
    operatorname: (tokens, ref) => {
      if (at(tokens, ref[0], TOK_OP, '*')) ref[0] += 2
      const node = readTok(tokens, ref, 1)
      return [
        TYPE_FUNC,
        node
          ? node[0] === TYPE_GROUP
            ? node[1].map((n) => n[1]).join('')
            : node[1]
          : ''
      ]
    },
    tag: (tokens, ref) => [
      TYPE_GROUP,
      [
        [TYPE_SPACE, '2em'],
        CHAR_MAP['('],
        readTok(tokens, ref, 1),
        CHAR_MAP[')']
      ]
    ],
    sqrt,
    left: fence,
    phantom,
    pmod,
    begin,
    end: th(ERR_EXTRA_END),
    right: th(ERR_EXTRA_RIGHT)
  },
  // Dispatch table indexed by TOK_* numeric codes (0, 5, 6 unused)
  TOK_MAP = [
    ,
    (val) => [TYPE_NUM, val],
    (val) => [TYPE_IDENT, val],
    (val) => CHAR_MAP[val] ?? [TYPE_OP, val],
    (val, tokens, ref) => {
      const name = val.slice(1),
        handler = CMD_MAP[name] || CMD_MAP[name.replace(/^wide/, '')]
      if (handler) return handler(tokens, ref, val, name)
      if (/^(?:[pbvV]?matrix|cases|array)$/.test(name)) {
        const mat = matrix(tokens, ref, name)
        if (mat) return mat
      }
      if (MENCLOSE_MAP[name]) {
        return [TYPE_MENCLOSE, MENCLOSE_MAP[name], readTok(tokens, ref, 1)]
      }
      const sym = SYM_MAP[name]
      if (sym) return sym
      throw [ERR_UNKNOWN_CMD, val]
    },
    ,
    ,
    (_val, tokens, ref) => {
      const res = [TYPE_GROUP, parse(tokens, ref)]
      if (tokens[ref[0]] > 0) ref[0] += 2
      return res
    }
  ],
  readTok = (tokens, ref, split_num) => {
    const idx = ref[0],
      type = tokens[idx],
      offset = ref[1]
    if (!type) return null
    let val = tokens[idx + 1]
    if (offset) val = val.slice(offset)
    if (split_num && type === TOK_NUM && val[1]) {
      ref[1] = offset + 1
      val = val[0]
    } else {
      ref[0] += 2
      ref[1] = 0
    }
    return TOK_MAP[type](val, tokens, ref)
  },
  grab = (tokens, ref) => {
    const base = readTok(tokens, ref),
      idx = ref[0]
    if (!base) return null
    let limits =
        tokens[idx + 1] === '\\limits'
          ? 1
          : tokens[idx + 1] === '\\nolimits'
            ? 2
            : 0,
      sub,
      sup,
      type
    if (limits) ref[0] += 2
    while ((type = tokens[ref[0]]) > 0) {
      let count = 0
      for (; tokens[ref[0] + 1] === "'"; ref[0] += 2) ++count
      if (count) {
        sup = [TYPE_OP, '′'.repeat(count)]
        continue
      }
      if (type !== TOK_SUB && type !== TOK_SUP) break
      ref[0] += 2
      if (type === TOK_SUB) sub = readTok(tokens, ref, 1)
      else sup = readTok(tokens, ref, 1)
    }
    return sub
      ? sup
        ? [TYPE_SUPSUB, base, sub, sup, limits]
        : [TYPE_SUB, base, sub, limits]
      : sup
        ? [TYPE_SUP, base, sup, limits]
        : base
  },
  // Parse tokenized TeX stream into compact tuple AST
  parse = (tokens, ref) => {
    const node_li = []
    let type
    while ((type = tokens[ref[0]]) > 0) {
      if (type === TOK_RBRACE) break
      if (at(tokens, ref[0], TOK_CMD, '\\right')) break
      const node = grab(tokens, ref)
      if (node) node_li.push(node)
    }
    return node_li
  }

for (const c of '()[]') CHAR_MAP[c] = [TYPE_OP, c, ATTR_STRETCHY_FALSE]

export default parse

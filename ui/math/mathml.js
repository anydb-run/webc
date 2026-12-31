import { escHtml } from '../scan/_.js'
import {
  TYPE_IDENT,
  TYPE_NUM,
  TYPE_OP,
  TYPE_SCRIPT,
  TYPE_FRAC,
  TYPE_GROUP,
  TYPE_FUNC,
  TYPE_MSQRT,
  TYPE_MROOT,
  TYPE_LEFT_RIGHT,
  TYPE_MATRIX,
  TYPE_LINEBREAK,
  TYPE_TEXT,
  TYPE_SPACE,
  TYPE_MENCLOSE,
  TYPE_MPHANTOM,
  LIMIT_OVER
} from './const/type.js'
import { cleanTex } from './lex.js'
import parse from './parse.js'

const MROW = 'mrow',
  JUSTIFY = ' style="justify-items:',
  STYLE_START = JUSTIFY + 'start"',
  STYLE_LEFT = JUSTIFY + 'start;padding-left:0"',
  STYLE_RIGHT = JUSTIFY + 'end;padding-right:0"',
  STYLE_CASE = JUSTIFY + 'start;padding-right:0"',
  wrap = (name, inner, attr = '') =>
    '<' + name + attr + '>' + inner + '</' + name + '>',
  tag = (name, val, attr) => wrap(name, escHtml(val), attr),
  tblAttr = (align, space, row_space = '.2em', extra = '') =>
    extra +
    ' columnalign="' +
    align +
    '" rowspacing="' +
    row_space +
    '" columnspacing="' +
    space +
    '"',
  nest = (name, a, b) => wrap(name, row(a) + row(b)),
  join = (node_li) => {
    let out = ''
    for (const node of node_li) out += show(node)
    return out
  },
  flat = (node_li) => wrap(MROW, join(node_li)),
  large = ([type, val]) =>
    type === TYPE_OP
      ? val.length === 1 && '∑∏∐⋂⋃⨁⨂⋁⋀'.includes(val)
      : type === TYPE_FUNC &&
        (val === 'lim' ||
          val === 'max' ||
          val === 'min' ||
          val === 'sup' ||
          val === 'inf'),
  script = ([, base, sub, sup, limits]) => {
    const over = limits === LIMIT_OVER || (!limits && large(base))
    if (sub && sup)
      return wrap(
        over ? 'munderover' : 'msubsup',
        row(base) + row(sub) + row(sup)
      )
    return sub
      ? nest(over ? 'munder' : 'msub', base, sub)
      : nest(over ? 'mover' : 'msup', base, sup)
  },
  row = (n) => {
    const [type, val] = n
    if (type === TYPE_GROUP) return val.length === 1 ? row(val[0]) : flat(val)
    return type === TYPE_FUNC ? wrap(MROW, show(n)) : show(n)
  },
  alignAttr = (cols) => {
    let align = cols ? 'right' : '',
      space = ''
    for (let i = 1; i < cols; ++i) {
      align += i % 2 ? ' left' : ' right'
      if (i > 1) space += ' '
      space += i % 2 ? '0' : '2em'
    }
    return tblAttr(align, space, '.6em', ' displaystyle="true"')
  },
  relation = (cells) => {
    const n = cells[1]?.[0]
    return !n || (n[0] === TYPE_OP && '=<≤≥≠≈≡∝>'.includes(n[1]))
  },
  renderMatrix = ([, env, row_li]) => {
    const cases = env === 'cases',
      align = env.startsWith('align') || env === 'split',
      rel = cases && row_li.every(relation),
      even = cases
        ? rel
          ? STYLE_CASE
          : STYLE_START
        : align
          ? STYLE_RIGHT
          : '',
      odd = rel || align ? STYLE_LEFT : even
    let inner = '',
      cols = 0
    for (const cells of row_li) {
      let line = ''
      cols = Math.max(cols, cells.length)
      for (let i = 0; i < cells.length; ++i) {
        const cell = cells[i]
        line += wrap(
          'mtd',
          cell.length > 1 ? flat(cell) : join(cell),
          i % 2 ? odd : even
        )
      }
      inner += wrap('mtr', line)
    }
    const attr = cases
        ? tblAttr('left', rel ? '0' : '1em')
        : align
          ? alignAttr(cols)
          : '',
      tbl = wrap('mtable', inner, attr),
      idx = 'pbvVc'.indexOf(env[0])
    return idx >= 0
      ? wrap(
          MROW,
          tag('mo', '([|‖{'[idx]) +
            tbl +
            (idx < 4 ? tag('mo', ')]|‖'[idx]) : '')
        )
      : tbl
  },
  show = (node) => {
    const [type, val, arg] = node
    switch (type) {
      case TYPE_IDENT:
        return arg ? tag('mi', val, arg) : '<mi>' + escHtml(val) + '</mi>'
      case TYPE_NUM:
        return arg ? tag('mn', val, arg) : '<mn>' + val + '</mn>'
      case TYPE_OP:
        return arg ? tag('mo', val, arg) : '<mo>' + escHtml(val) + '</mo>'
      case TYPE_SCRIPT:
        return script(node)
      case TYPE_GROUP:
        return join(val)
      case TYPE_FUNC:
        return tag('mi', val) + wrap('mo', '\u2061')
      case TYPE_FRAC:
        return nest('mfrac', val, arg)
      case TYPE_MSQRT:
        return wrap('msqrt', row(val))
      case TYPE_MROOT:
        return nest('mroot', val, arg)
      case TYPE_LEFT_RIGHT:
        return flat(val)
      case TYPE_MATRIX:
        return renderMatrix(node)
      case TYPE_LINEBREAK:
        return wrap('mspace', '', ' linebreak="newline"')
      case TYPE_TEXT:
        return tag('mtext', val.replaceAll(' ', '\u00A0'))
      case TYPE_SPACE:
        return wrap('mspace', '', ' width="' + val + '"')
      case TYPE_MENCLOSE:
        return wrap(MROW, row(arg), val)
      case TYPE_MPHANTOM:
        return wrap('mphantom', row(val))
    }
  }

export default (tex, block = false) => {
  const clean = cleanTex(tex)
  return (
    '<math xmlns="http://www.w3.org/1998/Math/MathML"' +
    (block ? ' display="block"' : '') +
    '><semantics><mrow>' +
    parse(clean, show) +
    '</mrow><annotation encoding="application/x-tex">' +
    escHtml(clean) +
    '</annotation></semantics></math>'
  )
}

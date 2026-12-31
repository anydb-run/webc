import { ERR_MACRO_ARG } from '@webc.site/compile/const.js'
import { jsParse } from '@webc.site/compile/ast.js'
import { htmlEsc } from '@webc.site/compile/escape.js'
export { htmlEsc }

const litEval = (val) => {
  if (val === true || val === false || val === null) return [true, val]
  const src = String(val ?? '').trim()
  if (!src) return [true, '']
  try {
    const { body } = jsParse('(' + src + ')', 'attr.js'),
      stmt = body[0]
    if (stmt?.type === 'ExpressionStatement') {
      let expr = stmt.expression
      while (expr?.type === 'ParenthesizedExpression') expr = expr.expression
      if (expr?.type === 'Literal') return [true, expr.value]
      if (expr?.type === 'TemplateLiteral' && expr.expressions.length === 0) {
        return [true, expr.quasis[0]?.value?.cooked ?? '']
      }
    }
  } catch (err) {
    if (err[0] !== ERR_MACRO_ARG) throw err
  }
  return [false, src]
}

export const attrHtml = (name, val) => {
    if (val == null || val === false) return ''
    return val === true ? ' ' + name : ' ' + name + '="' + htmlEsc(val) + '"'
  },
  // Preserve attribute order. Static HTML and [name, expression] pairs share one list.
  attrParts = (attr_li = [], strip_key = false) => {
    const static_li = [],
      dynamic_li = [],
      parts = []
    for (const { name, val } of attr_li) {
      if (strip_key && name === 'key') continue
      const [literal, value] = litEval(val)
      if (name === 'class') {
        if (!literal) dynamic_li.push('(' + value + ')')
        else if (value) static_li.push(String(value).trim())
      } else if (!literal) parts.push([name, value])
      else {
        const html = attrHtml(name, value)
        if (html) parts.push(html)
      }
    }
    const classes = static_li.filter(Boolean)
    if (!dynamic_li.length) {
      if (classes.length) parts.unshift(attrHtml('class', classes.join(' ')))
      return [parts, dynamic_li]
    }
    return [parts, [...classes.map((v) => JSON.stringify(v)), ...dynamic_li]]
  }

import { jsParse } from '@webc.site/compile/ast.js'
import {
  ERR_PUGC_UNSUPPORTED,
  OP_ATTR,
  OP_CLS,
  OP_EACH,
  OP_IF,
  OP_RAW,
  OP_TEXT,
  VOID_TAG_SET
} from './const.js'

const collectPat = (pat, out_li) => {
    if (!pat) return
    if (pat.type === 'Identifier') {
      out_li.push(pat.name)
      return
    }
    if (pat.type === 'AssignmentPattern') {
      collectPat(pat.left, out_li)
      return
    }
    if (pat.type === 'RestElement') {
      collectPat(pat.argument, out_li)
      return
    }
    if (pat.type === 'ArrayPattern') {
      for (const el of pat.elements) collectPat(el, out_li)
      return
    }
    if (pat.type === 'ObjectPattern') {
      for (const prop of pat.properties) {
        collectPat(
          prop.type === 'RestElement' ? prop.argument : prop.value,
          out_li
        )
      }
    }
  },
  // Escape static HTML text and attribute values at compile time
  htmlEsc = (val) =>
    String(val ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;'),
  // Flatten pug Conditional chain into [[test_expr, ast_block], ...] (else uses test_expr = '')
  condChain = (node) => {
    const out_li = []
    let cur = node
    while (cur && cur.type === 'Conditional') {
      out_li.push([cur.test, cur.consequent])
      cur = cur.alternate
    }
    if (cur) out_li.push(['', cur])
    return out_li
  },
  // Check whether a Pug attribute expression is a compile-time constant literal
  // Returns [is_static, value]
  litEval = (val) => {
    if (val === true || val === false || val === null) return [true, val]
    const src = String(val ?? '').trim()
    if (!src) return [true, '']
    try {
      const prog = jsParse('(' + src + ')', 'attr.js'),
        stmt = prog.body[0]
      if (stmt?.type === 'ExpressionStatement') {
        let expr = stmt.expression
        while (expr?.type === 'ParenthesizedExpression') expr = expr.expression
        if (expr?.type === 'Literal') return [true, expr.value]
        if (expr?.type === 'TemplateLiteral' && expr.expressions.length === 0) {
          return [true, expr.quasis[0]?.value?.cooked ?? '']
        }
      }
    } catch {}
    return [false, src]
  },
  // Split a non-buffered Code node into [decl_name_li, assign_stmt_li] using oxc-parser
  codeAnalyze = (raw_code) => {
    const src = String(raw_code || '').trim()
    if (!src) return [[], []]
    const prog = jsParse(src, 'code.js'),
      decl_li = [],
      stmt_li = []
    for (const stmt of prog.body) {
      if (stmt.type === 'VariableDeclaration') {
        for (const decl of stmt.declarations) {
          collectPat(decl.id, decl_li)
          if (decl.init) {
            const left = src.slice(decl.id.start, decl.id.end),
              right = src.slice(decl.init.start, decl.init.end)
            stmt_li.push('(' + left + ' = ' + right + ')')
          }
        }
      } else {
        stmt_li.push(src.slice(stmt.start, stmt.end))
      }
    }
    return [decl_li, stmt_li]
  },
  // Extract optional key=... attribute from an Each body's root element
  eachKeyExtract = (block_node) => {
    const nodes = (block_node?.nodes || []).filter(
      (n) =>
        n.type !== 'Comment' &&
        n.type !== 'BlockComment' &&
        !(n.type === 'Code' && !n.buffer)
    )
    if (nodes.length === 1 && nodes[0].type === 'Tag') {
      const key_attr = (nodes[0].attrs || []).find((a) => a.name === 'key')
      if (key_attr) return String(key_attr.val)
    }
    return ''
  },
  // Partition tag attrs into [static_attr_html, dynamic_op_li]
  tagAttrsSplit = (attrs = [], path, strip_key = false) => {
    const static_cls_li = [],
      dyn_cls_li = [],
      static_pair_li = [],
      op_li = []

    for (const attr of attrs) {
      const { name, val } = attr
      if (strip_key && name === 'key') continue
      const [is_lit, lit_val] = litEval(val)
      if (name === 'class') {
        if (is_lit) {
          const clean = String(lit_val || '').trim()
          if (clean) static_cls_li.push(clean)
        } else {
          dyn_cls_li.push(lit_val)
        }
        continue
      }
      if (is_lit) {
        if (lit_val == null || lit_val === false) continue
        static_pair_li.push([name, lit_val])
      } else {
        op_li.push([OP_ATTR, path, name, lit_val])
      }
    }

    let attr_html = ''
    if (dyn_cls_li.length > 0) {
      const parts = [
        ...static_cls_li.map((s) => JSON.stringify(s)),
        ...dyn_cls_li.map((e) => '(' + e + ')')
      ]
      op_li.push([OP_CLS, path, parts])
    } else if (static_cls_li.length > 0) {
      attr_html += ' class="' + htmlEsc(static_cls_li.join(' ')) + '"'
    }

    for (const [k, v] of static_pair_li) {
      attr_html += v === true ? ' ' + k : ' ' + k + '="' + htmlEsc(v) + '"'
    }

    return [attr_html, op_li]
  },
  // Filter real render nodes from an AST block while extracting unbuffered Code statements
  blockNodesSplit = (ast_block, decl_li, stmt_li) => {
    const out_li = []
    for (const node of ast_block?.nodes || []) {
      if (node.type === 'Comment' || node.type === 'BlockComment') continue
      if (node.type === 'Code' && !node.buffer) {
        const [d_li, s_li] = codeAnalyze(node.val)
        for (const d of d_li) decl_li.push(d)
        for (const s of s_li) stmt_li.push(s)
        continue
      }
      out_li.push(node)
    }
    return out_li
  },
  // Check whether all children are pure Text or escaped buffered Code
  isTextOnly = (node_li) =>
    node_li.length > 0 &&
    node_li.every(
      (n) =>
        n.type === 'Text' || (n.type === 'Code' && n.buffer && n.mustEscape)
    ),
  // Combine Text + escaped Code nodes into a single JS string expression
  textExprJoin = (node_li) => {
    const part_li = []
    for (const n of node_li) {
      if (n.type === 'Text') part_li.push(JSON.stringify(n.val))
      else part_li.push('((' + n.val + ') ?? "")')
    }
    return part_li.join(' + ')
  }

// Analyze a Pug AST Block into a compile-ready IR tuple:
// [html, path_li, op_li, decl_li, stmt_li, sub_li]
export const blockAnalyze = (ast_block, strip_root_key = false) => {
  const decl_li = [],
    stmt_li = [],
    op_li = [],
    sub_li = [],
    nodes = blockNodesSplit(ast_block, decl_li, stmt_li)

  const walkList = (node_li, parent_path, is_root_list) => {
    let html = '',
      child_idx = 0,
      prev_was_text = false

    for (let i = 0; i < node_li.length; ++i) {
      const node = node_li[i],
        cur_path = [...parent_path, child_idx]

      if (node.type === 'Doctype') continue

      if (node.type === 'Text') {
        html += htmlEsc(node.val)
        if (!prev_was_text) {
          ++child_idx
          prev_was_text = true
        }
        continue
      }

      if (node.type === 'Code' && node.buffer) {
        if (prev_was_text) {
          // Prevent HTML parser from merging adjacent text nodes
          html += '<!---->'
          ++child_idx
          prev_was_text = false
        }
        const text_path = [...parent_path, child_idx]
        html += ' '
        op_li.push([
          node.mustEscape ? OP_TEXT : OP_RAW,
          text_path,
          String(node.val)
        ])
        ++child_idx
        prev_was_text = true
        continue
      }

      prev_was_text = false

      if (node.type === 'Tag') {
        const tag = node.name,
          is_void = VOID_TAG_SET.has(tag),
          [attr_html, attr_ops] = tagAttrsSplit(
            node.attrs,
            cur_path,
            is_root_list && strip_root_key
          )
        for (const op of attr_ops) op_li.push(op)

        if (is_void) {
          html += '<' + tag + attr_html + '>'
          ++child_idx
          continue
        }

        const inner_nodes = blockNodesSplit(node.block, decl_li, stmt_li)
        if (inner_nodes.length === 0) {
          html += '<' + tag + attr_html + '></' + tag + '>'
        } else if (
          inner_nodes.length === 1 &&
          inner_nodes[0].type === 'Code' &&
          inner_nodes[0].buffer &&
          !inner_nodes[0].mustEscape
        ) {
          html += '<' + tag + attr_html + '></' + tag + '>'
          op_li.push([OP_RAW, cur_path, String(inner_nodes[0].val)])
        } else if (isTextOnly(inner_nodes)) {
          const all_static = inner_nodes.every((n) => n.type === 'Text')
          if (all_static) {
            html +=
              '<' +
              tag +
              attr_html +
              '>' +
              inner_nodes.map((n) => htmlEsc(n.val)).join('') +
              '</' +
              tag +
              '>'
          } else {
            html += '<' + tag + attr_html + '></' + tag + '>'
            op_li.push([OP_TEXT, cur_path, textExprJoin(inner_nodes)])
          }
        } else {
          const inner_html = walkList(inner_nodes, cur_path, false)
          html += '<' + tag + attr_html + '>' + inner_html + '</' + tag + '>'
        }
        ++child_idx
        continue
      }

      if (node.type === 'Conditional') {
        html += '<!---->'
        const branch_li = condChain(node).map(([test, blk]) => {
          const sub_id = sub_li.length
          sub_li.push(blockAnalyze(blk, false))
          return [test, sub_id]
        })
        op_li.push([OP_IF, cur_path, branch_li])
        ++child_idx
        continue
      }

      if (node.type === 'Each') {
        html += '<!---->'
        const key_expr = eachKeyExtract(node.block),
          sub_id = sub_li.length
        sub_li.push(blockAnalyze(node.block, Boolean(key_expr)))
        op_li.push([
          OP_EACH,
          cur_path,
          String(node.obj),
          String(node.val),
          String(node.key || ''),
          key_expr,
          sub_id
        ])
        ++child_idx
        continue
      }

      throw [ERR_PUGC_UNSUPPORTED, node.type]
    }
    return html
  }

  const html = walkList(nodes, [], true)
  return [html, op_li, decl_li, stmt_li, sub_li]
}

export { condChain, htmlEsc, litEval }

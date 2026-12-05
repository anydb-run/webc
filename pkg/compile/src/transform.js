import MagicString from 'magic-string'
import { parseSync } from 'oxc-parser'
import { ERR_KEY_MISSING, ERR_MACRO_ARG } from './const.js'

const I18N_PKG = '@webc.site/i18n',
  MACRO_NAME = '$i18n',
  PROD_FN = 'i18nReg',
  DEV_FN = 'i18nDev',
  NON_REF_PARENT = new Set([
    'FunctionDeclaration',
    'FunctionExpression',
    'ArrowFunctionExpression',
    'VariableDeclarator',
    'CatchClause',
    'LabeledStatement',
    'BreakStatement',
    'ContinueStatement',
    'ImportSpecifier',
    'ImportDefaultSpecifier',
    'ImportNamespaceSpecifier',
    'ExportSpecifier'
  ]),
  collectPat = (pat, out_set) => {
    if (!pat) return
    if (pat.type === 'Identifier') {
      out_set.add(pat.name)
      return
    }
    if (pat.type === 'RestElement') {
      collectPat(pat.argument, out_set)
      return
    }
    if (pat.type === 'AssignmentPattern') {
      collectPat(pat.left, out_set)
      return
    }
    if (pat.type === 'ArrayPattern') {
      for (let i = 0; i < pat.elements.length; ++i)
        collectPat(pat.elements[i], out_set)
      return
    }
    if (pat.type === 'ObjectPattern') {
      for (let i = 0; i < pat.properties.length; ++i) {
        const prop = pat.properties[i]
        collectPat(
          prop.type === 'RestElement' ? prop.argument : prop.value,
          out_set
        )
      }
    }
  },
  collectBlockDecls = (stmt_li, out_set) => {
    for (let i = 0; i < stmt_li.length; ++i) {
      const stmt = stmt_li[i]
      if (!stmt) continue
      if (stmt.type === 'VariableDeclaration') {
        for (let j = 0; j < stmt.declarations.length; ++j) {
          collectPat(stmt.declarations[j].id, out_set)
        }
      } else if (stmt.type === 'FunctionDeclaration' && stmt.id) {
        out_set.add(stmt.id.name)
      }
    }
  },
  isRefIdent = (node, parent, prop_key) => {
    if (!parent) return true
    if (
      parent.type === 'MemberExpression' &&
      prop_key === 'property' &&
      !parent.computed
    ) {
      return false
    }
    if (parent.type === 'Property') {
      if (parent.shorthand) return true
      if (prop_key === 'key' && !parent.computed) return false
    }
    if (
      parent.type === 'MethodDefinition' &&
      prop_key === 'key' &&
      !parent.computed
    ) {
      return false
    }
    if (
      NON_REF_PARENT.has(parent.type) &&
      prop_key !== 'init' &&
      prop_key !== 'body'
    ) {
      return false
    }
    return true
  },
  visitAst = (node, parent, prop_key, fn) => {
    if (!node || typeof node !== 'object') return
    if (Array.isArray(node)) {
      for (let i = 0; i < node.length; ++i)
        visitAst(node[i], parent, prop_key, fn)
      return
    }
    if (typeof node.type !== 'string') return
    if (fn(node, parent, prop_key) === false) return
    for (const key of Object.keys(node)) {
      if (key === 'type' || key === 'start' || key === 'end') continue
      const val = node[key]
      if (val && typeof val === 'object') visitAst(val, node, key, fn)
    }
  },
  pickSafeName = (code, used_set) => {
    let idx = 0
    for (;;) {
      const cand = idx === 0 ? '_l' : '_l' + idx
      if (!used_set.has(cand) && !code.includes(cand)) return cand
      ++idx
    }
  },
  rewriteBody = (body_node, param_map, l_name, s) => {
    const scope_li = [new Set()],
      shadowed = (name) => {
        for (let i = scope_li.length - 1; i >= 0; --i) {
          if (scope_li[i].has(name)) return true
        }
        return false
      },
      walkBody = (node, parent, prop_key) => {
        if (!node || typeof node !== 'object') return
        if (Array.isArray(node)) {
          for (let i = 0; i < node.length; ++i)
            walkBody(node[i], parent, prop_key)
          return
        }
        if (typeof node.type !== 'string') return

        let pushed = false
        if (node.type === 'BlockStatement' || node.type === 'Program') {
          const set = new Set()
          collectBlockDecls(node.body, set)
          scope_li.push(set)
          pushed = true
        } else if (
          node.type === 'ArrowFunctionExpression' ||
          node.type === 'FunctionExpression' ||
          node.type === 'FunctionDeclaration'
        ) {
          const set = new Set()
          if (node.id) set.add(node.id.name)
          for (let i = 0; i < node.params.length; ++i)
            collectPat(node.params[i], set)
          scope_li.push(set)
          pushed = true
        } else if (node.type === 'CatchClause' && node.param) {
          const set = new Set()
          collectPat(node.param, set)
          scope_li.push(set)
          pushed = true
        }

        if (node.type === 'Identifier' && isRefIdent(node, parent, prop_key)) {
          const key_idx = param_map.get(node.name)
          if (key_idx !== undefined && !shadowed(node.name)) {
            const rep = l_name + '[' + key_idx + ']'
            if (parent?.type === 'Property' && parent.shorthand) {
              s.overwrite(node.start, node.end, node.name + ': ' + rep)
            } else {
              s.overwrite(node.start, node.end, rep)
            }
          }
        }

        for (const key of Object.keys(node)) {
          if (key === 'type' || key === 'start' || key === 'end') continue
          const val = node[key]
          if (val && typeof val === 'object') walkBody(val, node, key)
        }

        if (pushed) scope_li.pop()
      }

    walkBody(body_node, null, '')
  }

export const i18nTransform = (
  code,
  file_path,
  comp_key,
  key_map,
  is_prod = false,
  comp_id = 0
) => {
  if (!code.includes(MACRO_NAME)) return { code, map: null, changed: false }

  const { program, errors } = parseSync(file_path, code, {
    sourceType: 'module'
  })
  if (errors.length > 0) throw [ERR_MACRO_ARG, file_path, errors[0].message]

  const s = new MagicString(code),
    runtime_fn = is_prod ? PROD_FN : DEV_FN,
    local_set = new Set(),
    all_ident_set = new Set()

  let changed = false

  for (let i = 0; i < program.body.length; ++i) {
    const stmt = program.body[i]
    if (stmt.type !== 'ImportDeclaration' || stmt.source.value !== I18N_PKG)
      continue
    for (let j = 0; j < stmt.specifiers.length; ++j) {
      const spec = stmt.specifiers[j]
      if (
        spec.type === 'ImportSpecifier' &&
        spec.imported.name === MACRO_NAME
      ) {
        local_set.add(spec.local.name)
        s.overwrite(spec.start, spec.end, runtime_fn)
        changed = true
      }
    }
  }

  if (local_set.size === 0) return { code, map: null, changed: false }

  visitAst(program, null, '', (node) => {
    if (node.type === 'Identifier') all_ident_set.add(node.name)
  })

  const l_name = pickSafeName(code, all_ident_set),
    comp_arg = is_prod ? String(comp_id) : JSON.stringify(comp_key)

  visitAst(program, null, '', (node) => {
    if (node.type !== 'CallExpression') return
    if (node.callee.type !== 'Identifier' || !local_set.has(node.callee.name))
      return

    const cb = node.arguments[0]
    if (!cb || cb.type !== 'ArrowFunctionExpression') {
      throw [ERR_MACRO_ARG, file_path, 'callback must be an arrow function']
    }

    const param_map = new Map()
    for (let i = 0; i < cb.params.length; ++i) {
      const param = cb.params[i]
      if (param.type !== 'Identifier') {
        throw [ERR_MACRO_ARG, file_path, 'only plain identifier params allowed']
      }
      const key_idx = key_map[param.name]
      if (key_idx === undefined) throw [ERR_KEY_MISSING, file_path, param.name]
      param_map.set(param.name, key_idx)
    }

    s.overwrite(node.callee.start, node.callee.end, runtime_fn)
    const search_from =
        cb.params.length > 0 ? cb.params[cb.params.length - 1].end : cb.start,
      arrow_pos = code.indexOf('=>', search_from),
      prefix = cb.async ? 'async (' : '('
    s.overwrite(
      cb.start,
      arrow_pos + 2,
      comp_arg + ', ' + prefix + l_name + ') =>'
    )
    rewriteBody(cb.body, param_map, l_name, s)
    changed = true
    return false
  })

  if (!changed) return { code, map: null, changed: false }
  return {
    code: s.toString(),
    map: s.generateMap({ hires: true }),
    changed: true
  }
}

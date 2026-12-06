import MagicString from 'magic-string'
import { parseSync } from 'oxc-parser'
import { ERR_KEY_MISSING, ERR_MACRO_ARG } from './const.js'

const I18N_PKG = '@webc.site/i18n',
  MACRO_NAME = '$i18n',
  PROD_FN = 'i18nReg',
  DEV_FN = 'i18nDev',
  COMP_FN = 'i18nComp',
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
      pat.elements.forEach((el) => collectPat(el, out_set))
      return
    }
    if (pat.type === 'ObjectPattern') {
      pat.properties.forEach((prop) => {
        collectPat(
          prop.type === 'RestElement' ? prop.argument : prop.value,
          out_set
        )
      })
    }
  },
  collectBlockDecls = (stmt_li, out_set) => {
    for (const stmt of stmt_li) {
      if (!stmt) continue
      if (stmt.type === 'VariableDeclaration') {
        stmt.declarations.forEach((decl) => collectPat(decl.id, out_set))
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
      node.forEach((child) => visitAst(child, parent, prop_key, fn))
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
          node.forEach((child) => walkBody(child, parent, prop_key))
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
          node.params.forEach((param) => collectPat(param, set))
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

const transformCore = (code, file_path, key_map, runtime_fn, head_args) => {
  if (!code.includes(MACRO_NAME)) return { code, map: null, changed: false }

  const { program, errors } = parseSync(file_path, code, {
    sourceType: 'module'
  })
  if (errors.length > 0) throw [ERR_MACRO_ARG, file_path, errors[0].message]

  const s = new MagicString(code),
    local_set = new Set(),
    all_ident_set = new Set()

  let changed = false

  for (const stmt of program.body) {
    if (stmt.type !== 'ImportDeclaration' || stmt.source.value !== I18N_PKG)
      continue
    stmt.specifiers.forEach((spec) => {
      if (
        spec.type === 'ImportSpecifier' &&
        spec.imported.name === MACRO_NAME
      ) {
        local_set.add(spec.local.name)
        s.overwrite(spec.start, spec.end, runtime_fn)
        changed = true
      }
    })
  }

  if (local_set.size === 0) return { code, map: null, changed: false }

  visitAst(program, null, '', (node) => {
    if (node.type === 'Identifier') all_ident_set.add(node.name)
  })

  const l_name = pickSafeName(code, all_ident_set)

  visitAst(program, null, '', (node) => {
    if (node.type !== 'CallExpression') return
    if (node.callee.type !== 'Identifier' || !local_set.has(node.callee.name))
      return

    const cb = node.arguments[0]
    if (!cb || cb.type !== 'ArrowFunctionExpression') {
      throw [ERR_MACRO_ARG, file_path, 'callback must be an arrow function']
    }

    const param_map = new Map()
    cb.params.forEach((param) => {
      if (param.type !== 'Identifier') {
        throw [ERR_MACRO_ARG, file_path, 'only plain identifier params allowed']
      }
      const key_idx = key_map[param.name]
      if (key_idx === undefined) throw [ERR_KEY_MISSING, file_path, param.name]
      param_map.set(param.name, key_idx)
    })

    s.overwrite(node.callee.start, node.callee.end, runtime_fn)
    const search_from = cb.params.at(-1)?.end ?? cb.start,
      arrow_pos = code.indexOf('=>', search_from),
      prefix = cb.async ? 'async (' : '('
    s.overwrite(
      cb.start,
      arrow_pos + 2,
      head_args + ', ' + prefix + l_name + ') =>'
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

export const i18nTransform = (
    code,
    file_path,
    comp_key,
    key_map,
    is_prod = false,
    comp_id = 0
  ) =>
    transformCore(
      code,
      file_path,
      key_map,
      is_prod ? PROD_FN : DEV_FN,
      is_prod ? String(comp_id) : JSON.stringify(comp_key)
    ),
  i18nTransformComp = (
    code,
    file_path,
    key_map,
    from_lang,
    lang_li,
    base_rel = './i18n/'
  ) =>
    transformCore(
      code,
      file_path,
      key_map,
      COMP_FN,
      [
        'import.meta.url',
        JSON.stringify(from_lang),
        JSON.stringify(lang_li),
        JSON.stringify(base_rel)
      ].join(', ')
    ),
  // Rewrite Step 1 downloadable ESM component into Step 2 CDN-ready module
  pubCompTransform = (code, comp, min_css = '', svg_hash_li = []) => {
    const file_path = comp + '/_.js',
      { program, errors } = parseSync(file_path, code, {
        sourceType: 'module'
      })
    if (errors.length > 0) throw [ERR_MACRO_ARG, file_path, errors[0].message]

    const s = new MagicString(code)
    let css_load_name = ''

    for (const stmt of program.body) {
      if (stmt.type !== 'ImportDeclaration') continue
      const src = stmt.source.value
      if (src === '../_/css.js' && min_css) {
        s.overwrite(
          stmt.source.start,
          stmt.source.end,
          JSON.stringify('./_/css.js')
        )
        for (const spec of stmt.specifiers) {
          if (
            spec.type === 'ImportSpecifier' &&
            spec.imported.name === 'cssLoad'
          ) {
            css_load_name = spec.local.name
            s.overwrite(spec.start, spec.end, 'css')
          }
        }
        continue
      }
      if (src.startsWith('../_/')) {
        s.overwrite(
          stmt.source.start,
          stmt.source.end,
          JSON.stringify('./_/' + src.slice(5))
        )
        continue
      }
      const dep_match = src.match(/^\.\.\/([^/]+)\/_\.js$/)
      if (dep_match) {
        s.overwrite(
          stmt.source.start,
          stmt.source.end,
          JSON.stringify('./' + dep_match[1] + '.js')
        )
      }
    }

    visitAst(program, null, '', (node) => {
      if (
        node.type === 'ImportExpression' &&
        node.source?.type === 'Literal' &&
        typeof node.source.value === 'string'
      ) {
        const src = node.source.value
        if (src.startsWith('../_/')) {
          s.overwrite(
            node.source.start,
            node.source.end,
            JSON.stringify('./_/' + src.slice(5))
          )
        } else {
          const dep_match = src.match(/^\.\.\/([^/]+)\/_\.js$/)
          if (dep_match) {
            s.overwrite(
              node.source.start,
              node.source.end,
              JSON.stringify('./' + dep_match[1] + '.js')
            )
          }
        }
        return
      }
      if (node.type !== 'CallExpression' || node.callee.type !== 'Identifier') {
        return
      }
      if (min_css && css_load_name && node.callee.name === css_load_name) {
        s.overwrite(
          node.start,
          node.end,
          'css(' + JSON.stringify(min_css) + ')'
        )
      } else if (
        node.callee.name === COMP_FN &&
        node.arguments[3]?.type === 'Literal' &&
        node.arguments[3].value === './i18n/'
      ) {
        s.overwrite(
          node.arguments[3].start,
          node.arguments[3].end,
          JSON.stringify('./i18n/' + comp + '/')
        )
      }
    })

    const prefix = svg_hash_li
      .map((h) => 'import "./svg/' + h + '.js";\n')
      .join('')
    return prefix + s.toString()
  }

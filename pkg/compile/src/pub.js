import MagicString from 'magic-string'
import { astVisit, fileParse } from './ast.js'
import { compDep, compEntry, I18N_ENTRY } from './entry.js'
import { importRefs } from './ref_li.js'
import { isStr } from './type.js'

const pubSpecRewrite = (src, comp) => {
  if (comp && src === './_.js') return './' + comp + '.js'
  if (comp && src.startsWith('../_/')) return './_/' + src.slice(5)
  const dep = compDep(src)
  return dep
    ? (comp ? './' : '../') +
        dep +
        (src.endsWith('/default.js') ? '.default.js' : '.js')
    : ''
}

export const pubCompTransform = (
  code,
  comp = '',
  min_css = '',
  svg_hash_li = []
) => {
  // Shared chunks stay in _/ while component entries move up one directory.
  const file_path = comp ? compEntry(comp) : '_/chunk.js',
    file = fileParse(code, file_path, true),
    s = new MagicString(code),
    imported = new Map(),
    rewrite = ({ source }) => {
      if (source?.type !== 'Literal' || !isStr(source.value)) return
      const next = pubSpecRewrite(source.value, comp)
      if (next) s.overwrite(source.start, source.end, JSON.stringify(next))
    }

  for (const stmt of file.program.body) {
    if (stmt.source) rewrite(stmt)
    if (stmt.type !== 'ImportDeclaration') continue
    const src = stmt.source.value
    if (src === '../_/css.js' && min_css) {
      for (const spec of stmt.specifiers) {
        if (
          spec.type === 'ImportSpecifier' &&
          spec.imported.name === 'cssLoad'
        ) {
          imported.set(spec.local.name, 'css')
          s.overwrite(spec.start, spec.end, 'css as ' + spec.local.name)
        }
      }
      continue
    }
    if (src === '../' + I18N_ENTRY) {
      for (const spec of stmt.specifiers) {
        if (spec.imported?.name === 'i18nComp')
          imported.set(spec.local.name, 'i18nComp')
      }
    }
  }

  const refs = importRefs(file, imported)
  astVisit(file.program, {
    ImportExpression: rewrite,
    CallExpression: (node) => {
      const kind = refs.get(node.callee)
      if (kind === 'css') {
        s.overwrite(
          node.start,
          node.end,
          node.callee.name + '(' + JSON.stringify(min_css) + ')'
        )
      } else if (kind === 'i18nComp') {
        const base = node.arguments[3]
        if (base?.type !== 'Literal' || !isStr(base.value)) return
        const owner =
          base.value === './i18n/'
            ? comp
            : base.value.match(/^\.\.\/([^/]+)\/i18n\/$/)?.[1]
        if (!owner) return
        s.overwrite(
          base.start,
          base.end,
          JSON.stringify((comp ? './' : '../') + 'i18n/' + owner + '/')
        )
      }
    }
  })

  const prefix = svg_hash_li
    .map((h) => 'import "./svg/' + h + '.js";\n')
    .join('')
  return prefix + s.toString()
}

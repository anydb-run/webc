import { astVisit, jsParse } from './ast.js'
import { isStr } from './type.js'

const pkgNameOf = (spec) => {
  if (spec.startsWith('@')) {
    const part_li = spec.split('/')
    return part_li.length >= 2 ? part_li[0] + '/' + part_li[1] : spec
  }
  return spec.split('/')[0]
}

// Keep full module specifiers for alias resolution and package names for manifests.
export const specScan = (code, file_path, strict = false, onImport, onCall) => {
    const program = jsParse(code, file_path),
      rel_set = new Set(),
      bare_set = new Set(),
      collect = ({ source, type, start, specifiers }) => {
        if (!source) return
        let spec
        if (isStr(source.value)) spec = source.value
        else if (
          source.type === 'TemplateLiteral' &&
          !source.expressions.length
        )
          spec = source.quasis[0].value.cooked
        else {
          if (!strict) return
          if (
            type === 'ImportExpression' &&
            /\/\*\s*webpackIgnore:\s*true\s*\*\//.test(
              code.slice(start, source.start)
            )
          )
            return
          if (type === 'NewExpression')
            throw Error('Non-literal asset URL in ' + file_path)
          throw Error('Non-literal dynamic import in ' + file_path)
        }

        if (type !== 'NewExpression')
          onImport?.(
            spec,
            type !== 'ImportExpression' && type !== 'CallExpression',
            source.start,
            specifiers
          )
        if (type === 'NewExpression' && !spec.startsWith('@')) {
          if (!/^(?:[\w-]+:|[/#])/.test(spec)) rel_set.add(spec)
        } else if (/^\.{0,2}\//.test(spec)) rel_set.add(spec)
        else if (!spec.startsWith('node:') && !spec.startsWith('bun:'))
          bare_set.add(spec)
      }
    let has_export = false,
      has_default = false
    const exported = (node) => {
      has_export = true
      if (
        node.type === 'ExportDefaultDeclaration' ||
        (node.type === 'ExportNamedDeclaration' &&
          node.specifiers.some((sp) => sp.exported.name === 'default'))
      )
        has_default = true
      collect(node)
    }
    astVisit(program, {
      ImportDeclaration: collect,
      ExportNamedDeclaration: exported,
      ExportAllDeclaration: exported,
      ExportDefaultDeclaration: exported,
      ImportExpression: collect,
      CallExpression: ({ callee, arguments: args, type, start }) => {
        onCall?.(callee)
        if (callee.name === 'require') collect({ source: args[0], type, start })
      },
      NewExpression: ({ callee, arguments: args, type }) => {
        if (callee.name === 'URL' && args[1]?.object?.type === 'MetaProperty')
          collect({ source: args[0], type })
      }
    })

    return [[...rel_set], [...bare_set], has_export, has_default]
  },
  importScan = (code, file_path = 'input.js') => {
    const [rel_li, bare_li] = specScan(code, file_path)
    return { rel_li, pkg_li: [...new Set(bare_li.map(pkgNameOf))] }
  }

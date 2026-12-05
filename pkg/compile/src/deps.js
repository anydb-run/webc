import { parseSync } from 'oxc-parser'
import { ERR_MACRO_ARG } from './const.js'

const pkgNameOf = (spec) => {
    if (spec.startsWith('@')) {
      const part_li = spec.split('/')
      return part_li.length >= 2 ? part_li[0] + '/' + part_li[1] : spec
    }
    return spec.split('/')[0]
  },
  visit = (node, onSpec) => {
    if (!node || typeof node !== 'object') return
    if (Array.isArray(node)) {
      for (let i = 0; i < node.length; ++i) visit(node[i], onSpec)
      return
    }
    if (typeof node.type !== 'string') return
    if (
      node.type === 'ImportDeclaration' &&
      typeof node.source?.value === 'string'
    ) {
      onSpec(node.source.value)
    } else if (
      node.type === 'ImportExpression' &&
      node.source?.type === 'Literal' &&
      typeof node.source.value === 'string'
    ) {
      onSpec(node.source.value)
    }
    for (const key of Object.keys(node)) {
      if (key === 'type' || key === 'start' || key === 'end') continue
      const val = node[key]
      if (val && typeof val === 'object') visit(val, onSpec)
    }
  }

// Extract relative module specifiers and bare npm packages from a JS file
export const importScan = (code, file_path = 'input.js') => {
  const { program, errors } = parseSync(file_path, code, {
    sourceType: 'module'
  })
  if (errors.length > 0) throw [ERR_MACRO_ARG, file_path, errors[0].message]

  const rel_set = new Set(),
    pkg_set = new Set()

  visit(program, (spec) => {
    if (spec.startsWith('./') || spec.startsWith('../')) {
      rel_set.add(spec)
    } else if (!spec.startsWith('node:') && !spec.startsWith('bun:')) {
      pkg_set.add(pkgNameOf(spec))
    }
  })

  return {
    rel_li: [...rel_set],
    pkg_li: [...pkg_set]
  }
}

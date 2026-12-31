import { jsParse } from '@webc.site/compile/ast.js'
import { isStr } from '@webc.site/compile/type.js'
import { ERR_CLI } from '../const.js'
import { lineOf } from './importCheck.js'

export const GROUP_FILE = 'site/compGroup.js',
  // Inspect the literal registry without running the site's dependencies.
  groupIndex = (code) => {
    const { body } = jsParse(code, GROUP_FILE),
      group = new Map(),
      member = new Set(),
      invalid = (node) => {
        const line = lineOf(code, node.start)
        throw [
          ERR_CLI,
          GROUP_FILE +
            ':' +
            line +
            ' expected literal GROUP_LI categories and members'
        ]
      }
    for (const item of body) {
      const node =
        item.type === 'ExportNamedDeclaration' ? item.declaration : item
      if (node?.type !== 'VariableDeclaration') continue
      for (const { id, init } of node.declarations) {
        if (id.name !== 'GROUP_LI') continue
        if (init?.type !== 'ArrayExpression') invalid(id)
        for (const row of init.elements) {
          if (row?.type !== 'ArrayExpression') invalid(row ?? init)
          const [cat, list] = row.elements
          if (!isStr(cat?.value) || list?.type !== 'ArrayExpression')
            invalid(row)
          group.set(cat.value, list)
          for (const entry of list.elements) {
            if (!isStr(entry?.value)) invalid(entry ?? list)
            member.add(entry.value)
          }
        }
        return [group, member]
      }
    }
    throw [ERR_CLI, 'missing GROUP_LI in ' + GROUP_FILE]
  }

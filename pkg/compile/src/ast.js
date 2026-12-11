import { parseSync } from 'oxc-parser'
import { ERR_MACRO_ARG } from './const.js'
import { isArr } from './type.js'

// Parse JS/ESM source with oxc-parser and throw standardized [ERR_MACRO_ARG, file_path, message] on syntax error
export const jsParse = (code, file_path = 'input.js') => {
    const { program, errors } = parseSync(file_path, code, {
      sourceType: 'module'
    })
    if (errors.length > 0) throw [ERR_MACRO_ARG, file_path, errors[0].message]
    return program
  },
  // Walk ESTree AST with enter/leave hooks; returning false from enter skips child traversal
  astWalk = (node, enter, leave = null, parent = null, prop_key = '') => {
    if (!node || typeof node !== 'object') return
    if (isArr(node)) {
      for (const child of node) astWalk(child, enter, leave, parent, prop_key)
      return
    }
    if (typeof node.type !== 'string') return
    const skip = enter?.(node, parent, prop_key) === false
    if (!skip) {
      for (const [key, val] of Object.entries(node)) {
        if (key === 'type' || key === 'start' || key === 'end') continue
        if (val && typeof val === 'object')
          astWalk(val, enter, leave, node, key)
      }
    }
    leave?.(node, parent, prop_key)
  }

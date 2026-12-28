import { parseSync, Visitor } from 'oxc-parser'
import { ERR_MACRO_ARG } from './const.js'

// Parse JS/ESM source with oxc-parser and throw standardized [ERR_MACRO_ARG, file_path, message] on syntax error
export const jsParse = (code, file_path = 'input.js', range = false) => {
    const { program, errors } = parseSync(file_path, code, {
      sourceType: 'module',
      range
    })
    if (errors.length > 0) throw [ERR_MACRO_ARG, file_path, errors[0].message]
    return program
  },
  astVisit = (program, handlers) => new Visitor(handlers).visit(program)

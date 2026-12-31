import { parse, walk } from 'yuku'
import { ERR_MACRO_ARG } from './const.js'

export const fileParse = (code, file_path, analyze = false) => {
    const file = parse(code, {
        path: file_path,
        sourceType: 'module',
        analyze
      }),
      error = file.diagnostics.find((item) => item.severity === 'error')
    if (error) throw [ERR_MACRO_ARG, file_path, error.message]
    return file
  },
  jsParse = (code, file_path = 'input.js', range = false) => {
    const { program } = fileParse(code, file_path)
    if (range)
      walk(program, {
        enter: (node) => {
          node.range = [node.start, node.end]
        }
      })
    return program
  },
  astVisit = walk

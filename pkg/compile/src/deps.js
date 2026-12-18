import { relative } from 'node:path'
import read from '@1-/read'
import { astVisit, jsParse } from './ast.js'
import { posNorm } from './fs.js'
import { isStr } from './type.js'
import { walkFiles } from './scan.js'

export const pkgNameOf = (spec) => {
    if (spec.startsWith('@')) {
      const part_li = spec.split('/')
      return part_li.length >= 2 ? part_li[0] + '/' + part_li[1] : spec
    }
    return spec.split('/')[0]
  },
  // Extract relative module specifiers and bare npm packages from a JS file
  importScan = (code, file_path = 'input.js') => {
    const program = jsParse(code, file_path),
      rel_set = new Set(),
      pkg_set = new Set(),
      push = (spec) => {
        if (spec.startsWith('./') || spec.startsWith('../')) rel_set.add(spec)
        else if (!spec.startsWith('node:') && !spec.startsWith('bun:')) {
          pkg_set.add(pkgNameOf(spec))
        }
      }

    const collect = ({ source }) => {
      if (isStr(source?.value)) push(source.value)
    }
    astVisit(program, {
      ImportDeclaration: collect,
      ExportNamedDeclaration: collect,
      ExportAllDeclaration: collect,
      ImportExpression: collect
    })

    return {
      rel_li: [...rel_set],
      pkg_li: [...pkg_set]
    }
  },
  // Find first built JS file under out_dir containing unresolved bare npm imports
  bareImportFind = async (out_dir, skip_name = '', allow_set = null) => {
    for (const full of walkFiles(out_dir, skip_name)) {
      if (!full.endsWith('.js')) continue
      const { pkg_li } = importScan(await read(full), full),
        bad_li = allow_set
          ? pkg_li.filter((pkg) => !allow_set.has(pkg))
          : pkg_li
      if (bad_li.length > 0) {
        return [posNorm(relative(out_dir, full)), bad_li]
      }
    }
    return null
  },
  // Throw err_code if any built JS file under out_dir contains bare npm imports
  bareImportAssert = async (
    out_dir,
    err_code,
    skip_name = '',
    allow_set = null
  ) => {
    const leftover = await bareImportFind(out_dir, skip_name, allow_set)
    if (leftover) {
      throw [
        err_code,
        'bare npm import remained in ' +
          leftover[0] +
          ': ' +
          leftover[1].join(', ')
      ]
    }
  }

import { existsSync, readdirSync } from 'node:fs'
import { basename, dirname, join, relative, resolve } from 'node:path'
import { isDir, isPathIn, posNorm, realDir } from '../fs.js'

const SKIP_DIR = new Set(['node_modules', 'dist', 'target'])

// Walk upward from a JS file to locate the nearest component root containing i18n/<from_lang>/_.nt
export const compDirFind = (file_path, root, from_lang) => {
    let cur = realDir(dirname(file_path))
    if (!isPathIn(root, cur)) return ''
    for (;;) {
      if (existsSync(join(cur, 'i18n', from_lang, '_.nt'))) return cur
      if (basename(cur) === 'demo' || cur === root || cur === dirname(cur)) {
        return ''
      }
      cur = dirname(cur)
    }
  },
  // Record component keys once, even when the input roots overlap.
  ntDirCollect = (dir_li, base, include_demo, demo_only = false) => {
    const dirs = new Map(),
      walk = (dir, demo) => {
        for (const entry of readdirSync(dir, { withFileTypes: true })) {
          const { name } = entry
          if (
            !entry.isDirectory() ||
            name.startsWith('.') ||
            SKIP_DIR.has(name)
          )
            continue
          if (name === 'i18n') {
            if (!demo_only || demo) dirs.set(posNorm(relative(base, dir)), dir)
          } else if (name !== 'demo' || include_demo || demo_only || demo) {
            walk(join(dir, name), demo || name === 'demo')
          }
        }
      }
    for (const path of dir_li) {
      const dir = realDir(resolve(base, path))
      if (isDir(dir)) walk(dir, basename(dir) === 'demo')
    }
    return [...dirs].sort(([a], [b]) => a.localeCompare(b))
  }

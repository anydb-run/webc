import { createHash } from 'node:crypto'
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  realpathSync,
  rmSync,
  statSync
} from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import read from '@1-/read'

const HASH_LEN = 12

// Include the starting directory and the boundary itself.
export function* ancestorDirs(start, boundary) {
  let dir = resolve(start)
  for (;;) {
    yield dir
    if (dir === boundary) return
    const parent = dirname(dir)
    if (parent === dir) return
    dir = parent
  }
}

// Normalize path separators to POSIX format
export const posNorm = (path_str) => path_str.replaceAll('\\', '/') || '.',
  // Canonicalize symlinked directories (e.g. /var -> /private/var on macOS)
  realDir = (path_str) => {
    const abs = resolve(path_str)
    try {
      return realpathSync(abs)
    } catch {
      return abs
    }
  },
  isDir = (path_str) =>
    existsSync(path_str) && statSync(path_str).isDirectory(),
  // Check whether child resolves inside or equal to parent directory
  isPathIn = (parent, child) => {
    const p = posNorm(resolve(parent)),
      c = posNorm(resolve(child))
    return c === p || c.startsWith(p + '/')
  },
  // Remove dir recursively if present and recreate an empty directory
  dirClean = (dir) => {
    rmSync(dir, { recursive: true, force: true })
    mkdirSync(dir, { recursive: true })
  },
  // Copy a file to dst after creating parent directories
  fileCopy = (src, dst) => {
    mkdirSync(dirname(dst), { recursive: true })
    copyFileSync(src, dst)
  },
  // Compute truncated SHA-256 digest
  sha = (input, len = HASH_LEN, enc = 'base64url') =>
    createHash('sha256').update(input).digest(enc).slice(0, len),
  // Split comma-separated option arrays into unique trimmed values
  csvSplit = (li = []) => {
    const out_set = new Set()
    for (const item of li) {
      for (const part of String(item).split(',')) {
        const trimmed = part.trim()
        if (trimmed) out_set.add(trimmed)
      }
    }
    return [...out_set]
  },
  // Read package version from <dir>/package.json with fallback
  pkgVerRead = async (dir, fallback = '0.1.0') => {
    const pkg_path = join(dir, 'package.json')
    if (!existsSync(pkg_path)) return fallback
    return JSON.parse(await read(pkg_path)).version || fallback
  }

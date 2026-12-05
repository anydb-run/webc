import { existsSync, realpathSync, statSync } from 'node:fs'
import { resolve } from 'node:path'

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
  isDir = (path_str) => existsSync(path_str) && statSync(path_str).isDirectory()

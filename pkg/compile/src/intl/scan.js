import { existsSync, lstatSync, readdirSync, realpathSync } from 'node:fs'
import { basename, dirname, join, relative, resolve } from 'node:path'
import { ancestorDirs, isDir, isPathIn, posNorm, realDir } from '../fs.js'

const SKIP_DIR = new Set(['node_modules', 'dist', 'target']),
  EXT_DIR = 'ext',
  logicalDirOf = (start, root, ext_map) => {
    if (isPathIn(root, start)) return start
    let best_real = '',
      best_logical = ''
    for (const [real_root, logical_root] of ext_map) {
      if (isPathIn(real_root, start) && real_root.length > best_real.length) {
        best_real = real_root
        best_logical = logical_root
      }
    }
    if (!best_real) return ''
    const rel = relative(best_real, start)
    return rel ? join(best_logical, rel) : best_logical
  }

// Map symlinked ext/<ns>[/<comp>] realpaths back to logical paths under root
export const extMapBuild = (root, ext_rel = EXT_DIR) => {
    const ext_root = join(root, ext_rel),
      map = new Map()
    if (!existsSync(ext_root)) return map
    const record = (logical) => {
      try {
        const real = realpathSync(logical)
        if (!isPathIn(root, real) && isDir(real)) map.set(real, logical)
      } catch {}
    }
    for (const ns of readdirSync(ext_root, { withFileTypes: true })) {
      if (ns.name.startsWith('.')) continue
      const ns_path = join(ext_root, ns.name)
      if (lstatSync(ns_path).isSymbolicLink()) {
        record(ns_path)
        continue
      }
      if (!ns.isDirectory()) continue
      for (const comp of readdirSync(ns_path, { withFileTypes: true })) {
        if (comp.name.startsWith('.')) continue
        const comp_path = join(ns_path, comp.name)
        if (lstatSync(comp_path).isSymbolicLink()) record(comp_path)
      }
    }
    return map
  },
  // Walk upward from a JS file to locate the nearest component root containing i18n/<from_lang>/_.nt
  compDirFind = (file_path, root, from_lang, ext_map = null) => {
    const abs_root = realDir(root),
      raw_dir = dirname(file_path),
      logical = isPathIn(abs_root, resolve(raw_dir))
        ? resolve(raw_dir)
        : logicalDirOf(
            realDir(raw_dir),
            abs_root,
            ext_map ?? extMapBuild(abs_root)
          )
    if (!logical) return ''
    for (const dir of ancestorDirs(logical, abs_root)) {
      if (existsSync(join(dir, 'i18n', from_lang, '_.nt'))) return dir
      if (basename(dir) === 'demo') break
    }
    return ''
  },
  // Record component keys once, following symlinked directories while preserving logical keys.
  ntDirCollect = (
    dir_li,
    base,
    include_demo,
    demo_only = false,
    skip_dir_set = null
  ) => {
    const abs_base = realDir(base),
      dirs = new Map(),
      seen_real = new Set(),
      walk = (dir, demo) => {
        const real = realDir(dir)
        if (seen_real.has(real) || skip_dir_set?.has(real)) return
        seen_real.add(real)
        for (const entry of readdirSync(dir, { withFileTypes: true })) {
          const { name } = entry
          if (name.startsWith('.') || SKIP_DIR.has(name)) continue
          const full = join(dir, name),
            is_sub =
              entry.isDirectory() || (entry.isSymbolicLink() && isDir(full))
          if (!is_sub) continue
          if (name === 'i18n') {
            if (!demo_only || demo)
              dirs.set(posNorm(relative(abs_base, dir)), dir)
          } else if (name !== 'demo' || include_demo || demo_only || demo) {
            walk(full, demo || name === 'demo')
          }
        }
      }
    for (const path of dir_li) {
      const dir = resolve(abs_base, path)
      if (isDir(dir)) walk(dir, basename(dir) === 'demo')
    }
    return [...dirs].sort(([a], [b]) => a.localeCompare(b))
  }

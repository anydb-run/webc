import { cpSync, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { importScan } from '@webc.site/compile/deps.js'
import {
  DEFAULT_DEST,
  DEFAULT_UI_DIR,
  ERR_CLI,
  ERR_COMP_NOT_FOUND
} from '../const.js'

const REPO_UI_DIR = resolve(
    import.meta.dirname,
    '..',
    '..',
    '..',
    '..',
    DEFAULT_UI_DIR
  ),
  IGNORE_COPY = new Set(['demo']),
  jsWalk = (dir) => {
    const file_li = []
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name)
      if (entry.isDirectory()) {
        if (entry.name.startsWith('.') || IGNORE_COPY.has(entry.name)) continue
        file_li.push(...jsWalk(full))
      } else if (entry.name.endsWith('.js')) {
        file_li.push(full)
      }
    }
    return file_li
  },
  compRootOf = (src_root, target_path) => {
    const abs_root = resolve(src_root)
    let cur = target_path
    if (!existsSync(cur) || !statSync(cur).isDirectory()) cur = dirname(cur)
    while (cur.startsWith(abs_root + '/')) {
      const parent = dirname(cur)
      if (parent === abs_root) return cur.slice(abs_root.length + 1)
      cur = parent
    }
    return ''
  },
  pkgJsonUpdate = async (cwd, pkg_li) => {
    const pkg_path = resolve(cwd, 'package.json'),
      pkg = existsSync(pkg_path)
        ? JSON.parse(await read(pkg_path))
        : { name: 'app', private: true, type: 'module' },
      deps = pkg.dependencies ?? (pkg.dependencies = {})

    const added_li = []
    for (const name of pkg_li) {
      if (!deps[name]) {
        deps[name] = '*'
        added_li.push(name)
      }
    }
    if (added_li.length > 0 || !existsSync(pkg_path)) {
      write(pkg_path, JSON.stringify(pkg, null, 2) + '\n')
    }
    return added_li
  }

export default async ({
  comp_li,
  cwd = process.cwd(),
  from_dir = REPO_UI_DIR,
  dest = DEFAULT_DEST,
  install = true
}) => {
  if (!comp_li || comp_li.length === 0)
    throw [ERR_CLI, 'missing component name']
  const src_root = resolve(from_dir),
    dst_root = resolve(cwd, dest),
    queue = [...comp_li],
    copied_set = new Set(),
    pkg_set = new Set()

  while (queue.length > 0) {
    const comp = queue.shift()
    if (copied_set.has(comp)) continue
    const src_dir = join(src_root, comp)
    if (!existsSync(src_dir) || !statSync(src_dir).isDirectory()) {
      throw [ERR_COMP_NOT_FOUND, src_dir]
    }
    const dst_dir = join(dst_root, comp)
    mkdirSync(dst_dir, { recursive: true })
    cpSync(src_dir, dst_dir, {
      recursive: true,
      filter: (src) => !src.split('/').includes('demo')
    })
    copied_set.add(comp)

    for (const js_file of jsWalk(src_dir)) {
      const { rel_li, pkg_li } = importScan(await read(js_file), js_file)
      for (const pkg_name of pkg_li) pkg_set.add(pkg_name)
      for (const rel_spec of rel_li) {
        const target = resolve(dirname(js_file), rel_spec),
          dep_comp = compRootOf(src_root, target)
        if (dep_comp && dep_comp !== comp && !copied_set.has(dep_comp)) {
          queue.push(dep_comp)
        }
      }
    }
  }

  const added_pkg_li = await pkgJsonUpdate(cwd, [...pkg_set].sort())
  if (install && added_pkg_li.length > 0) {
    const { exitCode } = Bun.spawnSync(['bun', 'i'], {
      cwd,
      stdout: 'inherit',
      stderr: 'inherit'
    })
    if (exitCode !== 0) throw [ERR_CLI, 'bun i exited with ' + exitCode]
  }

  return {
    comp_li: [...copied_set],
    pkg_li: [...pkg_set].sort(),
    added_pkg_li
  }
}

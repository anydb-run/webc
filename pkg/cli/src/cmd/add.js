import {
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readlinkSync,
  realpathSync,
  symlinkSync,
  unlinkSync
} from 'node:fs'
import { isAbsolute, join, relative, resolve } from 'node:path'
import { siteInputs } from '@webc.site/site/conf.js'
import { DEFAULT_SITE_DIR, ERR_CLI } from '../const.js'
import { depClosure, projectDeps } from '../lib/depScan.js'
import { repoDefaultDir, repoEnsure } from '../lib/gitRepo.js'

// Link state of one entry under the target ext dir
const ST_NONE = 0
export const ST_OK = 1,
  ST_WRONG = 2,
  ST_REAL = 3,
  ST_BROKEN = 4

const stateOf = (path, want) => {
    const stat = lstatSync(path, { throwIfNoEntry: false })
    if (!stat) return ST_NONE
    if (!stat.isSymbolicLink()) return ST_REAL
    if (!existsSync(path)) return ST_BROKEN
    const raw = readlinkSync(path)
    if (isAbsolute(raw)) return ST_WRONG
    return realpathSync(path) === want ? ST_OK : ST_WRONG
  },
  entryList = (target) =>
    existsSync(target)
      ? readdirSync(target).filter((name) => !name.startsWith('.'))
      : [],
  linkList = (target) =>
    entryList(target).filter((name) =>
      lstatSync(join(target, name)).isSymbolicLink()
    ),
  uiDirResolve = (cwd, from) => {
    const dir = from ? resolve(cwd, from) : join(repoDefaultDir(cwd), 'ui')
    if (!existsSync(dir)) {
      throw [ERR_CLI, 'source ui directory not found: ' + dir]
    }
    return realpathSync(dir)
  }

// Ensure sibling webc repo (clone or pull), then symlink components and
// transitive dependencies into ext_dir using relative paths.
export default async (
  name_li = [],
  {
    cwd = process.cwd(),
    ext,
    from = '',
    repo,
    site_dir = DEFAULT_SITE_DIR,
    pull = true,
    spawnFn
  } = {}
) => {
  const {
      repo_dir,
      ui_dir: root,
      action
    } = await repoEnsure({ cwd, from, repo, pull, spawnFn }),
    created = [],
    skipped = []
  if (action === 'self') return { created, skipped, repo: repo_dir, action }
  const abs_cwd = realpathSync(resolve(cwd)),
    inputs = siteInputs(resolve(abs_cwd, site_dir)),
    [, configured] = inputs,
    abs_target = resolve(abs_cwd, ext ?? configured),
    base_target = existsSync(abs_target)
      ? realpathSync(abs_target)
      : abs_target,
    want_li = name_li.length
      ? name_li
      : projectDeps(abs_cwd, base_target, site_dir, inputs),
    closure = depClosure(root, want_li)
  if (!closure.length) return { created, skipped, repo: repo_dir, action }
  // Preflight all conflicts before creating target dir or modifying symlinks.
  const real_li = closure.filter(
    (name) => stateOf(join(base_target, name), join(root, name)) === ST_REAL
  )
  if (real_li.length) {
    throw [
      ERR_CLI,
      'private component exists, refuse to overwrite: ' + real_li.join(', ')
    ]
  }
  mkdirSync(abs_target, { recursive: true })
  // Relative links must be computed from the real target path.
  const target = realpathSync(abs_target)
  for (const name of closure) {
    const path = join(target, name),
      want = join(root, name),
      state = stateOf(path, want)
    if (state === ST_OK) {
      skipped.push(name)
      continue
    }
    if (state !== ST_NONE) unlinkSync(path)
    symlinkSync(relative(target, want), path, 'dir')
    created.push(name)
  }
  return { created, skipped, repo: repo_dir, action }
}

// Report links and conflicting real entries as [name, state] for list/check without mutating git repos.
export const addCheck = (
    cwd,
    ext_dir,
    from = '',
    site_dir = DEFAULT_SITE_DIR
  ) => {
    const root_dir = realpathSync(resolve(cwd)),
      [, configured] = siteInputs(resolve(root_dir, site_dir)),
      abs_target = resolve(root_dir, ext_dir ?? configured)
    if (!existsSync(abs_target)) return []
    const target = realpathSync(abs_target),
      name_li = entryList(target)
    if (!name_li.length) return []
    const root = uiDirResolve(cwd, from)
    return name_li.map((name) => [
      name,
      stateOf(join(target, name), join(root, name))
    ])
  },
  // Remove symlinks under ext_dir not required by project refs or their transitive deps.
  addPrune = (cwd, ext_dir, from = '', site_dir = DEFAULT_SITE_DIR) => {
    const abs_cwd = realpathSync(resolve(cwd)),
      inputs = siteInputs(resolve(abs_cwd, site_dir)),
      [, configured] = inputs,
      abs_target = resolve(abs_cwd, ext_dir ?? configured)
    if (!existsSync(abs_target)) return []
    const target = realpathSync(abs_target),
      root = uiDirResolve(cwd, from),
      keep_li = projectDeps(abs_cwd, target, site_dir, inputs),
      keep_set = new Set(depClosure(root, keep_li)),
      removed = []
    for (const name of linkList(target)) {
      if (keep_set.has(name)) continue
      unlinkSync(join(target, name))
      removed.push(name)
    }
    return removed
  }

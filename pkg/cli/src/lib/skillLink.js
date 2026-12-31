// Ensure sibling ../skill repo (clone/pull) and idempotently link *.md docs into downstream sites.
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  realpathSync,
  symlinkSync,
  unlinkSync
} from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { DEFAULT_FROM } from '@webc.site/compile/const.js'
import { isDir, posNorm } from '@webc.site/compile/fs.js'
import ntRead from '@webc.site/compile/ntRead.js'
import { isArr, isStr } from '@webc.site/compile/type.js'
import { DEFAULT_SKILL_REPO } from '../const.js'
import { repoSync } from './gitRepo.js'

const statLink = (path) => lstatSync(path, { throwIfNoEntry: false })

export const fromLangRead = (cwd) => {
    const file = join(cwd, 'i18n.nt')
    if (!existsSync(file)) return DEFAULT_FROM
    try {
      const raw = ntRead(file),
        from = isArr(raw) ? raw[0]?.from : raw?.from
      return isStr(from) && from.trim() ? from.trim() : DEFAULT_FROM
    } catch {
      return DEFAULT_FROM
    }
  },
  skillRepoDir = (cwd = process.cwd()) =>
    join(dirname(realpathSync(resolve(cwd))), 'skill'),
  // Pick lang directory with fallback order lang -> en -> zh.
  skillLangDir = (repo_dir, lang) => {
    for (const code of new Set([lang, 'en', 'zh'])) {
      const dir = join(repo_dir, code)
      if (isDir(dir)) return dir
    }
    return ''
  }

export default async (
  cwd = process.cwd(),
  {
    repo = DEFAULT_SKILL_REPO,
    pull = true,
    sync = true,
    repo_dir: custom_dir = '',
    spawnFn
  } = {}
) => {
  const abs_cwd = realpathSync(resolve(cwd)),
    skill_dir = join(abs_cwd, 'skill'),
    dir_stat = statLink(skill_dir)
  // Keep valid directory symlinks (e.g. webc repo itself) untouched.
  if (dir_stat?.isSymbolicLink() && existsSync(skill_dir)) return 0

  const repo_dir = custom_dir || skillRepoDir(abs_cwd)
  if (sync) {
    try {
      await repoSync(repo_dir, { repo, pull, spawnFn, tag: 'webc hook' })
    } catch (err) {
      const msg = Array.isArray(err) ? err[1] : String(err)
      console.error('webc hook: ' + msg)
      if (!existsSync(repo_dir)) return 0
    }
  } else if (!existsSync(repo_dir)) return 0

  // A previously dangling directory symlink must not be overwritten with mkdir.
  if (dir_stat?.isSymbolicLink()) return 0

  const src_dir = skillLangDir(repo_dir, fromLangRead(abs_cwd))
  if (!src_dir) return 0
  mkdirSync(skill_dir, { recursive: true })
  const real_skill = realpathSync(skill_dir)
  let count = 0
  for (const name of readdirSync(src_dir)) {
    if (!name.endsWith('.md')) continue
    const dst = join(real_skill, name),
      st = statLink(dst)
    if (st) {
      if (!st.isSymbolicLink() || existsSync(dst)) continue
      unlinkSync(dst)
    }
    symlinkSync(posNorm(relative(real_skill, join(src_dir, name))), dst)
    ++count
  }
  return count
}

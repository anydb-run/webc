#!/usr/bin/env -S bun
import { existsSync, lstatSync, symlinkSync } from 'node:fs'
import { join, relative } from 'node:path'
import { DEFAULT_SKILL_REPO } from './pkg/cli/src/const.js'
import { repoSync } from './pkg/cli/src/lib/gitRepo.js'
import {
  fromLangRead,
  skillLangDir,
  skillRepoDir
} from './pkg/cli/src/lib/skillLink.js'

const ROOT = import.meta.dirname,
  SKILL = join(ROOT, 'skill'),
  isLink = (path) => {
    try {
      return lstatSync(path).isSymbolicLink()
    } catch {
      return false
    }
  },
  main = async () => {
    if (isLink(SKILL) && existsSync(SKILL)) return
    if (existsSync(SKILL) && !isLink(SKILL)) {
      console.error('init: skill/ already exists and is not a symlink')
      process.exit(1)
    }
    const repo_dir = skillRepoDir(ROOT)
    if (!existsSync(repo_dir)) {
      try {
        await repoSync(repo_dir, { repo: DEFAULT_SKILL_REPO, tag: 'init' })
      } catch (err) {
        const msg = Array.isArray(err) ? err[1] : String(err)
        console.error('init: ' + msg)
        return
      }
    }
    if (isLink(SKILL)) return
    const target = skillLangDir(repo_dir, fromLangRead(ROOT))
    if (!target) {
      console.error('init: shared skill dir not found in: ' + repo_dir)
      return
    }
    symlinkSync(relative(ROOT, target), SKILL)
  }

await main()

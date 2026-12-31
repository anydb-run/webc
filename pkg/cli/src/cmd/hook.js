import { chmodSync, existsSync, mkdirSync, realpathSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import write from '@3-/write'
import { DEFAULT_SKILL_REPO, DEFAULT_WEBC_REPO, ERR_CLI } from '../const.js'
import { repoDefaultDir, workspaceSync } from '../lib/gitRepo.js'
import skillLink, { skillRepoDir } from '../lib/skillLink.js'
import svgStage from '../lib/svgStage.js'
import add from './add.js'
import check from './check.js'

const HOOKS_DIR = '.githooks',
  PRE_COMMIT = '.githooks/pre-commit',
  PRE_COMMIT_SH =
    '#!/bin/sh\nexec bun ./node_modules/.bin/webc hook pre-commit\n',
  CODEGRAPH = 'codegraph',
  TAG = 'pre-commit',
  run = (cwd, cmd_li) =>
    Bun.spawnSync(cmd_li, { cwd, stdout: 'inherit', stderr: 'inherit' }),
  indexSync = (cwd) => {
    if (!Bun.which(CODEGRAPH)) {
      console.error(TAG + ': codegraph not found, skipping index sync')
      return
    }
    const { success } = run(
      cwd,
      existsSync(join(cwd, '.codegraph'))
        ? [CODEGRAPH, 'sync', '--quiet']
        : [CODEGRAPH, 'init', '-y']
    )
    if (!success) console.error(TAG + ': codegraph index update failed')
  }

// Configure git core.hooksPath, ensure pre-commit, sync sibling webc/skill repos, and link shared assets
export const hookInstall = async (
    cwd = process.cwd(),
    {
      repo = DEFAULT_SKILL_REPO,
      webc_repo = DEFAULT_WEBC_REPO,
      pull = true,
      spawnFn
    } = {}
  ) => {
    const abs_cwd = realpathSync(resolve(cwd)),
      webc_dir = repoDefaultDir(abs_cwd),
      is_self = abs_cwd === webc_dir && existsSync(join(webc_dir, 'ui'))

    if (is_self) {
      await skillLink(abs_cwd, { repo, pull, spawnFn })
    } else {
      const skill_dir = skillRepoDir(abs_cwd)
      await workspaceSync(dirname(abs_cwd), {
        webc_dir,
        skill_dir,
        webc_repo,
        skill_repo: repo,
        pull,
        soft: true,
        spawnFn,
        tag: 'webc hook'
      })
      await skillLink(abs_cwd, { sync: false, repo_dir: skill_dir })
      const ui_dir = join(webc_dir, 'ui')
      if (existsSync(join(abs_cwd, 'site/site.nt')) && existsSync(ui_dir)) {
        try {
          await add([], { cwd: abs_cwd, from: ui_dir, pull: false })
        } catch (err) {
          const msg = Array.isArray(err) ? err[1] : String(err)
          console.error('webc hook: ' + msg)
        }
      }
    }

    if (!existsSync(join(abs_cwd, '.git'))) return 0
    if (!run(abs_cwd, ['git', 'config', 'core.hooksPath', HOOKS_DIR]).success) {
      console.error('hook install: could not set core.hooksPath')
      return ERR_CLI
    }
    const hook_path = join(abs_cwd, PRE_COMMIT)
    if (!existsSync(hook_path)) {
      mkdirSync(join(abs_cwd, HOOKS_DIR), { recursive: true })
      write(hook_path, PRE_COMMIT_SH)
    }
    chmodSync(hook_path, 0o755)
    return 0
  },
  // Run shared pre-commit checks: fmt, style units, link check, knip, SVG optimize, codegraph, custom hook
  hookPreCommit = async (cwd = process.cwd(), from_ui = '') => {
    if (!run(cwd, ['bun', 'fmt', '--staged']).success) return ERR_CLI
    const code = await check(cwd, from_ui, true)
    if (code) return code
    await svgStage(cwd)
    indexSync(cwd)
    const custom_hook = join(cwd, 'tool/pre-commit.js')
    if (existsSync(custom_hook)) {
      if (!run(cwd, ['bun', custom_hook]).success) return ERR_CLI
    }
    return 0
  }

import { chmodSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { ERR_CLI } from '../const.js'
import svgStage from '../lib/svgStage.js'
import check from './check.js'

const HOOKS_DIR = '.githooks',
  PRE_COMMIT = '.githooks/pre-commit',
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

// Configure git core.hooksPath to .githooks during `bun i` prepare lifecycle
export const hookInstall = (cwd = process.cwd()) => {
    if (!existsSync(join(cwd, '.git'))) return 0
    if (!run(cwd, ['git', 'config', 'core.hooksPath', HOOKS_DIR]).success) {
      console.error('hook install: could not set core.hooksPath')
      return ERR_CLI
    }
    const hook_path = join(cwd, PRE_COMMIT)
    if (existsSync(hook_path)) chmodSync(hook_path, 0o755)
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

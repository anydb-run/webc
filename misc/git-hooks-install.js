#!/usr/bin/env -S bun
/**
 * Installs the repository's committed git hooks.
 *
 * Runs automatically from the "prepare" script, so `bun install` is all a
 * fresh clone needs. Hooks live in `.githooks/`; this points git at that
 * directory and makes every hook executable.
 */
import { chmodSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = join(import.meta.dirname, '..'),
  HOOKS_DIR = '.githooks',
  HOOK_LI = ['pre-commit'],
  STDIO = 'inherit',
  NAME = 'git-hooks-install',
  run = (cmd_li) =>
    Bun.spawnSync(cmd_li, { cwd: ROOT, stdout: STDIO, stderr: STDIO }),
  { success } = run(['git', 'config', 'core.hooksPath', HOOKS_DIR])

if (!success) {
  console.error(NAME + ': could not set core.hooksPath')
  process.exit(1)
}

HOOK_LI.forEach((hook) => {
  try {
    chmodSync(join(ROOT, HOOKS_DIR, hook), 0o755)
  } catch (error) {
    console.error(NAME + ': could not make ' + hook + ' executable', error)
    process.exit(1)
  }
})

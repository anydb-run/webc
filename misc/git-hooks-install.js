#!/usr/bin/env -S bun
/**
 * Installs the repository's committed git hooks.
 *
 * Runs automatically from the "prepare" script, so `bun install` is all a
 * fresh clone needs. Hooks live in `.githooks/`; this points git at that
 * directory and makes every hook executable.
 */
import { chmodSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = join(import.meta.dirname, '..'),
  HOOKS_DIR = '.githooks',
  EXEC_LI = [
    '.githooks/pre-commit',
    'misc/pre-commit.js',
    'misc/style-unit-check.js'
  ],
  STDIO = 'inherit',
  NAME = 'git-hooks-install',
  run = (cmd_li) =>
    Bun.spawnSync(cmd_li, { cwd: ROOT, stdout: STDIO, stderr: STDIO })

if (!existsSync(join(ROOT, '.git'))) process.exit(0)

const { success } = run(['git', 'config', 'core.hooksPath', HOOKS_DIR])

if (!success) {
  console.error(NAME + ': could not set core.hooksPath')
  process.exit(1)
}

EXEC_LI.forEach((rel) => {
  try {
    chmodSync(join(ROOT, rel), 0o755)
  } catch (error) {
    console.error(NAME + ': could not make ' + rel + ' executable', error)
    process.exit(1)
  }
})

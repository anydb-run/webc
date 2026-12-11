#!/usr/bin/env -S bun
/**
 * Git pre-commit task: format staged files, then keep the CodeGraph index
 * current. The index is created on first use and synced afterwards.
 */
import { existsSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = join(import.meta.dirname, '..'),
  CODEGRAPH = 'codegraph',
  CODEGRAPH_DIR = join(ROOT, '.codegraph'),
  STDIO = 'inherit',
  TAG = 'pre-commit',
  run = (cmd_li) =>
    Bun.spawnSync(cmd_li, { cwd: ROOT, stdout: STDIO, stderr: STDIO }),
  indexSync = () => {
    if (!Bun.which(CODEGRAPH)) {
      console.error(TAG + ': codegraph not found, skipping index sync')
      return
    }

    const { success } = run(
      existsSync(CODEGRAPH_DIR)
        ? [CODEGRAPH, 'sync', '--quiet']
        : [CODEGRAPH, 'init', '-y']
    )

    if (!success) console.error(TAG + ': codegraph index update failed')
  },
  { success: fmt_ok } = run(['bun', 'fmt', '--staged']),
  { success: unit_ok } = run(['bun', 'misc/style-unit-check.js', '--staged'])

indexSync()
process.exit(fmt_ok && unit_ok ? 0 : 1)

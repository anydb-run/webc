#!/usr/bin/env -S bun

import { spawnSync } from 'node:child_process'
import { readFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'

const ROOT_DIR = resolve(import.meta.dirname, '..'),
  TIER_LI = [
    ['pkg/web', 'pkg/lynx', 'pkg/rx', 'pkg/i18n', 'pkg/compile'],
    ['pkg/rsbuild'],
    ['pkg/cli']
  ],
  logGray = (msg) => console.log('\x1b[90m' + msg + '\x1b[0m'),
  logGreen = (msg) => console.log('\x1b[32m' + msg + '\x1b[0m'),
  isPublished = (name, version) => {
    const res = spawnSync('npm', ['view', name + '@' + version, 'version'], {
      stdio: 'pipe',
      encoding: 'utf8'
    })
    return res.status === 0 && res.stdout.trim() === version
  },
  publishDir = async (rel_dir, dry_run) => {
    const cwd = resolve(ROOT_DIR, rel_dir),
      { name, version } = JSON.parse(
        await readFile(join(cwd, 'package.json'), 'utf8')
      )

    if (!dry_run && isPublished(name, version)) {
      logGray('跳过已发布: ' + name + '@' + version)
      return
    }
    const arg_li = ['publish', '--access', 'public']
    if (dry_run) arg_li.push('--dry-run')
    const res = spawnSync(process.execPath, arg_li, { cwd, stdio: 'inherit' })
    if (res.status !== 0) {
      throw new Error('bun ' + arg_li.join(' ') + ' failed in ' + rel_dir)
    }
    if (!dry_run) logGreen('已发布: ' + name + '@' + version)
  },
  main = async () => {
    const dry_run = process.argv.includes('--dry-run')
    for (let i = 0; i < TIER_LI.length; ++i) {
      const group_li = TIER_LI[i]
      for (let j = 0; j < group_li.length; ++j) {
        await publishDir(group_li[j], dry_run)
      }
    }
  }

if (import.meta.main) await main()

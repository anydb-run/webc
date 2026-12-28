#!/usr/bin/env -S bun

import { spawnSync } from 'node:child_process'
import { mkdtempDisposableSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import read from '@1-/read'
import siteNpm from '../pkg/site/npm.js'
import yargs from 'yargs'
import { hideBin } from 'yargs/helpers'

const ROOT_DIR = resolve(import.meta.dirname, '..'),
  PKG_LI = [
    'pkg/3d',
    'pkg/compile',
    'pkg/pugc',
    'pkg/rsbuild',
    'pkg/site',
    'pkg/cli'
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
      pkg = JSON.parse(await read(join(cwd, 'package.json'))),
      { name, version } = pkg

    if (!dry_run && isPublished(name, version)) {
      logGray('跳过已发布: ' + name + '@' + version)
      return
    }
    using stage =
      rel_dir === 'pkg/site'
        ? mkdtempDisposableSync(join(tmpdir(), 'webc-npm-'))
        : null
    if (stage) await siteNpm(stage.path, pkg)
    const arg_li = ['publish', '--access', 'public']
    if (dry_run) arg_li.push('--dry-run')
    const res = spawnSync(process.execPath, arg_li, {
      cwd: stage ? stage.path : cwd,
      stdio: 'inherit'
    })
    if (res.status !== 0) {
      throw new Error('bun ' + arg_li.join(' ') + ' failed in ' + rel_dir)
    }
    if (!dry_run) logGreen('已发布: ' + name + '@' + version)
  },
  main = async (argv = hideBin(process.argv)) => {
    const args = await yargs(argv)
        .scriptName('publish-npm')
        .option('dry-run', { type: 'boolean', default: false })
        .option('pkg', { type: 'array', default: [] })
        .help()
        .parseAsync(),
      only_set = new Set(args.pkg.map(String))

    for (const dir of PKG_LI)
      if (!only_set.size || only_set.has(dir))
        await publishDir(dir, args.dryRun)
  }

if (import.meta.main) await main()

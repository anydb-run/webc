#!/usr/bin/env -S bun

import { resolve } from 'node:path'
import { $ } from 'zx'

const ROOT_DIR = resolve(import.meta.dirname, '..'),
  DEP = 'prod,dev,peer,optional,bundle',
  arg_li = process.argv.slice(2)

$.verbose = 1
$.cwd = ROOT_DIR

// Upgrade prod, dev, peer, optional, and bundle dependencies across root and workspaces
await $`./node_modules/.bin/ncu -u --root --workspaces --dep ${DEP} ${arg_li}`
// Refresh lockfile and transitive packages (e.g. @rspack/core under @rsbuild/core)
await $`bun update`
await $`bun i`

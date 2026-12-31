#!/usr/bin/env -S bun

import { resolve } from 'node:path'
import distNpm from '@i18n.site/dist_npm'

const ROOT_DIR = resolve(import.meta.dirname, '..')

// Delegate hash-based topological npm publishing to @i18n.site/dist_npm
if (import.meta.main) {
  await distNpm(undefined, ROOT_DIR, './misc/publish-npm.js')
}

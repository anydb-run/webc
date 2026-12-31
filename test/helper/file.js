import { afterAll } from 'bun:test'
import { mkdtempDisposableSync } from 'node:fs'
import { join } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import siteCopy from './site.js'

// Generated modules need the workspace's package resolution.
export const repoTemp = (name) =>
    mkdtempDisposableSync(
      join(import.meta.dirname, '../..', '.cache-ui-' + name + '-')
    ),
  // Lazily share one project between builds in the same test file.
  siteFixture = () => {
    let temp
    afterAll(() => temp?.remove(), 60000)
    return () => {
      if (!temp) {
        temp = repoTemp('site')
        siteCopy(temp.path)
      }
      return temp.path
    }
  },
  pkgWrite = (dir, name, dependencies = {}) =>
    write(
      join(dir, 'package.json'),
      JSON.stringify({ name, dependencies }, null, 2) + '\n'
    ),
  pkgRead = async (dir) => JSON.parse(await read(join(dir, 'package.json')))

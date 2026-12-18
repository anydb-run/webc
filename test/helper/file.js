import { afterAll, expect } from 'bun:test'
import { existsSync, mkdtempDisposableSync } from 'node:fs'
import { join } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import siteCopy from './site.js'

export const FAVICON_LI = [
    'favicon.svg',
    'favicon.ico',
    'favicon-96x96.png',
    'apple-touch-icon.png',
    'web-app-manifest-192x192.png',
    'web-app-manifest-512x512.png',
    'maskable-192x192.png',
    'maskable-512x512.png',
    'site.webmanifest'
  ],
  // Keep generated modules under the workspace for package resolution and out of Git.
  repoTemp = (name) =>
    mkdtempDisposableSync(
      join(import.meta.dirname, '../..', '.cache-ui-' + name + '-')
    ),
  // Lazily share one project between builds in the same test file.
  siteFixture = () => {
    let temp
    afterAll(() => temp?.remove())
    return () => {
      if (!temp) {
        temp = repoTemp('site')
        siteCopy(temp.path)
      }
      return temp.path
    }
  },
  fileCheck = (dir, present_li, absent_li = []) => {
    for (const rel of present_li)
      expect(existsSync(join(dir, rel)), rel).toBe(true)
    for (const rel of absent_li)
      expect(existsSync(join(dir, rel)), rel).toBe(false)
  },
  pkgWrite = (dir, name, dependencies = {}) =>
    write(
      join(dir, 'package.json'),
      JSON.stringify({ name, dependencies }, null, 2) + '\n'
    ),
  pkgRead = async (dir) => JSON.parse(await read(join(dir, 'package.json')))

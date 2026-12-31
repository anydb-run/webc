#!/usr/bin/env -S bun
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import read from '@1-/read'
import { fromLangRead } from '../pkg/cli/src/lib/skillLink.js'
import { compEntries } from '../pkg/compile/src/scan.js'
import { mdBrief } from '../ui/markdown/_.js'

const ROOT = join(import.meta.dirname, '..'),
  FROM = fromLangRead(ROOT)

for (const { name, dir } of compEntries(join(ROOT, 'ui'))) {
  const file = join(dir, 'i18n', FROM, 'README.md'),
    [title, body] = mdBrief(existsSync(file) ? await read(file) : ''),
    [line] = body.split('\n', 1)
  console.log(name + '\t' + (line.trim() || title))
}

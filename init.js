#!/usr/bin/env -S bun
import { existsSync, lstatSync, readFileSync, symlinkSync } from 'node:fs'
import { join, resolve } from 'node:path'

const ROOT = import.meta.dirname,
  SKILL = join(ROOT, 'skill'),
  langRead = () => {
    const file = join(ROOT, 'i18n.nt')
    if (!existsSync(file)) return 'zh'
    const match = readFileSync(file, 'utf8').match(/^\s*from:\s*([^\s#]+)/m)
    return match ? match[1] : 'zh'
  },
  isLink = (path) => {
    try {
      return lstatSync(path).isSymbolicLink()
    } catch {
      return false
    }
  },
  main = () => {
    if (isLink(SKILL)) return
    if (existsSync(SKILL)) {
      console.error('init: skill/ already exists and is not a symlink')
      process.exit(1)
    }
    const lang = langRead(),
      target = resolve(ROOT, '../skill', lang)
    if (!existsSync(target)) {
      console.error('init: shared skill dir not found: ' + target)
      process.exit(1)
    }
    symlinkSync('../skill/' + lang, SKILL)
  }

main()

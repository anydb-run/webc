// Idempotently link shared ../skill/<lang>/*.md docs into downstream sites.
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  symlinkSync
} from 'node:fs'
import { join, resolve } from 'node:path'

const langRead = (cwd) => {
    const file = join(cwd, 'i18n.nt')
    if (!existsSync(file)) return 'zh'
    const match = readFileSync(file, 'utf8').match(/^\s*from:\s*([^\s#]+)/m)
    return match ? match[1] : 'zh'
  },
  entryExists = (path) => {
    try {
      lstatSync(path)
      return true
    } catch {
      return false
    }
  }

export default (cwd = process.cwd()) => {
  const skill_dir = join(cwd, 'skill')
  if (entryExists(skill_dir) && lstatSync(skill_dir).isSymbolicLink()) return 0
  const lang = langRead(cwd),
    src_dir = resolve(cwd, '../skill', lang)
  if (!existsSync(src_dir)) return 0
  mkdirSync(skill_dir, { recursive: true })
  let count = 0
  for (const name of readdirSync(src_dir)) {
    if (!name.endsWith('.md')) continue
    const dst = join(skill_dir, name)
    if (entryExists(dst)) continue
    symlinkSync('../../skill/' + lang + '/' + name, dst)
    ++count
  }
  return count
}

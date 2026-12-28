import { join } from 'node:path'
import { ERR_CLI } from '../const.js'
import { repoCheckRun } from '../lib/repoCheck.js'
import { styleUnitRun } from '../lib/styleUnit.js'
import { addCheck, ST_OK } from './add.js'

// Check ext/webc symlinks when present; catch CLI tuple errors cleanly.
const extCheck = (cwd, from_ui = '', tag = 'check') => {
    try {
      const bad_li = addCheck(cwd, undefined, from_ui).filter(
        ([, state]) => state !== ST_OK
      )
      if (bad_li.length) {
        console.error(
          tag +
            ': broken component links: ' +
            bad_li.map(([name]) => name).join(', ')
        )
        return false
      }
      return true
    } catch (err) {
      console.error(tag + ': ' + (Array.isArray(err) ? err[1] : err.message))
      return false
    }
  },
  knipRun = (cwd) => {
    const bin = join(cwd, 'node_modules/.bin/knip')
    return Bun.spawnSync([bin], { cwd, stdout: 'inherit', stderr: 'inherit' })
      .success
  }

// Run unified repository checks: style units, static guards, ext/webc symlinks, and knip.
export default async (cwd = process.cwd(), from_ui = '', staged = false) => {
  if (!(await styleUnitRun(cwd, staged))) return ERR_CLI
  if (!(await repoCheckRun(cwd))) return ERR_CLI
  if (!extCheck(cwd, from_ui, staged ? 'pre-commit' : 'check')) return ERR_CLI
  if (!knipRun(cwd)) return ERR_CLI
  return 0
}

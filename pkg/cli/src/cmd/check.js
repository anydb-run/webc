import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { DEFAULT_EXT_DIR, ERR_CLI } from '../const.js'
import { repoCheckRun } from '../lib/repoCheck.js'
import { styleUnitRun } from '../lib/styleUnit.js'
import { addCheck, ST_OK } from './add.js'

// Check ext/webc symlinks when present; catch CLI tuple errors cleanly.
export const extCheck = (cwd, from_ui = '', tag = 'check') => {
    if (!existsSync(join(cwd, DEFAULT_EXT_DIR))) return true
    try {
      const bad_li = addCheck(cwd, DEFAULT_EXT_DIR, from_ui).filter(
        ([, state]) => state !== ST_OK
      )
      if (bad_li.length) {
        console.error(
          tag +
            ': broken ext/webc links: ' +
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
    if (!existsSync(join(cwd, 'knip.json')) || !existsSync(bin)) return true
    return Bun.spawnSync([bin], { cwd, stdout: 'inherit', stderr: 'inherit' })
      .success
  }

// Run unified repository checks: style units, static guards, ext/webc symlinks, and knip.
export default async (cwd = process.cwd(), from_ui = '') => {
  if (!(await styleUnitRun(cwd, false))) return ERR_CLI
  if (!(await repoCheckRun(cwd))) return ERR_CLI
  if (!extCheck(cwd, from_ui, 'check')) return ERR_CLI
  if (!knipRun(cwd)) return ERR_CLI
  return 0
}

import { ERR_CLI } from '../const.js'

// Run i18n-site CLI in target workspace root to translate .nt and docs
export default (cwd = process.cwd(), extra_li = []) => {
  const bin = Bun.which('i18n-site')
  if (!bin) throw [ERR_CLI, 'i18n-site command not found in PATH']
  const { exitCode } = Bun.spawnSync([bin, ...extra_li], {
    cwd,
    stdout: 'inherit',
    stderr: 'inherit',
    stdin: 'inherit'
  })
  if (exitCode !== 0) throw [ERR_CLI, 'i18n-site exited with ' + exitCode]
}

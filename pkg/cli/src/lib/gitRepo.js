import { existsSync, realpathSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { isDir } from '@webc.site/compile/fs.js'
import { DEFAULT_WEBC_REPO, ERR_CLI } from '../const.js'

const defaultSpawn = (cmd_li, opt = {}) =>
    Bun.spawnSync(cmd_li, {
      stdout: opt.capture ? 'pipe' : 'ignore',
      stderr: opt.capture ? 'pipe' : 'inherit'
    }),
  runGit = (spawnFn, arg_li, err_msg, capture = false) => {
    const res = spawnFn(['git', ...arg_li], { capture })
    if (!res.success) throw [ERR_CLI, err_msg]
    return capture ? res.stdout.toString().trim() : ''
  }

// A linked CLI and the linked components must share the same checkout.
export const repoDefaultDir = (cwd = process.cwd()) => {
    const root = realpathSync(resolve(cwd)),
      file = join(root, 'package.json')
    if (existsSync(file)) {
      const spec = JSON.parse(readFileSync(file, 'utf8')).devDependencies?.[
        '@webc.site/cli'
      ]
      if (spec?.startsWith('link:'))
        return resolve(root, spec.slice(5), '../..')
    }
    return join(dirname(root), 'webc')
  },
  // Clone webc into parent dir when absent, or fast-forward pull when clean.
  // Explicit local `from` skips git completely.
  repoEnsure = ({
    cwd = process.cwd(),
    from = '',
    repo = DEFAULT_WEBC_REPO,
    pull = true,
    spawnFn = defaultSpawn
  } = {}) => {
    if (from) {
      const ui_dir = resolve(cwd, from)
      if (!isDir(ui_dir)) {
        throw [ERR_CLI, 'source ui directory not found: ' + ui_dir]
      }
      return {
        repo_dir: dirname(realpathSync(ui_dir)),
        ui_dir: realpathSync(ui_dir),
        action: 'local'
      }
    }

    const abs_cwd = realpathSync(resolve(cwd)),
      repo_dir = repoDefaultDir(abs_cwd),
      ui_dir = join(repo_dir, 'ui')

    // Avoid pulling the repo when running inside webc itself.
    if (abs_cwd === repo_dir && isDir(ui_dir)) {
      return { repo_dir, ui_dir: realpathSync(ui_dir), action: 'self' }
    }

    if (!existsSync(repo_dir)) {
      runGit(
        spawnFn,
        ['clone', '--depth', '1', repo, repo_dir],
        'git clone failed: ' + repo
      )
      if (!isDir(ui_dir)) {
        throw [ERR_CLI, 'cloned repo missing ui directory: ' + ui_dir]
      }
      return { repo_dir, ui_dir: realpathSync(ui_dir), action: 'cloned' }
    }

    if (!existsSync(join(repo_dir, '.git'))) {
      if (!isDir(ui_dir)) {
        throw [ERR_CLI, 'existing directory is not a git repo: ' + repo_dir]
      }
      return { repo_dir, ui_dir: realpathSync(ui_dir), action: 'present' }
    }

    let action = 'present'
    if (pull) {
      const status = runGit(
        spawnFn,
        ['-C', repo_dir, 'status', '--porcelain'],
        'git status failed: ' + repo_dir,
        true
      )
      if (status) {
        console.error(
          'webc add: ' + repo_dir + ' has local changes, skipping git pull'
        )
        action = 'dirty'
      } else {
        runGit(
          spawnFn,
          ['-C', repo_dir, 'pull', '--ff-only'],
          'git pull failed: ' + repo_dir + ' (use --no-pull to work offline)'
        )
        action = 'pulled'
      }
    }

    if (!isDir(ui_dir)) {
      throw [ERR_CLI, 'webc repo missing ui directory: ' + ui_dir]
    }
    return { repo_dir, ui_dir: realpathSync(ui_dir), action }
  }

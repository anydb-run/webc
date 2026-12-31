import { existsSync, readFileSync, realpathSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { $ } from 'zx'
import { isDir } from '@webc.site/compile/fs.js'
import { DEFAULT_SKILL_REPO, DEFAULT_WEBC_REPO, ERR_CLI } from '../const.js'

$.verbose = 1

const defaultSpawn = async (cmd_li, opt = {}) => {
    const [bin, ...arg_li] = cmd_li,
      proc = $`${bin} ${arg_li}`.nothrow(),
      res = await (opt.capture ? proc.quiet() : proc)
    return { success: res.exitCode === 0, stdout: res.stdout }
  },
  runGit = async (spawnFn, arg_li, err_msg, capture = false) => {
    const res = await spawnFn(['git', ...arg_li], { capture })
    if (!res.success) throw [ERR_CLI, err_msg]
    return capture ? String(res.stdout ?? '').trim() : ''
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
  // Shallow-clone a git repo when absent, or fast-forward pull when clean.
  repoSync = async (
    repo_dir,
    { repo, pull = true, spawnFn = defaultSpawn, tag = 'webc' } = {}
  ) => {
    if (!existsSync(repo_dir)) {
      await runGit(
        spawnFn,
        ['clone', '--depth', '1', repo, repo_dir],
        'git clone failed: ' + repo
      )
      return 'cloned'
    }

    if (!existsSync(join(repo_dir, '.git'))) return 'present'
    if (!pull) return 'present'

    const status = await runGit(
      spawnFn,
      ['-C', repo_dir, 'status', '--porcelain'],
      'git status failed: ' + repo_dir,
      true
    )
    if (status) {
      console.error(
        tag + ': ' + repo_dir + ' has local changes, skipping git pull'
      )
      return 'dirty'
    }
    await runGit(
      spawnFn,
      ['-C', repo_dir, 'pull', '--ff-only'],
      'git pull failed: ' + repo_dir + ' (use --no-pull to work offline)'
    )
    return 'pulled'
  },
  // Concurrently clone or fast-forward pull sibling webc and skill repos.
  workspaceSync = async (
    parent_dir,
    {
      webc_dir = join(parent_dir, 'webc'),
      skill_dir = join(parent_dir, 'skill'),
      webc_repo = DEFAULT_WEBC_REPO,
      skill_repo = DEFAULT_SKILL_REPO,
      pull = true,
      sync_webc = true,
      sync_skill = true,
      soft = false,
      spawnFn,
      tag = 'webc'
    } = {}
  ) => {
    const runOne = async (enabled, dir, repo) => {
        if (!enabled) return { dir, action: 'skip', err: '' }
        try {
          return {
            dir,
            action: await repoSync(dir, { repo, pull, spawnFn, tag }),
            err: ''
          }
        } catch (err) {
          const msg = Array.isArray(err) ? err[1] : String(err)
          if (!soft) throw err
          console.error(tag + ': ' + msg)
          return { dir, action: 'error', err: msg }
        }
      },
      [webc, skill] = await Promise.all([
        runOne(sync_webc, webc_dir, webc_repo),
        runOne(sync_skill, skill_dir, skill_repo)
      ])
    return { webc, skill }
  },
  // Clone webc into parent dir when absent, or fast-forward pull when clean.
  // Explicit local `from` skips git completely.
  repoEnsure = async ({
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

    const existed = existsSync(repo_dir),
      action = await repoSync(repo_dir, {
        repo,
        pull,
        spawnFn,
        tag: 'webc add'
      })

    if (!isDir(ui_dir)) {
      throw [
        ERR_CLI,
        action === 'cloned'
          ? 'cloned repo missing ui directory: ' + ui_dir
          : existed && !existsSync(join(repo_dir, '.git'))
            ? 'existing directory is not a git repo: ' + repo_dir
            : 'webc repo missing ui directory: ' + ui_dir
      ]
    }
    return { repo_dir, ui_dir: realpathSync(ui_dir), action }
  }

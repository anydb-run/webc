import { describe, expect, test } from 'bun:test'
import {
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempDisposableSync,
  readlinkSync,
  realpathSync,
  symlinkSync,
  writeFileSync
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import add, {
  addCheck,
  addPrune,
  ST_BROKEN,
  ST_OK,
  ST_REAL,
  ST_WRONG
} from '../pkg/cli/src/cmd/add.js'
import checkCmd from '../pkg/cli/src/cmd/check.js'
import {
  DEFAULT_SKILL_REPO,
  DEFAULT_WEBC_REPO,
  ERR_CLI,
  ERR_COMP_NOT_FOUND
} from '../pkg/cli/src/const.js'
import { hookInstall } from '../pkg/cli/src/cmd/hook.js'
import { repoEnsure } from '../pkg/cli/src/lib/gitRepo.js'
import skillLink, { skillLangDir } from '../pkg/cli/src/lib/skillLink.js'

const file = (path, text) => {
  mkdirSync(join(path, '..'), { recursive: true })
  writeFileSync(path, text)
}

describe('add command (git clone/pull + relative symlinks)', () => {
  test('add and prune keep components referenced only by external site styles', async () => {
    using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-style-'))
    const root = realpathSync(tmp.path),
      cwd = join(root, 'project'),
      from = join(root, 'components')
    file(
      join(cwd, 'site/site.nt'),
      'ext: vendor/ui\nstyle: ../theme.styl\nnot_found: false\n'
    )
    file(join(cwd, 'theme.styl'), "@require '@webc.site/ui/Theme/_.styl'\n")
    file(join(from, 'Theme/_.styl'), "@require '../Base/_.styl'\n")
    file(join(from, 'Base/_.styl'), '')
    file(join(from, 'Old/_.js'), '')
    expect((await add([], { cwd, from })).created.sort()).toEqual([
      'Base',
      'Theme'
    ])
    expect(lstatSync(join(cwd, 'vendor/ui/Theme')).isSymbolicLink()).toBe(true)
    await add(['Old'], { cwd, from })
    expect(addPrune(cwd, undefined, from)).toEqual(['Old'])
    expect(addCheck(cwd, undefined, from).sort()).toEqual([
      ['Base', ST_OK],
      ['Theme', ST_OK]
    ])
  })

  test('repoEnsure clones when missing, pulls when clean, and skips dirty/no-pull/local', async () => {
    using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-repo-'))
    const root = realpathSync(tmp.path),
      site = join(root, 'my-site'),
      webc = join(root, 'webc'),
      calls = []
    mkdirSync(site, { recursive: true })

    // 1. Missing sibling webc dir -> shallow git clone
    const cloned = await repoEnsure({
      cwd: site,
      repo: 'https://example.com/webc.git',
      spawnFn: (cmd) => {
        calls.push(cmd)
        if (cmd[1] === 'clone') file(join(webc, 'ui/Btn/_.js'), '')
        return { success: true }
      }
    })
    expect(cloned.action).toBe('cloned')
    expect(calls[0]).toEqual([
      'git',
      'clone',
      '--depth',
      '1',
      'https://example.com/webc.git',
      webc
    ])

    // 2. Existing clean git repo -> git pull --ff-only
    mkdirSync(join(webc, '.git'), { recursive: true })
    calls.length = 0
    const pulled = await repoEnsure({
      cwd: site,
      spawnFn: (cmd) => {
        calls.push(cmd)
        return { success: true, stdout: Buffer.from('') }
      }
    })
    expect(pulled.action).toBe('pulled')
    expect(calls).toEqual([
      ['git', '-C', webc, 'status', '--porcelain'],
      ['git', '-C', webc, 'pull', '--ff-only']
    ])

    // 3. Existing dirty git repo -> skip pull safely
    calls.length = 0
    const dirty = await repoEnsure({
      cwd: site,
      spawnFn: (cmd) => {
        calls.push(cmd)
        return { success: true, stdout: Buffer.from(' M ui/Btn/_.js\n') }
      }
    })
    expect(dirty.action).toBe('dirty')
    expect(calls).toEqual([['git', '-C', webc, 'status', '--porcelain']])

    // 4. pull: false -> skip git entirely
    calls.length = 0
    const no_pull = await repoEnsure({
      cwd: site,
      pull: false,
      spawnFn: (cmd) => {
        calls.push(cmd)
        return { success: true }
      }
    })
    expect(no_pull.action).toBe('present')
    expect(calls).toEqual([])

    // 5. Explicit from -> skip git entirely
    calls.length = 0
    const local = await repoEnsure({
      cwd: site,
      from: join(webc, 'ui'),
      spawnFn: (cmd) => {
        calls.push(cmd)
        return { success: true }
      }
    })
    expect(local.action).toBe('local')
    expect(calls).toEqual([])
  })

  test('symlinks sibling webc components via AST scan, handles check, clash, and prune', async () => {
    using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-add-'))
    const cwd = tmp.path,
      from = join(cwd, 'webc/ui'),
      site = join(cwd, 'site')
    mkdirSync(join(cwd, 'webc/.git'), { recursive: true })
    file(join(from, 'A/_.js'), "import '../B/_.js'\n// '../Unused/_.js'")
    file(join(from, 'B/_.js'), "import '../C/_.js'")
    file(join(from, 'B/demo/_.js'), "import '../../D/_.js'")
    file(join(from, 'C/_.js'), '')
    file(join(from, 'D/_.js'), '')
    file(join(from, 'Unused/_.js'), '')
    file(join(site, 'site/entry/app.js'), "import '../../ext/webc/A/_.js'")
    file(join(site, 'ui/Own/_.js'), "import '../../ext/webc/D/_.js'")

    // Auto-scan using sibling ../webc repo without pulling
    const first = await add([], { cwd: site, pull: false })
    expect(first.action).toBe('present')
    expect(first.created.sort()).toEqual(['A', 'B', 'C', 'D'])
    expect(readlinkSync(join(site, 'ext/webc/A'))).toBe('../../../webc/ui/A')
    expect(existsSync(join(site, 'ext/webc/Unused'))).toBe(false)

    // Idempotent second run
    expect((await add([], { cwd: site, from })).created).toEqual([])
    expect(
      addCheck(site, 'ext/webc', from).every(([, state]) => state === ST_OK)
    ).toBe(true)

    // Explicit add of Unused, then prune removes Unused while keeping A/B/C/D
    expect((await add(['Unused'], { cwd: site, from })).created).toEqual([
      'Unused'
    ])
    expect(addPrune(site, 'ext/webc', from)).toEqual(['Unused'])
    expect(existsSync(join(site, 'ext/webc/Unused'))).toBe(false)
    expect(existsSync(join(site, 'ext/webc/C'))).toBe(true)

    // Broken link detection and private clash refusal
    symlinkSync('../nowhere', join(site, 'ext/webc/Z'))
    expect(addCheck(site, 'ext/webc', from).find(([n]) => n === 'Z')[1]).toBe(
      ST_BROKEN
    )
    mkdirSync(join(site, 'ext/webc/Conflict'))
    file(join(from, 'Conflict/_.js'), '')
    await expect(add(['Conflict'], { cwd: site, from })).rejects.toThrow()
    expect(lstatSync(join(site, 'ext/webc/A')).isSymbolicLink()).toBe(true)
  })

  test('supports custom site_dir when scanning active built-in view deps', async () => {
    using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-add-sitedir-'))
    const cwd = tmp.path,
      from = join(cwd, 'webc/ui'),
      proj = join(cwd, 'proj')
    for (const comp of [
      'Md',
      'Toc',
      'Timeline',
      'Scroll',
      'TagFilter',
      'Http404',
      'dom'
    ])
      file(join(from, comp, '_.js'), '')
    file(
      join(proj, 'docs/site.nt'),
      'not_found: false\nnav:\n  blog:\n    view: blog\n'
    )
    file(
      join(proj, 'docs/entry/app.js'),
      "import viewLoad from '../.gen/viewLoad.js'\nconsole.log(viewLoad)\n"
    )

    const added = await add([], { cwd: proj, from, site_dir: 'docs' })
    expect(added.created).toContain('Timeline')
    expect(added.created).toContain('Scroll')
    expect(added.created).toContain('TagFilter')
    expect(added.created).not.toContain('Http404')
    expect(addPrune(proj, 'ext/webc', from, 'docs')).toEqual([])
  })

  test('handles self repo, failed pull, non-git sibling, real dir conflicts, absolute links, and broken JS', async () => {
    using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-add-edge-'))
    const root = realpathSync(tmp.path),
      webc = join(root, 'webc'),
      site = join(root, 'app')
    mkdirSync(site, { recursive: true })
    mkdirSync(join(webc, 'ui/A'), { recursive: true })
    file(join(webc, 'ui/A/_.js'), '')

    // Non-git sibling with ui/ is reused as 'present'; without ui/ fails cleanly.
    expect(
      (await repoEnsure({ cwd: site, spawnFn: () => ({ success: true }) }))
        .action
    ).toBe('present')
    const empty_sibling = join(root, 'other/webc'),
      other_site = join(root, 'other/site')
    mkdirSync(empty_sibling, { recursive: true })
    mkdirSync(other_site, { recursive: true })
    await expect(
      repoEnsure({ cwd: other_site, spawnFn: () => ({ success: true }) })
    ).rejects.toThrow()

    // Self repo returns action 'self' and does not create ext/webc inside webc.
    const self_res = await add(['A'], { cwd: webc, pull: false })
    expect(self_res.action).toBe('self')
    expect(existsSync(join(webc, 'ext/webc'))).toBe(false)

    // Using a local checkout offline requires an explicit --no-pull.
    mkdirSync(join(webc, '.git'), { recursive: true })
    await expect(
      repoEnsure({
        cwd: site,
        spawnFn: (cmd) =>
          cmd.includes('status')
            ? { success: true, stdout: Buffer.from('') }
            : { success: false }
      })
    ).rejects.toThrow()

    // Invalid component name is rejected.
    await expect(add(['../pkg'], { cwd: site, pull: false })).rejects.toThrow()
    try {
      await add(['../pkg'], { cwd: site, pull: false })
    } catch (err) {
      expect(err[0]).toBe(ERR_COMP_NOT_FOUND)
    }

    // Real directory conflicts and absolute symlinks are detected by addCheck.
    mkdirSync(join(site, 'ext/webc/RealComp'), { recursive: true })
    symlinkSync(join(webc, 'ui/A'), join(site, 'ext/webc/AbsLink'))
    const rows = Object.fromEntries(addCheck(site, 'ext/webc'))
    expect(rows.RealComp).toBe(ST_REAL)
    expect(rows.AbsLink).toBe(ST_WRONG)
    // checkCmd with empty from_ui uses ../webc/ui and flags the bad links.
    expect(await checkCmd(site)).toBe(ERR_CLI)

    // Missing sibling ui dir throws ERR_CLI tuple rather than raw ENOENT.
    mkdirSync(join(other_site, 'ext/webc/Dangling'), { recursive: true })
    expect(() => addCheck(other_site, 'ext/webc')).toThrow()
    try {
      addCheck(other_site, 'ext/webc')
    } catch (err) {
      expect(err[0]).toBe(ERR_CLI)
    }

    // Broken JS syntax aborts scan instead of pruning all symlinks.
    const proj = join(root, 'syntax-proj')
    mkdirSync(join(proj, 'ext/webc'), { recursive: true })
    symlinkSync('../../../webc/ui/A', join(proj, 'ext/webc/A'), 'dir')
    file(join(proj, 'site/entry/app.js'), 'import { from')
    expect(() => addPrune(proj, 'ext/webc')).toThrow()
    expect(existsSync(join(proj, 'ext/webc/A'))).toBe(true)

    // Binary assets are skipped cleanly during scan.
    file(join(proj, 'site/entry/app.js'), "import '../../ext/webc/A/_.js'\n")
    file(
      join(proj, 'site/entry/logo.png'),
      Buffer.from([0x89, 0x50, 0x4e, 0x47])
    )
    expect(addPrune(proj, 'ext/webc')).toEqual([])
  })

  test('skillLink clones sibling skill repo, pulls updates, falls back gracefully, and preserves local files', async () => {
    using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-skill-'))
    const root = realpathSync(tmp.path),
      skill_repo = join(root, 'skill'),
      site = join(root, 'my-site'),
      calls = []
    file(join(site, 'i18n.nt'), 'from: zh\n')
    file(join(site, 'skill/site.local.md'), '# local\n')

    // 1. Missing sibling ../skill -> shallow clone via HTTPS and link *.md
    const first = await skillLink(site, {
      spawnFn: (cmd) => {
        calls.push(cmd)
        if (cmd[1] === 'clone') {
          mkdirSync(join(skill_repo, '.git'), { recursive: true })
          file(join(skill_repo, 'zh/js.md'), '# js\n')
          file(join(skill_repo, 'zh/webc.md'), '# webc\n')
          file(join(skill_repo, 'zh/ignore.txt'), 'skip')
        }
        return { success: true }
      }
    })
    expect(first).toBe(2)
    expect(calls[0]).toEqual([
      'git',
      'clone',
      '--depth',
      '1',
      DEFAULT_SKILL_REPO,
      skill_repo
    ])
    expect(readlinkSync(join(site, 'skill/js.md'))).toBe('../../skill/zh/js.md')
    expect(existsSync(join(site, 'skill/ignore.txt'))).toBe(false)
    expect(lstatSync(join(site, 'skill/site.local.md')).isSymbolicLink()).toBe(
      false
    )

    // 2. Existing clean ../skill -> pull --ff-only and link newly added files
    calls.length = 0
    const second = await skillLink(site, {
      spawnFn: (cmd) => {
        calls.push(cmd)
        if (cmd.includes('pull')) file(join(skill_repo, 'zh/ls.md'), '# ls\n')
        return { success: true, stdout: '' }
      }
    })
    expect(second).toBe(1)
    expect(calls).toEqual([
      ['git', '-C', skill_repo, 'status', '--porcelain'],
      ['git', '-C', skill_repo, 'pull', '--ff-only']
    ])
    expect(readlinkSync(join(site, 'skill/ls.md'))).toBe('../../skill/zh/ls.md')

    // 3. Offline clone failure returns 0 without throwing
    const offline_site = join(root, 'offline/my-site')
    mkdirSync(offline_site, { recursive: true })
    expect(
      await skillLink(offline_site, { spawnFn: () => ({ success: false }) })
    ).toBe(0)

    // 4. Offline pull failure with local ../skill still links existing docs
    const site2 = join(root, 'site2')
    file(join(site2, 'i18n.nt'), 'from: fr\n')
    expect(
      await skillLink(site2, {
        spawnFn: (cmd) =>
          cmd.includes('status')
            ? { success: true, stdout: '' }
            : { success: false }
      })
    ).toBe(3)
    expect(skillLangDir(skill_repo, 'fr')).toBe(join(skill_repo, 'zh'))
    expect(readlinkSync(join(site2, 'skill/js.md'))).toBe(
      '../../skill/zh/js.md'
    )

    // 5. Fallback order prefers en over zh when requested lang is missing
    file(join(skill_repo, 'en/js.md'), '# en js\n')
    expect(skillLangDir(skill_repo, 'fr')).toBe(join(skill_repo, 'en'))

    // 6. Existing valid directory symlink is left untouched
    const self_site = join(root, 'self-site')
    mkdirSync(self_site, { recursive: true })
    symlinkSync('../skill/zh', join(self_site, 'skill'), 'dir')
    calls.length = 0
    expect(
      await skillLink(self_site, {
        spawnFn: (cmd) => {
          calls.push(cmd)
          return { success: true }
        }
      })
    ).toBe(0)
    expect(calls).toEqual([])
  })

  test('hookInstall concurrently syncs sibling webc and skill repos and links both', async () => {
    using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-hook-'))
    const root = realpathSync(tmp.path),
      webc_dir = join(root, 'webc'),
      skill_dir = join(root, 'skill'),
      site = join(root, 'my-site'),
      calls = []
    file(join(site, 'i18n.nt'), 'from: zh\n')
    file(
      join(site, 'site/site.nt'),
      'url: https://example.com\nname: Demo\nfrom: zh\nnot_found: false\nnav:\n  index:\n    src: doc/{lang}/index.md\n    view: home\n'
    )
    file(join(site, 'site/entry/app.js'), "import '../../ext/webc/Btn/_.js'\n")

    const code = await hookInstall(site, {
      spawnFn: async (cmd) => {
        calls.push(cmd)
        if (cmd[1] === 'clone' && cmd[4] === DEFAULT_WEBC_REPO) {
          mkdirSync(join(webc_dir, '.git'), { recursive: true })
          file(join(webc_dir, 'ui/Btn/_.js'), '')
        }
        if (cmd[1] === 'clone' && cmd[4] === DEFAULT_SKILL_REPO) {
          mkdirSync(join(skill_dir, '.git'), { recursive: true })
          file(join(skill_dir, 'zh/js.md'), '# js\n')
        }
        return { success: true, stdout: '' }
      }
    })
    expect(code).toBe(0)
    expect(
      calls
        .filter((c) => c[1] === 'clone')
        .map((c) => c[4])
        .sort()
    ).toEqual([DEFAULT_SKILL_REPO, DEFAULT_WEBC_REPO].sort())
    expect(readlinkSync(join(site, 'ext/webc/Btn'))).toBe(
      '../../../webc/ui/Btn'
    )
    expect(readlinkSync(join(site, 'skill/js.md'))).toBe('../../skill/zh/js.md')
  })
})

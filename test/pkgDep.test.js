import { describe, expect, test } from 'bun:test'
import {
  existsSync,
  mkdirSync,
  mkdtempDisposableSync,
  readFileSync
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import write from '@3-/write'
import { importScan } from '../pkg/compile/src/deps.js'
import addCmd from '../pkg/cli/src/cmd/add.js'
import dlCmd from '../pkg/cli/src/cmd/dl.js'
import pubCmd from '../pkg/cli/src/cmd/pub.js'
import {
  DEP_ADDED,
  DEP_PKG_PATH,
  DEP_UPGRADED,
  isScopedExt,
  pkgDepSync,
  pkgVerResolve,
  semverCmp,
  semverParse,
  verIsOlder
} from '../pkg/cli/src/lib/pkgDep.js'
import { pkgRead, pkgWrite } from './helper/file.js'

describe('pkgDep utilities and external dependency sync', () => {
  test('semverParse, semverCmp, and verIsOlder handle ranges, prereleases, and protocols', () => {
    expect(isScopedExt('@i18n.site/icode/encode.js')).toBe(true)
    expect(isScopedExt('@webc.site/compile')).toBe(false)
    expect(isScopedExt('lodash/debounce')).toBe(false)

    expect(semverParse('^0.1.3')).toEqual([0, 1, 3, []])
    expect(semverParse('~1.2')).toEqual([1, 2, 0, []])
    expect(semverParse('1.2.x')).toEqual([1, 2, 0, []])
    expect(semverParse('>=1.0.0 <2.0.0')).toEqual([1, 0, 0, []])
    expect(semverParse('^1.0.0 || ^2.0.0')).toEqual([1, 0, 0, []])
    expect(semverParse('<2.0.0')).toBeNull()
    expect(semverParse('1.0.0-alpha..1')).toBeNull()
    expect(semverParse('>=2.0.0-alpha.2+build.9')).toEqual([
      2,
      0,
      0,
      ['alpha', '2']
    ])
    expect(semverParse('workspace:*')).toBeNull()
    expect(semverParse('file:../foo')).toBeNull()
    expect(semverParse('latest')).toBeNull()

    expect(semverCmp('^0.1.2', '^0.1.3')).toBe(-1)
    expect(semverCmp('^0.2.0', '^0.1.3')).toBe(1)
    expect(semverCmp('1.0.0', '1.0.0')).toBe(0)
    expect(semverCmp('1.0.0-alpha.1', '1.0.0')).toBe(-1)
    expect(semverCmp('1.0.0-alpha.2', '1.0.0-alpha.10')).toBe(-1)
    expect(semverCmp('workspace:*', '^0.1.3')).toBeNull()

    expect(verIsOlder('^0.1.2', '^0.1.3')).toBe(true)
    expect(verIsOlder('>=1.0.0 <2.0.0', '^1.5.0')).toBe(true)
    expect(verIsOlder('^1.0.0 || ^2.0.0', '^2.0.0')).toBe(true)
    expect(verIsOlder('^1.5.0', '<2.0.0')).toBe(false)
    expect(verIsOlder('^0.1.3', '^0.1.3')).toBe(false)
    expect(verIsOlder('^0.2.0', '^0.1.3')).toBe(false)
    expect(verIsOlder('workspace:*', '^0.1.3')).toBe(false)

    const scan = importScan(
      "export { u32 } from '@i18n.site/icode/encode.js'\nexport * from '../Btn/_.js'\n",
      'ui/X/_.js'
    )
    expect(scan.pkg_li).toEqual(['@i18n.site/icode'])
    expect(scan.rel_li).toEqual(['../Btn/_.js'])
  })

  test('pkgDepSync adds missing deps, upgrades older ones, keeps newer and workspace specs', async () => {
    using dir_tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-pkgdep-'))
    const tmp = dir_tmp.path,
      no_pkg_dir = join(tmp, 'empty')
    mkdirSync(join(no_pkg_dir, 'src/ui'), { recursive: true })
    const none_res = await pkgDepSync(
      join(no_pkg_dir, 'src/ui'),
      no_pkg_dir,
      new Map([['@i18n.site/icode', '^0.1.3']])
    )
    expect(none_res).toEqual(['', [], []])
    expect(existsSync(join(no_pkg_dir, 'package.json'))).toBe(false)

    const app_dir = join(tmp, 'app')
    write(
      join(app_dir, 'package.json'),
      JSON.stringify(
        {
          name: 'demo-app',
          dependencies: {
            '@acme/old': '^0.1.0',
            '@acme/new': '^2.0.0',
            '@acme/ws': 'workspace:*'
          },
          devDependencies: {
            '@acme/dev-old': '~1.0.0'
          }
        },
        null,
        2
      ) + '\n'
    )

    const need_map = new Map([
        ['@i18n.site/icode', '^0.1.3'],
        ['@acme/old', '^0.1.5'],
        ['@acme/new', '^1.0.0'],
        ['@acme/ws', '^1.0.0'],
        ['@acme/dev-old', '^1.2.0']
      ]),
      res = await pkgDepSync(join(app_dir, 'src/ui'), app_dir, need_map),
      updated = await pkgRead(app_dir)

    expect(res[DEP_PKG_PATH]).toBe(join(app_dir, 'package.json'))
    expect(res[DEP_ADDED]).toEqual([['@i18n.site/icode', '^0.1.3']])
    expect(res[DEP_UPGRADED]).toEqual([
      ['@acme/dev-old', '~1.0.0', '^1.2.0'],
      ['@acme/old', '^0.1.0', '^0.1.5']
    ])
    expect(updated.dependencies).toEqual({
      '@acme/new': '^2.0.0',
      '@acme/old': '^0.1.5',
      '@acme/ws': 'workspace:*',
      '@i18n.site/icode': '^0.1.3'
    })
    expect(updated.devDependencies).toEqual({
      '@acme/dev-old': '^1.2.0'
    })
  })

  test('dl -> pub -> add externalizes @scope imports and syncs consumer package.json', async () => {
    using dir_tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-ext-dep-'))
    const tmp = dir_tmp.path,
      lib_dir = join(tmp, 'lib')
    write(
      join(lib_dir, 'package.json'),
      JSON.stringify(
        {
          name: '@demo/ui',
          version: '0.1.0',
          dependencies: {
            '@i18n.site/icode': '^0.1.3'
          }
        },
        null,
        2
      ) + '\n'
    )
    write(
      join(lib_dir, 'ui/RpcCap/_.js'),
      "import { u32 } from '@i18n.site/icode/encode.js'\nexport default () => u32\n"
    )

    expect(await pkgVerResolve(lib_dir, '@i18n.site/icode')).toBe('^0.1.3')

    const dl_res = await dlCmd({
        cwd: lib_dir,
        ui_dir: 'ui',
        out: 'dist/dl'
      }),
      dl_js = readFileSync(join(dl_res.out_dir, 'RpcCap/_.js'), 'utf8')

    expect(dl_js).toContain('@i18n.site/icode/encode.js')
    expect(dl_res.manifest.comp.RpcCap.pkg).toEqual(['@i18n.site/icode'])
    expect(dl_res.manifest.pkg).toEqual({ '@i18n.site/icode': '^0.1.3' })

    const pub_res = await pubCmd({
        cwd: lib_dir,
        dl_dir: 'dist/dl',
        out: 'dist/pub',
        name: '@demo/ui',
        version: '0.1.0'
      }),
      pub_pkg = await pkgRead(pub_res.out_dir),
      pub_js = readFileSync(join(pub_res.out_dir, 'RpcCap.js'), 'utf8')

    expect(pub_pkg.dependencies).toEqual({ '@i18n.site/icode': '^0.1.3' })
    expect(pub_js).toContain('@i18n.site/icode/encode.js')

    const consumerAdd = async (
        name,
        dependencies,
        cwd = join(tmp, name),
        out = 'src/ui'
      ) => {
        const dir = join(tmp, name)
        pkgWrite(dir, name, dependencies)
        const res = await addCmd({
          comp_li: ['RpcCap'],
          cwd,
          from: dl_res.out_dir,
          out
        })
        return [res, (await pkgRead(dir)).dependencies]
      },
      [added, empty_dep] = await consumerAdd('consumer-empty', {}),
      [upgraded, old_dep] = await consumerAdd('consumer-old', {
        '@i18n.site/icode': '^0.1.2'
      }),
      [kept, new_dep] = await consumerAdd('consumer-new', {
        '@i18n.site/icode': '^0.2.0'
      })
    expect(added.pkg_added).toEqual([['@i18n.site/icode', '^0.1.3']])
    expect(empty_dep).toEqual({ '@i18n.site/icode': '^0.1.3' })
    expect(upgraded.pkg_upgraded).toEqual([
      ['@i18n.site/icode', '^0.1.2', '^0.1.3']
    ])
    expect(old_dep['@i18n.site/icode']).toBe('^0.1.3')
    expect(kept.pkg_added).toEqual([])
    expect(kept.pkg_upgraded).toEqual([])
    expect(new_dep['@i18n.site/icode']).toBe('^0.2.0')

    // The destination project's package.json must be updated, even outside cwd.
    const other_cwd = join(tmp, 'some-cwd')
    mkdirSync(other_cwd, { recursive: true })
    const [outside, outside_dep] = await consumerAdd(
      'outside-app',
      {},
      other_cwd,
      '../outside-app/src/ui'
    )
    expect(outside.pkg_path).toBe(join(tmp, 'outside-app/package.json'))
    expect(outside_dep).toEqual({ '@i18n.site/icode': '^0.1.3' })
  })
})

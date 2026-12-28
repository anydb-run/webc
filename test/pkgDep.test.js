import { describe, expect, test } from 'bun:test'
import { mkdirSync, mkdtempDisposableSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import write from '@3-/write'
import { importScan } from '../pkg/compile/src/dep_li.js'
import dlCmd from '../pkg/cli/src/cmd/dl.js'
import pubCmd from '../pkg/cli/src/cmd/pub.js'
import { isScopedExt, pkgVerResolve } from '../pkg/cli/src/lib/pkgDep.js'
import { pkgRead, pkgWrite } from './helper/file.js'

describe('pkgDep utilities for dl/pub externalized @scope deps', () => {
  test('isScopedExt identifies external @scope imports outside @webc.site/*', () => {
    expect(isScopedExt('@example/format/encode.js')).toBe(true)
    expect(isScopedExt('@webc.site/compile')).toBe(false)
    expect(isScopedExt('lodash/debounce')).toBe(false)

    const scan = importScan(
      "export { u32 } from '@example/format/encode.js'\nexport * from '../Btn/_.js'\n",
      'ui/X/_.js'
    )
    expect(scan.pkg_li).toEqual(['@example/format'])
    expect(scan.rel_li).toEqual(['../Btn/_.js'])
  })

  test('pkgVerResolve prefers declared ancestor versions over installed copies', async () => {
    using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-deps-'))
    const root = tmp.path,
      app = join(root, 'app'),
      child = join(app, 'a/b/c/d'),
      name = '@example/lib'
    mkdirSync(join(app, '.git'), { recursive: true })
    pkgWrite(root, 'parent', { [name]: '^1.0.0' })
    write(
      join(child, 'node_modules', name, 'package.json'),
      '{"version":"1.2.3"}'
    )
    expect(await pkgVerResolve(child, name)).toBe('^1.0.0')
    pkgWrite(app, 'child', { [name]: '^2.0.0' })
    expect(await pkgVerResolve(child, name)).toBe('^2.0.0')
  })

  test('dl -> pub externalizes @scope imports into manifest and package.json', async () => {
    using dir_tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-ext-dep-'))
    const tmp = dir_tmp.path,
      lib_dir = join(tmp, 'lib')
    pkgWrite(lib_dir, '@demo/ui', { '@example/format': '^0.1.3' })
    write(
      join(lib_dir, 'ui/FormatDemo/_.js'),
      "import { u32 } from '@example/format/encode.js'\nexport default () => u32\n"
    )
    const dl_res = await dlCmd({
      cwd: lib_dir,
      ui_dir: 'ui',
      out: 'dist/dl'
    })
    expect(dl_res.manifest.comp.FormatDemo.pkg).toEqual(['@example/format'])
    expect(dl_res.manifest.pkg).toEqual({ '@example/format': '^0.1.3' })

    const pub_res = await pubCmd({
        cwd: lib_dir,
        dl_dir: 'dist/dl',
        out: 'dist/pub',
        name: '@demo/ui',
        version: '0.1.0'
      }),
      pub_pkg = await pkgRead(pub_res.out_dir)
    expect(pub_pkg.dependencies).toEqual({ '@example/format': '^0.1.3' })
  })
})

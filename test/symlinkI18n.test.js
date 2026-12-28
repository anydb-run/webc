import { describe, expect, test } from 'bun:test'
import {
  mkdirSync,
  mkdtempDisposableSync,
  realpathSync,
  symlinkSync,
  writeFileSync
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join, relative } from 'node:path'
import { MODE_DEV, MODE_PROD } from '../pkg/compile/src/const.js'
import { compileNt } from '../pkg/compile/src/nt.js'
import {
  compDirFind,
  extMapBuild,
  ntDirCollect
} from '../pkg/compile/src/intl/scan.js'
import { i18nFile } from '../pkg/compile/src/intl/transform.js'

const file = (path, text) => {
  mkdirSync(join(path, '..'), { recursive: true })
  writeFileSync(path, text)
}

describe('symlinked ext components i18n', () => {
  test('collects logical keys and transforms $i18n in dev and prod modes', async () => {
    using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-symlink-i18n-'))
    const base = realpathSync(tmp.path),
      ext_src = join(base, 'webc/ui/Widget'),
      app_root = join(base, 'app'),
      link_path = join(app_root, 'ext/webc/Widget')

    file(join(ext_src, 'i18n/zh/_.nt'), 'hello: 你好\n')
    file(join(ext_src, 'i18n/en/_.nt'), 'hello: Hello\n')
    const widget_js = join(ext_src, '_.js')
    file(
      widget_js,
      "import { $i18n } from '../$i18n/_.js'\nexport default () => $i18n((hello) => hello)\n"
    )
    mkdirSync(join(app_root, 'ext/webc'), { recursive: true })
    symlinkSync(relative(join(app_root, 'ext/webc'), ext_src), link_path)

    const collected = ntDirCollect(['ext/webc'], app_root, false)
    expect(collected.map(([key]) => key)).toEqual(['ext/webc/Widget'])

    const ext_map = extMapBuild(app_root)
    expect(compDirFind(widget_js, app_root, 'zh', ext_map)).toBe(link_path)

    const pack = await compileNt(['ext/webc'], {
      cwd: app_root,
      from_lang: 'zh'
    })
    expect(pack.manifest['ext/webc/Widget']).toBeTruthy()

    const code =
        "import { $i18n } from '../$i18n/_.js'\nexport default () => $i18n((hello) => hello)\n",
      dev_res = await i18nFile(code, widget_js, app_root, 'zh', {
        mode: MODE_DEV,
        manifest: pack.manifest,
        ext_map
      }),
      prod_res = await i18nFile(code, widget_js, app_root, 'zh', {
        mode: MODE_PROD,
        manifest: pack.manifest,
        ext_map
      })
    expect(dev_res.code).toContain('ext/webc/Widget')
    expect(prod_res.code).toContain('i18nReg')
  })
})

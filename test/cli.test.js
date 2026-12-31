import { describe, expect, spyOn, test } from 'bun:test'
import { mkdtempDisposableSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { specScan } from '../pkg/compile/src/source.js'
import devCmd from '../pkg/cli/src/cmd/dev.js'
import i18nCmd from '../pkg/cli/src/cmd/i18n.js'
import newCmd from '../pkg/cli/src/cmd/new.js'
import s3Upload from '../pkg/cli/src/s3.js'
import { ERR_CLI } from '../pkg/cli/src/const.js'
import { ERR_SITE_CONF } from '../pkg/site/src/const.js'
import { I18N_WATCH_PATH } from '../pkg/rsbuild/src/const.js'
import { siteFixture } from './helper/file.js'

describe('CLI i18n, dev server, and Rsbuild plugin', () => {
  test('dev reports the failing NT file, line and context without command help', () => {
    using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-dev-nt-'))
    const cwd = tmp.path,
      broken = '- README\n- start:\n  - init\n',
      run = (exit_code, ...args) => {
        const result = Bun.spawnSync(
          [
            process.execPath,
            join(import.meta.dirname, '../pkg/cli/src/_.js'),
            'dev',
            '--port',
            '0',
            ...args
          ],
          { cwd, timeout: 5000 }
        )
        expect(result.exitCode).toBe(exit_code)
        return result.stderr.toString()
      }
    write(
      join(cwd, 'site/site.nt'),
      [
        'name: Demo',
        'lang:',
        '  default: zh',
        'nav:',
        '  doc/{path}:',
        '    i18n: nav_doc',
        '    src: ../doc/{lang}/{path}.md',
        '    href: doc',
        ''
      ].join('\n')
    )
    write(join(cwd, 'doc/zh/README.md'), '# Demo\n')
    write(join(cwd, 'doc/index.nt'), broken)
    const message = run(ERR_CLI)
    expect(message).toContain('doc/index.nt:3: invalid indentation.')
    expect(message).toContain('- start:')
    expect(message).toContain('- init')
    expect(message).toContain('▲')
    expect(message).not.toContain('webc dev [comp]')
    expect(message).not.toContain('ntRead.js')
    write(join(cwd, 'custom.nt'), 'name: one\nname: two\n')
    expect(run(ERR_CLI, '--conf', 'custom.nt')).toContain(
      'custom.nt:2: duplicate key: name.'
    )
    write(join(cwd, 'custom.nt'), '- value\n')
    expect(run(ERR_SITE_CONF, '--conf', 'custom.nt')).toContain(
      'custom.nt: invalid root object'
    )
    expect(run(ERR_SITE_CONF, '--conf', 'missing.nt')).toContain(
      'missing.nt: missing site configuration'
    )
    expect(run(ERR_CLI, '--unknown')).toContain('webc dev [comp]')
  })

  test('i18n scans directory and outputs local hashed files + manifest', async () => {
    using dir_tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-i18n-cli-'))
    const tmp = dir_tmp.path,
      res = await i18nCmd({
        dir_li: ['ui/Copy'],
        cwd: process.cwd(),
        mode: 'prod',
        suffix: '.js',
        out: tmp
      }),
      { lang_map } = JSON.parse(await read(join(tmp, 'manifest.json')))
    const load = async (lang) =>
      (await import(join(tmp, lang_map[lang]))).default[
        res.manifest['ui/Copy'].id
      ]
    expect(await load('zh')).not.toEqual(await load('en'))
  })

  test('a camelCase scaffold loads alone and respects source language and output directory', async () => {
    using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-js-'))
    const dir = await newCmd('lineBreak', tmp.path, 'lib', 'ja')
    expect(dir).toBe(join(tmp.path, 'lib', 'lineBreak'))
    expect(readdirSync(dir, { recursive: true }).sort()).toEqual([
      '_.js',
      'i18n',
      'i18n/ja',
      'i18n/ja/README.md'
    ])
    expect(await read(join(dir, 'i18n/ja/README.md'))).toContain(
      'publish: false'
    )
    expect((await import(join(dir, '_.js'))).default(12)).toBe(12)
    await expect(newCmd('lineBreak', tmp.path, 'lib')).rejects.toHaveProperty(
      '0',
      ERR_CLI
    )
  })

  test('newCmd registers modules into site/compGroup.js and rejects unknown categories', async () => {
    using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-group-'))
    const group_file = join(tmp.path, 'site/compGroup.js')
    write(
      group_file,
      "// 'motionCurve'\nconst GROUP_LI = [\n  ['cat_ui', [/* reserved ] */]],\n  ['cat_3d', ['Stage3d',]],\n  ['cat_js', ['dom']]\n]\n"
    )
    await newCmd('motionCurve', tmp.path, 'ui', 'zh')
    await newCmd('Spinner', tmp.path)
    await newCmd('Spin3d', tmp.path, 'ui', 'zh', 'cat_3d')
    const adapter = await newCmd('Captcha.api', tmp.path)
    expect(specScan(join(adapter, 'demo/_.js'))[0]).toContain('../_.js')
    expect(await read(join(adapter, '_.styl'))).toStartWith('.Captcha-api\n')
    const updated = await read(group_file)
    expect(updated).toContain("'dom', 'motionCurve'")
    expect(updated).toContain("'Spinner'")
    expect(updated).toContain('/* reserved ] */')
    expect(updated).toContain("'Spin3d'")
    expect(await read(join(tmp.path, 'ui/Spin3d/i18n/zh/README.md'))).toContain(
      'publish: false'
    )
    await expect(
      newCmd('Bad3d', tmp.path, 'ui', 'zh', 'cat_missing')
    ).rejects.toHaveProperty('0', ERR_CLI)
  })

  const fixture = siteFixture()
  test('a generated component serves a standalone demo, dictionaries and live updates', async () => {
    const cwd = fixture()
    await newCmd('Alert', cwd)
    await expect(
      devCmd({ cwd, comp: 'Alert', conf: 'missing.nt', port: 0 })
    ).rejects.toHaveProperty('0', ERR_SITE_CONF)
    const { web, url } = await devCmd({ cwd, comp: 'Alert', port: 0 })
    try {
      const get = async (path) => {
        const res = await fetch(new URL(path, url))
        expect(res.status, path).toBe(200)
        return res
      }
      const html = await (await get('/')).text(),
        script_li = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)]
      expect(script_li.length).toBeGreaterThan(0)
      for (const [, path] of script_li)
        expect((await get(path)).headers.get('content-type')).toContain(
          'javascript'
        )
      for (const key of ['Alert', 'Alert/demo'])
        expect(
          (await get('/_i18n/ui/' + key + '/zh.js')).headers.get('content-type')
        ).toContain('javascript')
      const file = join(cwd, 'ui/Alert/i18n/zh/_.nt'),
        original = await read(file),
        log = spyOn(console, 'error').mockImplementation(() => {})
      try {
        write(file, 'title: one\ntitle: two\n')
        const invalid = await fetch(new URL('/_i18n/ui/Alert/zh.js', url))
        expect(invalid.status).toBe(500)
        expect(invalid.headers.get('cache-control')).toBe('no-store')
        expect(await invalid.text()).not.toContain(cwd)
        expect(
          log.mock.calls.some(([message]) =>
            String(message).includes('Alert/i18n/zh/_.nt:2:')
          )
        ).toBe(true)
      } finally {
        write(file, original)
        log.mockRestore()
      }
      await get('/_i18n/ui/Alert/zh.js')
      const events = await get(I18N_WATCH_PATH)
      await events.body.cancel()
      expect(events.headers.get('content-type')).toContain('text/event-stream')
    } finally {
      await web.server.close()
    }
  })
  test('s3Upload routes unsuffixed suffix to upload and dotted suffix to uploadExt', async () => {
    const call_li = [],
      mockUp = async (buf, ext) => {
        call_li.push(['up', buf.toString(), ext])
        return 'https://cdn.test/bare'
      },
      mockUpExt = async (buf, ext) => {
        call_li.push(['upExt', buf.toString(), ext])
        return 'https://cdn.test/hash.' + ext
      }

    expect(await s3Upload('["ok"]', 'js', '.js', mockUp, mockUpExt)).toBe(
      'https://cdn.test/hash.js'
    )
    expect(await s3Upload('["ok"]', 'json', '', mockUp, mockUpExt)).toBe(
      'https://cdn.test/bare'
    )
    expect(await s3Upload('["ok"]', 'json', '.mjs', mockUp, mockUpExt)).toBe(
      'https://cdn.test/hash.mjs'
    )
    expect(call_li).toEqual([
      ['upExt', '["ok"]', 'js'],
      ['up', '["ok"]', 'json'],
      ['upExt', '["ok"]', 'mjs']
    ])
  })
})

test('newCmd supports exported groups and diagnoses computed registries', async () => {
  using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-registry-'))
  const path = join(tmp.path, 'site/compGroup.js')
  write(path, "export const GROUP_LI = [['cat_ui', []]]")
  await newCmd('Chip', tmp.path)
  expect(await read(path)).toContain("['Chip']")
  write(path, '\nconst GROUP_LI = registry()')
  await expect(newCmd('Row', tmp.path)).rejects.toEqual([
    ERR_CLI,
    'site/compGroup.js:2 expected literal GROUP_LI categories and members'
  ])
})

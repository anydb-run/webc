import { describe, expect, test } from 'bun:test'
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
      "const GROUP_LI = [\n  ['cat_3d', ['Stage3d']],\n  ['cat_js', ['dom']]\n]\n"
    )
    await newCmd('motionCurve', tmp.path, 'ui', 'zh')
    await newCmd('Spin3d', tmp.path, 'ui', 'zh', 'cat_3d')
    const adapter = await newCmd('Captcha.api', tmp.path)
    expect(specScan(join(adapter, 'demo/_.js'))[0]).toContain('../_.js')
    expect(await read(join(adapter, '_.styl'))).toStartWith('.Captcha-api\n')
    const updated = await read(group_file)
    expect(updated).toContain("'motionCurve'")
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

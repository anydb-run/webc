import { describe, expect, test } from 'bun:test'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import write from '@3-/write'
import {
  ERR_KEY_MISSING,
  ERR_NT_MULTI,
  ERR_NT_NESTED,
  ERR_NT_VAR
} from '../pkg/compile/src/const.js'
import { importScan } from '../pkg/compile/src/deps.js'
import { compileNt } from '../pkg/compile/src/nt.js'
import { i18nTransform } from '../pkg/compile/src/transform.js'

describe('compileNt', () => {
  test('compiles dev and prod packs with configurable suffix and HTML-safe slots', async () => {
    const prod_js = await compileNt({
      dir_li: ['ui'],
      cwd: process.cwd(),
      from_lang: 'zh',
      target: 'web',
      mode: 'prod',
      suffix: '.js'
    })
    expect(prod_js.manifest['ui/Copy'].keys).toEqual({
      copy: 0,
      done: 1,
      copied_n: 2
    })
    expect(prod_js.manifest['ui/Box'].keys).toEqual({ close: 0 })
    expect(prod_js.manifest['ui/I18n'].keys).toEqual({ choose: 0, lang: 1 })
    expect(prod_js.asset_li.length).toBeGreaterThanOrEqual(2)
    expect(prod_js.asset_li.some((a) => a.lang === 'zh')).toBe(true)
    expect(prod_js.asset_li.some((a) => a.lang === 'en')).toBe(true)
    expect(prod_js.asset_li[0].filename.endsWith('.js')).toBe(true)
    // Pure $[raw] and static strings omit ESC_INLINE overhead
    expect(prod_js.asset_li[0].code.startsWith('export default [')).toBe(true)
    expect(prod_js.asset_li[0].code).not.toContain('const _E=')

    const prod_bare = await compileNt({
      dir_li: ['ui'],
      cwd: process.cwd(),
      from_lang: 'zh',
      target: 'lynx',
      mode: 'prod',
      suffix: ''
    })
    expect(prod_bare.asset_li[0].filename.includes('.')).toBe(false)
    const parsed_en = JSON.parse(
      prod_bare.asset_li.find((a) => a.lang === 'en').code
    )
    expect(parsed_en[prod_bare.manifest['ui/Copy'].id]).toEqual([
      'Copy',
      'Copy successful',
      ['Copied ', 0, ' times']
    ])

    const tmp = mkdtempSync(join(tmpdir(), 'webc-html-slot-'))
    try {
      write(
        join(tmp, 'Card/i18n/zh/_.nt'),
        'title: 你好 <b>${name}</b> · $[id]\n'
      )
      write(join(tmp, 'Card/i18n/en/_.nt'), 'title: #$[id] Hi <b>${name}</b>\n')
      const web_esc = await compileNt({
        dir_li: [tmp],
        cwd: tmp,
        from_lang: 'zh',
        target: 'web',
        mode: 'prod'
      })
      const en_code = web_esc.asset_li.find((a) => a.lang === 'en').code
      expect(en_code.startsWith('const _E=')).toBe(true)
      expect(en_code).toContain('export default [')
      expect(en_code).toContain('(name,id)=>"#"+id+" Hi <b>"+_e(name)+"</b>"')

      const lynx_esc = await compileNt({
        dir_li: [tmp],
        cwd: tmp,
        from_lang: 'zh',
        target: 'lynx',
        mode: 'prod'
      })
      expect(
        JSON.parse(lynx_esc.asset_li.find((a) => a.lang === 'en').code)[0][0]
      ).toEqual(['#', 1, ' Hi <b>', [0], '</b>'])
    } finally {
      rmSync(tmp, { recursive: true, force: true })
    }
  })

  test('rejects nested dicts, multiple .nt files, and malformed bfmt slots', async () => {
    const tmp = mkdtempSync(join(tmpdir(), 'webc-nt-'))
    try {
      write(join(tmp, 'Bad/i18n/zh/_.nt'), 'form:\n  submit: 提交\n')
      let err_nested = null
      try {
        await compileNt({ dir_li: [tmp], cwd: tmp })
      } catch (e) {
        err_nested = e
      }
      expect(err_nested?.[0]).toBe(ERR_NT_NESTED)

      write(join(tmp, 'Multi/i18n/zh/_.nt'), 'ok: 确定\n')
      write(join(tmp, 'Multi/i18n/zh/extra.nt'), 'no: 取消\n')
      let err_multi = null
      try {
        await compileNt({ dir_li: [join(tmp, 'Multi')], cwd: tmp })
      } catch (e) {
        err_multi = e
      }
      expect(err_multi?.[0]).toBe(ERR_NT_MULTI)

      write(join(tmp, 'BadSlot/i18n/zh/_.nt'), 'ok: hi $[unclosed\n')
      let err_slot = null
      try {
        await compileNt({ dir_li: [join(tmp, 'BadSlot')], cwd: tmp })
      } catch (e) {
        err_slot = e
      }
      expect(err_slot?.[0]).toBe(ERR_NT_VAR)
    } finally {
      rmSync(tmp, { recursive: true, force: true })
    }
  })
})

describe('i18nTransform & importScan', () => {
  test('rewrites $i18n with shadowed vars, shorthand props, and missing key check', () => {
    const src =
        "import { $i18n } from '@webc.site/i18n'\n" +
        'export default (dom) => {\n' +
        '  return $i18n((copy, done) => {\n' +
        '    const done_btn = { copy },\n' +
        '      shadow = (done) => done\n' +
        '    return [copy, done, done_btn, shadow(1)]\n' +
        '  })\n' +
        '}\n',
      out = i18nTransform(src, 'ui/Copy/_.js', 'ui/Copy', { copy: 0, done: 1 })

    expect(out.changed).toBe(true)
    expect(out.code).toContain('i18nDev')
    expect(out.code).toContain('copy: _l[0]')
    expect(out.code).toContain('return [_l[0], _l[1], done_btn, shadow(1)]')

    let err_missing = null
    try {
      i18nTransform(
        "import { $i18n } from '@webc.site/i18n'\n$i18n((nope) => nope)\n",
        'ui/Copy/_.js',
        'ui/Copy',
        { copy: 0 }
      )
    } catch (e) {
      err_missing = e
    }
    expect(err_missing?.[0]).toBe(ERR_KEY_MISSING)
  })

  test('separates relative imports and bare npm dependencies', () => {
    const src =
        "import './_.styl'\n" +
        "import Box from '../Box/_.js'\n" +
        "import { $add } from '@webc.site/web'\n" +
        "import sub from 'lodash/debounce'\n" +
        "import { readFile } from 'node:fs/promises'\n" +
        "const lazy = () => import('../Scroll/_.js')\n",
      res = importScan(src, 'ui/I18n/_.js')

    expect(res.rel_li).toEqual(['./_.styl', '../Box/_.js', '../Scroll/_.js'])
    expect(res.pkg_li).toEqual(['@webc.site/web', 'lodash'])
  })
})

import { describe, expect, test } from 'bun:test'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import write from '@3-/write'
import { tplAlign, tplJs, tplLynx, tplScan } from '../pkg/compile/src/bfmt.js'
import {
  ERR_KEY_MISSING,
  ERR_NT_MULTI,
  ERR_NT_NESTED
} from '../pkg/compile/src/const.js'
import { importScan } from '../pkg/compile/src/deps.js'
import { compileNt, compileNtJs } from '../pkg/compile/src/nt.js'
import { i18nTransform } from '../pkg/compile/src/transform.js'

describe('bfmt templates', () => {
  test('parses $[var], handles escaped \\$, and reorders target args', () => {
    const src = tplScan('你好 $[name]，你有 $[count] 条消息，价格 \\$[price]')
    expect(src.var_li).toEqual(['name', 'count'])
    expect(tplJs(src.seg_li, src.var_li)).toBe(
      '(_a0,_a1)=>"你好 "+_a0+"，你有 "+_a1+" 条消息，价格 $[price]"'
    )

    const en = tplAlign('$[count] items for $[name]', src.var_li)
    expect(en.unused_li).toEqual([])
    expect(tplJs(en.seg_li, src.var_li)).toBe(
      '(_a0,_a1)=>\'\'+_a1+" items for "+_a0'
    )
    expect(tplLynx(en.seg_li, src.var_li)).toEqual([1, ' items for ', 0])
  })
})

describe('compileNt', () => {
  test('compiles dev and prod packs with configurable suffix', async () => {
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
    expect(prod_js.asset_li.length).toBe(2)
    expect(prod_js.asset_li[0].filename.endsWith('.js')).toBe(true)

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
      'Copied',
      ['Copied ', 0, ' times']
    ])
  })

  test('rejects nested dicts and multiple .nt files in single-level mode', async () => {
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
    } finally {
      rmSync(tmp, { recursive: true, force: true })
    }
  })

  test('native Rust i18n_nt_napi matches pure-JS compileNtJs output on ui/ for web and lynx', async () => {
    const napi_entry = '/Users/z/i18n/i18n.site/i18n_nt_napi/index.js'
    if (!existsSync(napi_entry)) return

    const prev_env = process.env.WEBC_NT_NAPI
    process.env.WEBC_NT_NAPI = napi_entry
    try {
      for (const target of ['web', 'lynx']) {
        const opt = {
            dir_li: ['ui'],
            cwd: process.cwd(),
            from_lang: 'zh',
            target,
            mode: 'prod',
            suffix: '.js'
          },
          [native_res, js_res] = await Promise.all([
            compileNt(opt),
            compileNtJs(opt)
          ])

        expect(native_res.manifest).toEqual(js_res.manifest)
        expect(native_res.diag_li).toEqual(js_res.diag_li)
        expect(native_res.asset_li.map((a) => [a.lang, a.code])).toEqual(
          js_res.asset_li.map((a) => [a.lang, a.code])
        )
        for (const asset of native_res.asset_li) {
          expect(asset.filename).toMatch(/^[A-Za-z0-9_-]{12}\.js$/)
        }
      }
    } finally {
      if (prev_env === undefined) delete process.env.WEBC_NT_NAPI
      else process.env.WEBC_NT_NAPI = prev_env
    }
  })
})

describe('i18nTransform & importScan', () => {
  test('rewrites $i18n with shadowed vars, shorthand props, and missing key check', () => {
    const src =
        "import { $i18n } from '@webc.site/i18n'\n" +
        'export default (btn) => {\n' +
        '  const obj = { copy: 99 }\n' +
        '  return $i18n((copy, copied_n) => {\n' +
        '    const shadow = (copy) => copy\n' +
        '    btn.title = copy\n' +
        '    return { copy, val: obj.copy, msg: copied_n(3), fn: shadow }\n' +
        '  })\n' +
        '}\n',
      out = i18nTransform(
        src,
        'ui/Copy/_.js',
        'ui/Copy',
        { copy: 0, done: 1, copied_n: 2 },
        true,
        4
      )

    expect(out.changed).toBe(true)
    expect(out.code).toContain("import { i18nReg } from '@webc.site/i18n'")
    expect(out.code).toContain('i18nReg(4, (_l) =>')
    expect(out.code).toContain('btn.title = _l[0]')
    expect(out.code).toContain(
      '{ copy: _l[0], val: obj.copy, msg: _l[2](3), fn: shadow }'
    )
    expect(out.code).toContain('const shadow = (copy) => copy')

    let err_missing = null
    try {
      i18nTransform(
        "import { $i18n } from '@webc.site/i18n'\n$i18n((nope) => nope)",
        'x.js',
        'x',
        { copy: 0 },
        false,
        0
      )
    } catch (e) {
      err_missing = e
    }
    expect(err_missing?.[0]).toBe(ERR_KEY_MISSING)
  })

  test('separates relative imports and bare npm dependencies', () => {
    const res = importScan(
      "import './_.styl'\nimport Btn from '../Button/_.js'\nimport { $div } from '@webc.site/web'\nimport dayjs from 'dayjs/esm'\n"
    )
    expect(res.rel_li).toEqual(['./_.styl', '../Button/_.js'])
    expect(res.pkg_li).toEqual(['@webc.site/web', 'dayjs'])
  })
})

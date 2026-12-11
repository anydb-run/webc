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
import { bareImportFind, importScan } from '../pkg/compile/src/deps.js'
import { csvSplit, pkgVerRead, sha } from '../pkg/compile/src/fs.js'
import { compileNt } from '../pkg/compile/src/nt.js'
import { i18nTransform } from '../pkg/compile/src/transform.js'
import { compDirFind, devLangLoad } from '../pkg/rsbuild/src/plugin.js'

describe('compileNt', () => {
  test('compiles dev and prod packs with configurable suffix and HTML-safe slots', async () => {
    const prod_js = await compileNt({
      dir_li: ['ui'],
      cwd: process.cwd(),
      from_lang: 'zh',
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
      mode: 'prod',
      suffix: ''
    })
    expect(prod_bare.asset_li[0].filename.includes('.')).toBe(false)
    const en_mod = await import(
      'data:text/javascript;base64,' +
        Buffer.from(
          prod_bare.asset_li.find((a) => a.lang === 'en').code
        ).toString('base64')
    )
    const en_copy = en_mod.default[prod_bare.manifest['ui/Copy'].id]
    expect(en_copy[0]).toBe('Copy')
    expect(en_copy[1]).toBe('Copy successful')
    expect(en_copy[2](3)).toBe('Copied 3 times')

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
        mode: 'prod'
      })
      const en_code = web_esc.asset_li.find((a) => a.lang === 'en').code
      expect(en_code.startsWith('const _E=')).toBe(true)
      expect(en_code).toContain('export default [')
      expect(en_code).toContain('(name,id)=>"#"+id+" Hi <b>"+_e(name)+"</b>"')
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

      const empty_dir = join(tmp, 'EmptyDemo')
      write(join(empty_dir, 'Comp/i18n/zh/_.nt'), 'ok: 确定\n')
      const empty_demo = await compileNt({
        dir_li: [empty_dir],
        cwd: tmp,
        demo_only: true,
        allow_empty: true
      })
      expect(empty_demo.manifest).toEqual({})
      expect(empty_demo.asset_li).toEqual([])
    } finally {
      rmSync(tmp, { recursive: true, force: true })
    }
  })

  test('demo_only compileNt, compDirFind demo boundary, and devLangLoad comp_key isolation', async () => {
    const demo_res = await compileNt({
      dir_li: ['ui'],
      cwd: process.cwd(),
      from_lang: 'zh',
      mode: 'dev',
      demo_only: true
    })
    expect(demo_res.manifest['ui/Input/demo'].keys).toHaveProperty('email')
    expect(demo_res.manifest['ui/Toast/demo'].keys).toEqual({ info: 0, err: 1 })
    expect(demo_res.manifest['ui/Copy']).toBeUndefined()
    expect(demo_res.asset_li.every((a) => a.comp_key.endsWith('/demo'))).toBe(
      true
    )

    const tmp = mkdtempSync(join(tmpdir(), 'webc-boundary-'))
    try {
      write(join(tmp, 'ui/Comp/i18n/zh/_.nt'), 'ok: 确定\n')
      write(join(tmp, 'ui/Comp/demo/_.js'), 'export default () => {}\n')
      const comp_dir_toast_demo = compDirFind(
          join(process.cwd(), 'ui/Toast/demo/_.js'),
          process.cwd(),
          'zh'
        ),
        demo_missing = compDirFind(join(tmp, 'ui/Comp/demo/_.js'), tmp, 'zh'),
        toast_dev = await devLangLoad(
          join(process.cwd(), 'ui/Toast'),
          'ui/Toast',
          process.cwd(),
          'zh'
        )
      expect(comp_dir_toast_demo).toBe(join(process.cwd(), 'ui/Toast/demo'))
      expect(demo_missing).toBe('')
      expect(toast_dev.keys).toEqual({ close: 0 })
      expect(toast_dev.asset_li.every((a) => a.comp_key === 'ui/Toast')).toBe(
        true
      )
      expect(toast_dev.asset_li.find((a) => a.lang === 'zh').code).toContain(
        '关闭'
      )
      expect(
        toast_dev.asset_li.find((a) => a.lang === 'zh').code
      ).not.toContain('操作成功')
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
        "import { $add } from '../dom/_.js'\n" +
        "import sub from 'lodash/debounce'\n" +
        "import { readFile } from 'node:fs/promises'\n" +
        "const lazy = () => import('../Scroll/_.js')\n",
      res = importScan(src, 'ui/I18n/_.js')

    expect(res.rel_li).toEqual([
      './_.styl',
      '../Box/_.js',
      '../dom/_.js',
      '../Scroll/_.js'
    ])
    expect(res.pkg_li).toEqual(['lodash'])
  })

  test('sha, csvSplit, pkgVerRead, and bareImportFind behave deterministically', async () => {
    expect(sha('abc')).toHaveLength(12)
    expect(sha('abc', 12, 'hex')).toBe(
      'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'.slice(
        0,
        12
      )
    )
    expect(csvSplit(['zh, en', 'zh', ' ja , '])).toEqual(['zh', 'en', 'ja'])

    const tmp = mkdtempSync(join(tmpdir(), 'webc-deps-'))
    try {
      expect(await pkgVerRead(tmp)).toBe('0.1.0')
      write(join(tmp, 'package.json'), '{"version":"2.3.4"}\n')
      expect(await pkgVerRead(tmp)).toBe('2.3.4')
      write(
        join(tmp, 'ok.js'),
        "import x from './local.js'\nexport default x\n"
      )
      expect(await bareImportFind(tmp)).toBeNull()
      write(
        join(tmp, 'bad.js'),
        "import y from 'some-pkg/sub'\nexport default y\n"
      )
      expect(await bareImportFind(tmp)).toEqual(['bad.js', ['some-pkg']])
    } finally {
      rmSync(tmp, { recursive: true, force: true })
    }
  })
})

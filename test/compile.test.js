import { describe, expect, test } from 'bun:test'
import { mkdtempDisposableSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { extname, join } from 'node:path'
import write from '@3-/write'
import {
  ERR_KEY_MISSING,
  ERR_MACRO_ARG,
  ERR_NT_MULTI,
  ERR_NT_NESTED,
  ERR_NT_VAR
} from '../pkg/compile/src/const.js'
import { astVisit, jsParse } from '../pkg/compile/src/ast.js'
import { importScan } from '../pkg/compile/src/dep_li.js'
import { csvSplit, pkgVerRead, realDir, sha } from '../pkg/compile/src/fs.js'
import { sourceRead, devLangCode } from '../pkg/compile/src/intl/compile.js'
import { compileNt } from '../pkg/compile/src/nt.js'
import { i18nFile } from '../pkg/compile/src/intl/transform.js'
import { pubCompTransform } from '../pkg/compile/src/pub.js'
import { compDirFind } from '../pkg/compile/src/intl/scan.js'
import { moduleRead } from './helper/pack.js'

describe('compileNt', () => {
  test('dictionary syntax errors identify the offending translation', async () => {
    using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-dict-nt-'))
    write(join(tmp.path, 'Card/i18n/zh/_.nt'), 'title: 标题\n')
    write(join(tmp.path, 'Card/i18n/en/_.nt'), 'title: Title\ntitle: Card\n')
    await expect(compileNt(['Card'], { cwd: tmp.path })).rejects.toThrow(
      'Card/i18n/en/_.nt:2: duplicate key: title.'
    )
  })

  test('concurrent invocations have independent options', async () => {
    const result_li = await Promise.all(
      ['.mjs', '', undefined].map((suffix) =>
        compileNt(['ui/Copy'], { suffix })
      )
    )
    expect(
      result_li.map(({ asset_li }) => extname(asset_li[0].filename))
    ).toEqual(['.mjs', '', '.js'])
  })

  test('translated formatters preserve argument order and escape only HTML slots', async () => {
    using dir_tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-html-slot-'))
    const tmp = dir_tmp.path
    write(
      join(tmp, 'Card/i18n/zh/_.nt'),
      'title: 你好 <b>${name}</b> · $[id]\n'
    )
    write(join(tmp, 'Card/i18n/en/_.nt'), 'title: #$[id] Hi <b>${name}</b>\n')
    const web_esc = await compileNt([tmp], { cwd: tmp }),
      en_code = web_esc.asset_li.find((a) => a.lang === 'en').code,
      [[title]] = await moduleRead(en_code)
    expect(title('<A>', '<1>')).toBe('#<1> Hi <b>&lt;A&gt;</b>')
  })

  test('dev reads only the selected language and keeps untranslated source entries', async () => {
    using dir = mkdtempDisposableSync(join(tmpdir(), 'webc-nt-one-'))
    const root = dir.path
    write(join(root, 'i18n/zh/_.nt'), 'title: 名称\ncount: 共 $[n] 个\n')
    write(join(root, 'i18n/en/_.nt'), 'title: Name\n')
    write(join(root, 'i18n/fr/extra.nt'), 'bad: extra\n')
    expect(Object.keys(await sourceRead(root, 'zh'))).toEqual([
      'title',
      'count'
    ])
    const dict = await moduleRead(await devLangCode(root, 'zh', 'en'))
    expect(dict.title).toBe('Name')
    expect(dict.count(3)).toBe('共 3 个')
    expect((await moduleRead(await devLangCode(root, 'zh', 'ja'))).title).toBe(
      '名称'
    )
    await expect(devLangCode(root, 'zh', 'fr')).rejects.toHaveProperty(
      '0',
      ERR_NT_MULTI
    )
  })

  test('rejects nested dicts, multiple .nt files, and malformed bfmt slots', async () => {
    using dir_tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-nt-'))
    const tmp = dir_tmp.path
    write(join(tmp, 'Bad/i18n/zh/_.nt'), 'form:\n  submit: 提交\n')
    await expect(compileNt([tmp], { cwd: tmp })).rejects.toHaveProperty(
      '0',
      ERR_NT_NESTED
    )

    write(join(tmp, 'Multi/i18n/zh/_.nt'), 'ok: 确定\n')
    write(join(tmp, 'Multi/i18n/zh/extra.nt'), 'no: 取消\n')
    await expect(
      compileNt([join(tmp, 'Multi')], { cwd: tmp })
    ).rejects.toHaveProperty('0', ERR_NT_MULTI)

    write(join(tmp, 'BadSlot/i18n/zh/_.nt'), 'ok: hi $[unclosed\n')
    await expect(
      compileNt([join(tmp, 'BadSlot')], { cwd: tmp })
    ).rejects.toHaveProperty('0', ERR_NT_VAR)

    const empty_dir = join(tmp, 'EmptyDemo')
    write(join(empty_dir, 'Comp/i18n/zh/_.nt'), 'ok: 确定\n')
    const empty_demo = await compileNt([empty_dir], {
      cwd: tmp,
      demo_only: true
    })
    expect(empty_demo.manifest).toEqual({})
    expect(empty_demo.asset_li).toEqual([])
  })

  test('demo_only compileNt, compDirFind demo boundary, and dev dictionary isolation', async () => {
    using dir_tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-boundary-'))
    const tmp = realDir(dir_tmp.path)
    write(join(tmp, 'ui/Comp/i18n/zh/_.nt'), 'ok: 确定\n')
    write(join(tmp, 'ui/Comp/demo/_.js'), 'export default () => {}\n')
    const dir = join(tmp, 'ui/Comp'),
      demo = join(dir, 'demo')
    expect(compDirFind(join(demo, '_.js'), tmp, 'zh')).toBe('')
    write(join(demo, 'i18n/zh/_.nt'), 'example: sample')
    const pack = await compileNt(['ui'], {
      cwd: tmp,
      mode: 'dev',
      demo_only: true
    })
    expect(pack.asset_li.map(({ comp_key }) => comp_key)).toEqual([
      'ui/Comp/demo'
    ])
    expect(compDirFind(join(demo, '_.js'), tmp, 'zh')).toBe(demo)
    expect(
      await moduleRead(await devLangCode(dir, 'zh', 'zh'))
    ).not.toHaveProperty('example')
  })
})

describe('module parsing', () => {
  test('ranges slice the original source after multibyte characters', () => {
    const code =
        "const label = '中文🌏'; const load = () => import('./懒加载.js')",
      program = jsParse(code, 'demo.js', true),
      source_li = []
    astVisit(program, {
      ImportExpression: ({ source }) =>
        source_li.push(code.slice(...source.range))
    })
    expect(source_li).toEqual(["'./懒加载.js'"])
  })

  test('syntax errors carry the source path and diagnostic', async () => {
    await expect(
      Promise.try(jsParse, 'export const =', 'broken.js')
    ).rejects.toEqual([ERR_MACRO_ARG, 'broken.js', expect.stringMatching(/.+/)])
  })
})

describe('i18nFile & importScan', () => {
  const compileCopy = (code, keys, id = 0) =>
    i18nFile(code, 'ui/Copy/_.js', process.cwd(), 'zh', {
      mode: 'prod',
      manifest: { 'ui/Copy': { keys, id } }
    })

  test('only rewrites direct references to the imported binding', async () => {
    const header = "import { $i18n as t } from '../$i18n/_.js'\n",
      src =
        header +
        "const run = t => t('ok')\n" +
        'export default [run(x => x), t(title => title), (() => { const t = x => x; return t(2) })()]',
      compile = (code) => compileCopy(code, { title: 0 }, 1),
      { code } = await compile(src)
    expect(
      await moduleRead(
        code.replace(
          '../$i18n/_.js',
          'data:text/javascript,export const i18nReg=(id,fn)=>fn([id])'
        )
      )
    ).toEqual(['ok', 1, 2])
    for (const usage of [
      'const other = t',
      'export { t }',
      't?.(title => title)',
      't(x => x, 1)',
      't.call(null, title => title)'
    ]) {
      await expect(compile(header + usage)).rejects.toHaveProperty(
        '0',
        ERR_MACRO_ARG
      )
    }
  })

  test('CDN publication rewrites imported bindings without changing local calls', async () => {
    using tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-cdn-'))
    const file = join(tmp.path, 'Card.js')
    write(
      join(tmp.path, '$i18n.js'),
      'export const i18nComp = (...args) => args[3]'
    )
    write(
      file,
      pubCompTransform(
        "import { i18nComp as t } from '../$i18n/_.js'\n" +
          "const i18nComp = (...args) => args[3], run = t => t(1,2,3,'./i18n/')\n" +
          "export default [t(import.meta.url,'zh',['zh'],'./i18n/',null),run(i18nComp),i18nComp(1,2,3,'./i18n/')]",
        'Card'
      )
    )
    expect((await import(file)).default).toEqual([
      './i18n/Card/',
      './i18n/',
      './i18n/'
    ])
  })

  test('dev bindings survive insertion of a formatter before an existing label', async () => {
    using dir_tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-dev-key-'))
    const tmp = dir_tmp.path,
      comp = 'ui/Account',
      dir = join(tmp, comp),
      file = join(dir, 'i18n/zh/_.nt'),
      source =
        "import { $i18n } from '../$i18n/_.js'\nexport default $i18n((status, exit) => [status, exit])"
    write(file, 'status: 当前账号\nexit: 退出\n')
    const out = await i18nFile(source, join(dir, '_.js'), tmp, 'zh', {
        mode: 'dev'
      }),
      render = await moduleRead(
        out.code.replace(/^import .*\n/, 'const $i18n = (_, fn) => fn\n')
      ),
      labels = ['当前账号', '退出']
    const load = async () => moduleRead(await devLangCode(dir, 'zh', 'zh'))
    expect(render(await load())).toEqual(labels)
    write(file, 'via: 使用 $[name] 登录\nexit: 退出\nstatus: 当前账号\n')
    const dict = await load()
    expect(dict.via('Kai')).toBe('使用 Kai 登录')
    expect(render(dict)).toEqual(labels)
    const pack = await compileNt([dir], { cwd: tmp, mode: 'comp' })
    expect((await moduleRead(pack.asset_li[0].code)).slice(1)).toEqual([
      '退出',
      '当前账号'
    ])
  })

  test('rewrites $i18n with shadowed vars, shorthand props, and missing key check', async () => {
    const src =
        "import { $i18n } from '../$i18n/_.js'\n" +
        'export default (dom) => {\n' +
        '  return $i18n((copy, done) => {\n' +
        '    const done_btn = { copy },\n' +
        '      shadow = (done) => done\n' +
        '    return [copy, done, done_btn, shadow(1)]\n' +
        '  })\n' +
        '}\n',
      out = await i18nFile(
        src,
        join(process.cwd(), 'ui/Copy/_.js'),
        process.cwd(),
        'zh',
        { mode: 'dev' }
      )

    expect(out.map).toBeTruthy()
    const prod = await compileCopy(src, { copy: 3, done: 0 }, 7),
      run = await moduleRead(
        prod.code.replace(
          /^import .*\n/,
          'const $i18n = (id, fn) => fn([id,1,2,3])\n'
        )
      )
    expect(run()).toEqual([3, 7, { copy: 3 }, 1])
    await expect(
      compileCopy(
        "import { $i18n } from '../$i18n/_.js'\n$i18n((nope) => nope)\n",
        { copy: 0 }
      )
    ).rejects.toHaveProperty('0', ERR_KEY_MISSING)
  })

  test('keeps parenthesized bodies, nested bindings, and runtime name collisions', async () => {
    const src =
        "import { $i18n as t } from '../../$i18n/_.js'\n" +
        'const i18nReg = 4\n' +
        'export default t(async (copy /* => */) => ({ copy, i18nReg, nested: t(done => done) }))',
      { code } = await compileCopy(src, { copy: 1, done: 0 }, 0),
      result = await moduleRead(
        code.replace(/^import .*\n/, 'const t = (_, fn) => fn([1,2])\n')
      )
    expect(result).toEqual({ copy: 2, i18nReg: 4, nested: 1 })
    const foreign = src.replace('../../$i18n/_.js', '../other/_.js')
    expect(await compileCopy(foreign, {})).toBeUndefined()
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

  test('sha, csvSplit and pkgVerRead behave deterministically', async () => {
    expect(sha('abc', 8, 'hex')).toBe(sha('abc', 16, 'hex').slice(0, 8))
    expect(csvSplit(['zh, en', 'zh', ' ja , '])).toEqual(['zh', 'en', 'ja'])

    using dir_tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-deps-'))
    const tmp = dir_tmp.path
    write(join(tmp, 'package.json'), '{"version":"2.3.4"}\n')
    expect(await pkgVerRead(tmp)).toBe('2.3.4')
  })
})

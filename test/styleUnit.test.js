import { describe, expect, test } from 'bun:test'
import { mkdtempDisposableSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { styleUnitScan } from '../pkg/cli/src/lib/styleUnit.js'

const ROOT = join(import.meta.dirname, '..'),
  SCRIPT = join(ROOT, 'pkg/cli/src/lib/styleUnit.js'),
  git = (arg_li, cwd) =>
    Bun.spawnSync(['git', ...arg_li], {
      cwd,
      stdout: 'pipe',
      stderr: 'pipe'
    }),
  runCheck = (cwd, arg_li = ['--staged']) =>
    Bun.spawnSync(['bun', SCRIPT, ...arg_li], {
      cwd,
      stdout: 'pipe',
      stderr: 'pipe'
    })

describe('style-unit-check', () => {
  test('styleUnitScan catches rem, em, and physical units with exact line and column', () => {
    const src = [
        '.Box',
        '  margin 1rem .5em',
        '  letter-spacing -0.01em',
        '  font-size 12pt',
        '  width 2ch',
        '  padding 1cm 10mm 1in 1lh'
      ].join('\n'),
      hit_li = styleUnitScan(src)

    expect(hit_li.map((h) => h.value)).toEqual([
      '1rem',
      '.5em',
      '-0.01em',
      '12pt',
      '2ch',
      '1cm',
      '10mm',
      '1in',
      '1lh'
    ])
    expect(hit_li[0]).toEqual({
      line: 2,
      col: 10,
      value: '1rem',
      text: 'margin 1rem .5em'
    })
    expect(hit_li[2]).toEqual({
      line: 3,
      col: 18,
      value: '-0.01em',
      text: 'letter-spacing -0.01em'
    })
  })

  test('styleUnitScan ignores px, viewport, percentage, hex, custom props, comments, urls, and strings', () => {
    const src = [
      '// ignore 1rem and 2em in comment',
      '/* block 12pt 3cm */',
      '.Card',
      '  --gap-2em 16px',
      '  width 100%',
      '  max-width calc(100vw - 32px)',
      '  max-height 68dvh',
      '  height 100dvh',
      '  border 1px solid #0000001e',
      '  color #86868b',
      '  transition opacity 0.2s ease',
      '  background url("./2em.svg") no-repeat',
      "  content '10cm'",
      '  grid-template-columns 1fr 1fr'
    ].join('\n')

    expect(styleUnitScan(src)).toEqual([])
  })

  test('staged mode checks only staged style changes and reports violations', () => {
    using dir_tmp = mkdtempDisposableSync(join(tmpdir(), 'webc-style-unit-'))
    const tmp = dir_tmp.path
    expect(runCheck(tmp).exitCode).not.toBe(0)
    expect(git(['init'], tmp).success).toBe(true)
    writeFileSync(join(tmp, 'app.js'), 'const x = "1rem"\n')
    expect(git(['add', 'app.js'], tmp).success).toBe(true)

    const js_only = runCheck(tmp)
    expect(js_only.exitCode).toBe(0)

    writeFileSync(join(tmp, ' 布局.styl'), '.Demo\n  margin 1rem\n')
    expect(git(['add', ' 布局.styl'], tmp).success).toBe(true)

    const bad_res = runCheck(tmp),
      stderr_txt = bad_res.stderr.toString()
    expect(bad_res.exitCode).toBe(1)
    expect(stderr_txt).toContain(' 布局.styl:2:10')
    expect(stderr_txt).toContain('1rem')
    expect(stderr_txt).toContain('px')

    writeFileSync(join(tmp, ' 布局.styl'), '.Demo\n  margin 16px\n')
    expect(git(['add', ' 布局.styl'], tmp).success).toBe(true)

    const fixed_res = runCheck(tmp)
    expect(fixed_res.exitCode).toBe(0)
  })
})

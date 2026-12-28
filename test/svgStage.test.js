import { expect, test } from 'bun:test'
import { execFileSync } from 'node:child_process'
import { chmodSync, mkdtempDisposableSync, symlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import svgStage from '../pkg/cli/src/lib/svgStage.js'

const SRC =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">\n  <!-- editor -->\n  <path id="foo" d="M0 0h10"/>\n  <path d="M3 2h7"/>\n</svg>\n',
  init = (cwd) => {
    const git = (...args) =>
      execFileSync('git', args, { cwd, encoding: 'utf8' })
    git('init', '-q')
    return git
  }

test('SVG hook updates staged blobs and preserves unstaged edits, IDs and sprite paths', async () => {
  using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-svg-'))
  const dir = temp.path,
    git = init(dir),
    path = '图 标/a.svg',
    file = join(dir, path),
    draft = SRC.replace('foo', 'bar')
  write(file, SRC)
  write(join(dir, 'b.SVG'), SRC)
  chmodSync(file, 0o755)
  symlinkSync('b.SVG', join(dir, 'link.svg'))
  git('add', '.')
  write(file, draft)
  await svgStage(dir)
  const optimized = git('show', ':' + path)
  expect(optimized).not.toContain('editor')
  expect(optimized).toContain('id="foo"')
  expect(optimized.match(/<path/g)).toHaveLength(2)
  expect(git('ls-files', '-s', path)).toStartWith('100755')
  expect(git('show', ':link.svg')).toBe('b.SVG')
  expect(await read(file)).toBe(draft)
  expect(await read(join(dir, 'b.SVG'))).toBe(optimized)
  expect(git('show', ':b.SVG')).toBe(optimized)
  await svgStage(dir)
  expect(git('show', ':' + path)).toBe(optimized)
})

test('invalid SVG leaves the other staged blobs unchanged', async () => {
  using temp = mkdtempDisposableSync(join(tmpdir(), 'webc-svg-'))
  const dir = temp.path,
    git = init(dir)
  write(join(dir, 'a.svg'), SRC)
  write(join(dir, 'b.svg'), '<svg><path></svg>')
  git('add', '.')
  await expect(svgStage(dir)).rejects.toThrow()
  expect(git('show', ':a.svg')).toBe(SRC)
  expect(await read(join(dir, 'a.svg'))).toBe(SRC)
})

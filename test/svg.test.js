import { expect, test } from 'bun:test'
import { join, resolve } from 'node:path'
import { cssSvgInline, cssUrlScan } from '../pkg/cli/src/lib/css.js'
const ROOT = resolve(import.meta.dirname, '..')

test('asset discovery and SVG inlining agree on queries, fragments and comments', async () => {
  const css = [
      '/* url(./unused.svg) */',
      'a{mask:URL("./svg/chevron.svg?v=2#arrow")}',
      'b{mask:url(./svg/chevron.svg#arrow)}',
      'c{mask:url(https://example.com/remote.svg)}'
    ].join(''),
    out = await cssSvgInline(css, join(ROOT, 'ui/Lg'))
  expect(cssUrlScan(css)).toEqual(['./svg/chevron.svg'])
  expect(out.match(/#arrow"\)/g)).toHaveLength(2)
  expect(out).not.toContain('?v=2')
  expect(out).toContain('/* url(./unused.svg) */')
  expect(out).toContain('url(https://example.com/remote.svg)')
})

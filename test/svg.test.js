import { expect, test } from 'bun:test'
import { cssSvgInline, cssUrlScan } from '../pkg/cli/src/lib/css.js'

test('asset discovery and SVG inlining agree on queries, fragments and comments', () => {
  const css = [
      '/* url(./unused.svg) */',
      'a{mask:URL("./svg/chevron.svg?v=2#arrow")}',
      'b{mask:url(./svg/chevron.svg#arrow)}',
      'c{mask:url(https://example.com/remote.svg)}'
    ].join(''),
    out = cssSvgInline(css, 'Lg', new Map([['Lg/svg/chevron.svg', '<svg/>']]))
  expect(cssUrlScan(css)).toEqual(['./svg/chevron.svg'])
  expect(out.match(/#arrow"\)/g)).toHaveLength(2)
  expect(out).not.toContain('?v=2')
  expect(out).toContain('/* url(./unused.svg) */')
  expect(out).toContain('url(https://example.com/remote.svg)')
})

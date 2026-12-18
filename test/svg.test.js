import { expect, test } from 'bun:test'
import { dirname, join, resolve } from 'node:path'
import { existsSync } from 'node:fs'
import read from '@1-/read'
import { cssSvgInline, cssUrlScan } from '../pkg/cli/src/lib/css.js'
import { confLoad } from '../pkg/site/src/conf.js'

const ROOT = resolve(import.meta.dirname, '..'),
  SVG_MARKUP =
    /<(?:svg|path|defs|circle|polygon|polyline|ellipse|rect|use)(?=[\s/>])[^>]*>|data:image\/svg\+xml(?:;base64)?(?:,|%2c)(?:%3c|[a-z0-9+/]{10})|['"\x60]m[-\d.][-\d.,\s]+[achlqstvz][-\d.,\s]/i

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

test('static artwork uses external SVG files with no missing or unused assets', async () => {
  const { favicon } = await confLoad({ cwd: ROOT }),
    issues = [],
    unused = new Set(
      new Bun.Glob('{ui,site}/**/*.svg').scanSync({ cwd: ROOT, absolute: true })
    ),
    files = [
      ...new Bun.Glob('{ui,site}/**/*.{js,styl,pug}').scanSync({ cwd: ROOT }),
      ...new Bun.Glob('pkg/*/src/**/*.js').scanSync({ cwd: ROOT })
    ]
  expect(unused).toContain(join(ROOT, 'ui/Lg/svg/chevron.svg'))
  expect(unused).toContain(favicon.src)
  unused.delete(favicon.src)
  expect(files).toContain('ui/Auth/_.styl')
  expect(files).toContain('site/pug/_.pug')
  expect(files).toContain('pkg/site/src/favicon.js')
  for (const file of files) {
    const src = await read(join(ROOT, file))
    // The wire format provides SVG fragments, so the decoder adds an empty root.
    const text =
      file === 'ui/Captcha.hix/codec.js'
        ? src.replace(
            /<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 1024 1024">/,
            ''
          )
        : src
    const hit = SVG_MARKUP.exec(text)
    if (hit) issues.push(file + ': ' + hit[0].slice(0, 60))
    if (!file.endsWith('.styl')) continue
    for (const path of cssUrlScan(src)) {
      if (!path.endsWith('.svg')) continue
      const abs = resolve(ROOT, dirname(file), path)
      if (!existsSync(abs)) issues.push(file + ': ' + path)
      unused.delete(abs)
    }
  }
  expect(issues).toEqual([])
  expect([...unused]).toEqual([])
})

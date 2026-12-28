import { expect, test } from 'bun:test'
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { sha } from '../pkg/compile/src/fs.js'
import pubCmd from '../pkg/cli/src/cmd/pub.js'
import { cssMinify } from '../pkg/cli/src/lib/css.js'
import svgDataUrl from '../pkg/compile/src/svgDataUrl.js'
import { bundleEmit } from '../pkg/site/src/bundle.js'
import { emitNew } from '../pkg/site/src/asset.js'
import { repoTemp } from './helper/file.js'

const PREFIX = 'data:image/svg+xml,',
  BG_DIR = join(import.meta.dirname, '../ui/Bg')

test('SVG encoding preserves quoted text, whitespace and literal escapes', () => {
  const svg =
      '<svg xmlns="http://www.w3.org/2000/svg"><text title="it\'s">"图"  🚤\n%23\\?#</text></svg>',
    url = svgDataUrl('\uFEFF' + svg + '\n')
  expect(url.startsWith(PREFIX)).toBe(true)
  expect(url).not.toMatch(/[<>"\\#?\n]/)
  expect(url).toContain('%2523%5C%3F%23')
  expect(decodeURIComponent(url.slice(PREFIX.length))).toBe(svg)
})

test('SVG geometry keeps compact path data and escapes colors and dimensions', () => {
  const url = svgDataUrl(
    '<svg width="100%">\n  <path fill="#123" d="M1,2"/>\n</svg>'
  )
  expect(url).toBe(
    PREFIX +
      "%3Csvg width='100%25'%3E%3Cpath fill='%23123' d='M1,2'/%3E%3C/svg%3E"
  )
})

test('CSS minification keeps one nested rule for a shared inline icon', async () => {
  const url = svgDataUrl('<svg width="8" height="8"/>'),
    css = await cssMinify(
      '.Doc{>h2,>h3{&::before{content:"";mask-image:url("' + url + '")}}}'
    )
  expect(css.split(PREFIX)).toHaveLength(2)
  expect(css).toContain('h2')
  expect(css).toContain('h3')
})

test('cursor hotspots stay separated without changing numbers inside SVG text', async () => {
  const url = svgDataUrl(
      '<svg xmlns="http://www.w3.org/2000/svg"><text>(a)2</text></svg>'
    ),
    css = await cssMinify('.a{cursor:url("' + url + '") 8 7,auto}')
  expect(css).toContain(') 8 7,auto')
  expect(css).toContain(')2%3C')
})

test('pub shares identical SVGs across components and keeps private fragments local', async () => {
  using temp = repoTemp('svg-pub')
  const dl_dir = join(temp.path, 'dl'),
    svg = await read(join(BG_DIR, 'svg/bg.svg')),
    comp = {},
    hash = {},
    save = (path, data) => {
      hash[path] = sha(data)
      write(join(dl_dir, path), data)
    }
  for (const name of ['A', 'B']) {
    comp[name] = { files: [name + '/_.js'] }
    save(
      name + '/_.js',
      "import { cssLoad } from '../_/css.js'\ncssLoad(new URL('./_.css', import.meta.url))"
    )
    save(name + '/' + name + '.svg', svg)
    save(
      name + '/_.css',
      '.' +
        name +
        '{background:url(./' +
        name +
        '.svg#icon-1)}' +
        (name === 'A'
          ? '.x{mask:url("./A.svg?a#b")}.y{background:url(./A.svg#b)}'
          : '')
    )
  }
  write(join(dl_dir, 'manifest.json'), JSON.stringify({ comp, hash }))
  const { out_dir } = await pubCmd({ dl_dir, out: join(temp.path, 'pub') }),
    modules = readdirSync(join(out_dir, 'svg')),
    shared = await read(join(out_dir, 'svg', modules[0])),
    a = await read(join(out_dir, 'A.js')),
    b = await read(join(out_dir, 'B.js'))
  expect(modules).toHaveLength(1)
  for (const js of [a, b]) expect(js).toContain('./svg/' + modules[0])
  expect(shared).toContain(svgDataUrl(svg) + '#icon-1')
  expect(a.split(PREFIX)).toHaveLength(2)
  expect(a).toContain('#b')
  expect(b).not.toContain(PREFIX)
})

test('site CSS shares repeated SVGs across lazy chunks and keeps one-off URLs inline', async () => {
  const bundle = new Map(),
    url = 'url("' + svgDataUrl(await read(join(BG_DIR, 'svg/bg.svg'))) + '")',
    output = new Map(),
    [emit] = emitNew((buf, kind, ext, hash) => {
      output.set(hash, buf.toString())
      return hash
    }),
    initial = [[], ['main.css']]
  bundle.set('main.css', Buffer.from('.start{color:red}'))
  bundle.set('one.css', Buffer.from('.a{background:' + url + '}'))
  bundle.set('two.css', Buffer.from('.b{mask:' + url + '}'))
  const [, , keys] = await bundleEmit(bundle, initial, emit),
    css = (file) => output.get(keys.get(file))
  expect(css('main.css')).toContain(url)
  for (const file of ['one.css', 'two.css']) {
    expect(css(file)).toContain('var(--w_')
    expect(css(file)).not.toContain(PREFIX)
  }
  bundle.set('two.css', Buffer.from('.b{mask:none}'))
  const [, , next] = await bundleEmit(bundle, initial, emit)
  expect(output.get(next.get('one.css'))).toContain(url)
  expect(next.get('main.css')).not.toBe(keys.get('main.css'))
})

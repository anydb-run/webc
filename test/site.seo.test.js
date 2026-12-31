import { expect, test } from 'bun:test'
import { gunzipSync } from 'node:zlib'
import { hrefResolver, sourceIndex } from '../pkg/site/src/markdown.js'
import { absUrl, mdPathOf } from '../pkg/site/src/url.js'
import { markdownPublish } from '../pkg/site/src/seo/content.js'
import { llmIndex, llmRoot } from '../pkg/site/src/seo/llm.js'
import markdown from '../pkg/site/src/seo/markdown.js'
import { sitemapFile } from '../pkg/site/src/seo/sitemap.js'
import { VIEW_DOC } from '../pkg/site/src/proto.js'

const conf = {
  cwd: '/project',
  from: 'zh',
  default_lang: 'zh',
  name: 'Example',
  url: 'https://example.org/',
  md: {
    href_base: 'https://example.org/repo/',
    img_base: 'https://example.org/raw/'
  }
}

test('Markdown export resolves documents, images and references while preserving examples', () => {
  const dest = {
      out: 'doc/start',
      source: { abs_file: '/project/zh/start.md' },
      langFile: (lang) => '/project/' + lang + '/start.md'
    },
    index = sourceIndex('/project/ui', 'en', [dest]),
    resolve = hrefResolver(conf, {}, 'en', '/project/en/home.md', index),
    example = [
      '`[sample](test.md)`',
      '~~~md',
      '[sample](test.md)',
      '~~~',
      '> ```md',
      '> [sample](test.md)',
      '> ```',
      '```md',
      '> quoted line inside fence',
      '[sample](test.md)',
      '```',
      '    [sample](test.md)'
    ].join('\n'),
    raw = [
      '---',
      'date: 2026-01-01',
      '---',
      example,
      '[![alt](pic.png)](start.md?x=1#intro "title")',
      '[ref]: <start.md> "title"',
      '[anchor](#id) [external](https://example.net/)'
    ].join('\n')
  expect(markdown(raw, resolve)).toBe(
    [
      example,
      '[![alt](https://example.org/raw/en/pic.png)](https://example.org/en/doc/start.md?x=1#intro "title")',
      '[ref]: <https://example.org/en/doc/start.md> "title"',
      '[anchor](#id) [external](https://example.net/)'
    ].join('\n')
  )
})

test('localized indices preserve language tags and keep each escaped document on one line', () => {
  const lang_li = ['en', 'zh', 'zh-TW'],
    root = llmRoot(conf, lang_li),
    out = 'doc/a & b(測試)',
    item = {
      view: VIEW_DOC,
      title: 'API [v2]',
      summary: 'A\nB',
      md_url: absUrl(conf.url, mdPathOf('zh-TW', out))
    },
    index = llmIndex(conf, 'zh-TW', { nav_doc: 'Guide' }, [item]),
    file = new Map(sitemapFile(conf, lang_li, [{ out }], new Map())),
    xml = gunzipSync(file.get('/zh-TW/sitemap.xml.gz')).toString()
  expect(root.indexOf('/zh/llms.txt')).toBeLessThan(
    root.indexOf('/en/llms.txt')
  )
  expect(root).toContain('https://example.org/zh-TW/llms.txt')
  expect(index).toContain(
    '[API \\[v2\\]](https://example.org/zh-TW/doc/a%20&%20b%28%E6%B8%AC%E8%A9%A6%29.md): A B'
  )
  expect(xml).toContain(
    '<loc>https://example.org/zh-TW/doc/a%20&amp;%20b(%E6%B8%AC%E8%A9%A6)</loc>'
  )
  expect(xml.match(/hreflang=/g)).toHaveLength(lang_li.length + 1)
})

test('sitemap checks the encoded URL length before writing a part', () => {
  const lang_li = ['zh'],
    page_li = [{ out: '测'.repeat(230) }]
  expect(() => [...sitemapFile(conf, lang_li, page_li, new Map())]).toThrow(
    'URL'
  )
})

test('S3 preserves remapped Markdown URLs and rejects extensionless emitter keys', async () => {
  const s3 = {
      ...conf,
      mode: 's3',
      cdn_prefix: 'https://static.example.org/docs/'
    },
    publish = markdownPublish(s3, async (text) => text),
    external = 'https://mirror.example.org/renamed.md'
  expect(await publish('en', 'index', external)).toEqual([external, null])
  expect(await publish('zh', 'index', 'asset.md')).toEqual([
    'https://static.example.org/docs/asset.md',
    null
  ])
  expect(await publish('zh', 'index', '/files/book.md')).toEqual([
    'https://example.org/files/book.md',
    null
  ])
  await expect(publish('zh', 'index', 'asset')).rejects.toThrow(
    'Expected .md asset for zh/index'
  )
})

test('Markdown on a separate origin links back to stable localized pages and site files', () => {
  const page = {
      out: 'doc/start',
      source: { abs_file: '/project/zh/start.md' },
      langFile: (lang) => '/project/' + lang + '/start.md'
    },
    index = sourceIndex('/project/ui', 'en', [page]),
    resolve = hrefResolver(
      { ...conf, mode: 's3' },
      page,
      'en',
      page.langFile('en'),
      index
    )
  expect(
    markdown(
      '[self](start.md?a=1#b) ![logo](/logo.svg) [cdn](//cdn.example.org/x)',
      resolve
    )
  ).toBe(
    '[self](https://example.org/en/doc/start?a=1#b) ![logo](https://example.org/logo.svg) [cdn](//cdn.example.org/x)'
  )
})

test('Markdown resolves site-relative prefixes, unprefixed files and reference images', () => {
  const resolve = hrefResolver(
    { ...conf, mode: 's3', md: { img_base: '/raw/' } },
    { out: 'doc/dev' },
    'en',
    '/project/en/dev.md',
    new Map()
  )
  expect(
    markdown(
      '[PIC]: <photo.png> "title"\n![alt][pic] [PDF](docs.pdf#v2)',
      resolve
    )
  ).toBe(
    '[PIC]: <https://example.org/raw/en/photo.png> "title"\n![alt][pic] [PDF](https://example.org/en/doc/docs.pdf#v2)'
  )
  expect(markdown('![label][]\n[label]: a.jpg', resolve)).toBe(
    '![label][]\n[label]: https://example.org/raw/en/a.jpg'
  )
  expect(resolve('docs.pdf', false)).toBe('docs.pdf')
})

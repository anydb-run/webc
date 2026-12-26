import { gzipSync } from 'node:zlib'
import { absHrefOf, absUrl, altHreflangLi, xmlEsc } from '../url.js'

const MAX_COUNT = 50000,
  MAX_URL = 2048,
  MAX_SIZE = 50 * 1024 * 1024,
  XML = '<?xml version="1.0" encoding="UTF-8"?>\n',
  NS = ' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
  HEAD =
    XML + '<urlset' + NS + ' xmlns:xhtml="http://www.w3.org/1999/xhtml">\n',
  END = '</urlset>\n',
  INDEX = XML + '<sitemapindex' + NS + '>\n',
  CLOSE = '</sitemapindex>\n',
  loc = (url) => {
    if (url.length >= MAX_URL)
      throw new Error('Sitemap URL exceeds protocol limit: ' + url)
    return '<loc>' + xmlEsc(url) + '</loc>'
  },
  entry = (conf, lang_li, history_map, out) => {
    const hist = history_map.get(out),
      date = hist && hist.updated.slice(0, 10),
      lastmod =
        date && /^\d{4}-\d{2}-\d{2}$/.test(date)
          ? '<lastmod>' + date + '</lastmod>'
          : '',
      alt = altHreflangLi(conf, lang_li, out, true)
    return (lang) =>
      '<url>' +
      loc(absHrefOf(conf.url, lang, out)) +
      (lang === conf.from ? lastmod : '') +
      alt +
      '</url>\n'
  }

// Count UTF-8 bytes before compression, including the XML envelope.
export function* sitemapPart(
  row_li,
  count_limit = MAX_COUNT,
  size_limit = MAX_SIZE
) {
  const base = Buffer.byteLength(HEAD + END)
  let part_li = [],
    size = base
  for (const row of row_li) {
    const bytes = Buffer.byteLength(row)
    if (base + bytes > size_limit)
      throw new Error('Sitemap entry exceeds size limit')
    if (part_li.length === count_limit || size + bytes > size_limit) {
      yield HEAD + part_li.join('') + END
      part_li = []
      size = base
    }
    part_li.push(row)
    size += bytes
  }
  if (part_li.length) yield HEAD + part_li.join('') + END
}

// Share each alternate set across locales and retain only one uncompressed part.
export function* sitemapFile(conf, lang_li, page_li, history_map) {
  const row_li = page_li.map(({ out }) =>
      entry(conf, lang_li, history_map, out)
    ),
    index_li = []
  for (const lang of lang_li) {
    let n = 0
    for (const xml of sitemapPart(row_li.values().map((row) => row(lang)))) {
      const path =
        '/' + lang + '/sitemap' + (++n === 1 ? '' : '-' + n) + '.xml.gz'
      index_li.push('<sitemap>' + loc(absUrl(conf.url, path)) + '</sitemap>\n')
      yield [path, gzipSync(xml)]
    }
  }
  const index = INDEX + index_li.join('') + CLOSE
  if (index_li.length > MAX_COUNT || Buffer.byteLength(index) > MAX_SIZE)
    throw new Error('Sitemap index exceeds protocol limits')
  yield ['/sitemap.xml', index]
}

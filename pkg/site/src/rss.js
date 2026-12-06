import { absUrl, hrefOf } from './url.js'

const xmlEsc = (s) =>
    String(s || '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&apos;'),
  cdataSafe = (html) => String(html || '').replaceAll(']]>', ']]]]><![CDATA[>'),
  rfc822Date = (iso) => {
    const d = iso ? new Date(iso) : new Date()
    return Number.isNaN(d.getTime())
      ? new Date().toUTCString()
      : d.toUTCString()
  }

// Generate RSS 2.0 XML feed for a language and optional channel ('true' -> root rss.xml)
export const rssPathOf = (lang, channel, ext = '') => {
    const base =
      channel && channel !== 'true'
        ? '/' + lang + '/' + channel + '/rss.xml'
        : '/' + lang + '/rss.xml'
    void ext
    return base
  },
  rssBuild = ({ conf, lang, channel, title = '', desc = '', item_li }) => {
    const self_href = rssPathOf(lang, channel),
      self_url = absUrl(conf.url, self_href),
      site_link = absUrl(conf.url, hrefOf(lang, 'index', conf.ext)),
      feed_title = title || conf.name,
      feed_desc = desc || conf.name,
      sorted_li = [...item_li].sort((a, b) =>
        String(b.created || '').localeCompare(String(a.created || ''))
      ),
      items_xml = sorted_li
        .map((it) => {
          const link = absUrl(conf.url, it.href)
          return (
            '<item>' +
            '<title>' +
            xmlEsc(it.title || it.out) +
            '</title>' +
            '<link>' +
            xmlEsc(link) +
            '</link>' +
            '<guid isPermaLink="true">' +
            xmlEsc(link) +
            '</guid>' +
            '<pubDate>' +
            rfc822Date(it.created) +
            '</pubDate>' +
            '<description><![CDATA[' +
            cdataSafe(it.html) +
            ']]></description>' +
            '</item>'
          )
        })
        .join('')

    return (
      '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">' +
      '<channel>' +
      '<title>' +
      xmlEsc(feed_title) +
      '</title>' +
      '<link>' +
      xmlEsc(site_link) +
      '</link>' +
      '<description>' +
      xmlEsc(feed_desc) +
      '</description>' +
      '<language>' +
      xmlEsc(lang) +
      '</language>' +
      '<atom:link href="' +
      xmlEsc(self_url) +
      '" rel="self" type="application/rss+xml"/>' +
      items_xml +
      '</channel></rss>\n'
    )
  }

import { absHrefOf, absUrl, xmlEsc } from './url.js'

const cdataSafe = (html) =>
    String(html || '').replaceAll(']]>', ']]]]><![CDATA[>'),
  pubDate = (iso) => {
    if (!iso) return ''
    const date = new Date(iso)
    if (Number.isNaN(date.getTime())) throw Error('Invalid RSS date: ' + iso)
    return '<pubDate>' + date.toUTCString() + '</pubDate>'
  }

// Generate RSS 2.0 XML feed for a language and optional channel ('true' -> root rss.xml)
export const rssPathOf = (lang, channel) =>
    channel && channel !== 'true'
      ? '/' + lang + '/' + channel + '/rss.xml'
      : '/' + lang + '/rss.xml',
  rssBuild = ({ conf, lang, channel, title = '', desc = '', item_li }) => {
    const self_href = rssPathOf(lang, channel),
      self_url = absUrl(conf.url, self_href),
      site_link = absHrefOf(conf.url, lang, 'index'),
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
            pubDate(it.created) +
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

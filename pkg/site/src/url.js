import { xmlEsc as escXml } from '@webc.site/compile/escape.js'

// Normalize a route out path or URL path (e.g., '' | '/' | 'index.html' -> 'index', '/blog/' -> 'blog')
export const outNorm = (out = '') => {
    let clean = String(out || '')
      .trim()
      .replace(/^\/+/, '')
      .replace(/\/+$/, '')
    if (clean.endsWith('.html')) clean = clean.slice(0, -5)
    if (!clean) return 'index'
    return clean
  },
  slashRedirect = (url) => {
    if (url.pathname === '/' || !url.pathname.endsWith('/')) return
    url.pathname = url.pathname.replace(/\/+$/, '')
    return Response.redirect(url.href, 301)
  },
  // A CDN emitter may return an absolute URL, a root path or a relative key.
  urlJoin = (prefix, key) => {
    if (!key) return ''
    if (
      !prefix ||
      key.startsWith('/') ||
      key.startsWith('http://') ||
      key.startsWith('https://')
    )
      return key
    return (prefix.endsWith('/') ? prefix : prefix + '/') + key
  },
  // Browser href of an out path: '/<lang>/<out>', the file `<out>.html` without its extension
  hrefOf = (lang, out) => {
    const n = outNorm(out),
      prefix = lang ? '/' + lang : ''
    return n === 'index' ? prefix || '/' : prefix + '/' + n
  },
  // Absolute URL of an out path
  absHrefOf = (base_url, lang, out) => absUrl(base_url, hrefOf(lang, out)),
  mdPathOf = (lang, out) => '/' + lang + '/' + out + '.md',
  llmPathOf = (lang) => (lang ? '/' + lang : '') + '/llms.txt',
  // HTML file of an out path, relative to the dist root: '<lang>/<out>.html'
  fileOf = (lang, out) => (lang ? lang + '/' : '') + outNorm(out) + '.html',
  // Unlocalized language-redirect stub file, relative to the dist root
  stubFileOf = (out) => fileOf('', out),
  // Join base origin with site-relative href without double slashes
  absUrl = (base_url, href) =>
    String(base_url || '').replace(/\/+$/, '') +
    (href.startsWith('/') ? '' : '/') +
    encodeURI(href).replaceAll('#', '%23').replaceAll('?', '%3F'),
  // Escape special characters for XML/HTML text and attribute values
  xmlEsc = escXml,
  // Use the same language set for HTML and sitemap alternates.
  altHreflangLi = ({ url, default_lang }, lang_li, out, xml = false) => {
    const start = xml ? '<xhtml:link' : '<link',
      end = xml ? '"/>' : '" data-seo>',
      link = (lang, label) =>
        start +
        ' rel="alternate" hreflang="' +
        xmlEsc(label) +
        '" href="' +
        xmlEsc(absHrefOf(url, lang, out)) +
        end
    let html = ''
    for (const lang of lang_li) html += link(lang, lang)
    return html + link(default_lang, 'x-default')
  }

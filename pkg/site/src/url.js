import { xmlEsc as escXml } from '@webc.site/compile/escape.js'

// Normalize logical route output path (e.g., '' | '/' | 'index' -> 'index')
export const outNorm = (out = '') => {
    let clean = String(out || '')
      .trim()
      .replace(/^\/+/, '')
      .replace(/\/+$/, '')
    if (clean.endsWith('.html')) clean = clean.slice(0, -5)
    if (!clean) return 'index'
    return clean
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
  // Compute localized browser href from logical out path and ext ('' or '.html')
  hrefOf = (lang, out, ext = '') => {
    const n = outNorm(out),
      prefix = lang ? '/' + lang : ''
    if (n === 'index') return prefix + '/'
    if (n.endsWith('/index')) return prefix + '/' + n.slice(0, -5)
    return prefix + '/' + n + ext
  },
  // Compute unlocalized stub href (e.g. '/doc/dev.html' or '/')
  stubHrefOf = (out, ext = '') => hrefOf('', out, ext),
  // Build hreflang alternate URL list including x-default for HTML, sitemap, and redirect stubs
  altHrefLi = (conf, lang_li, out) => [
    ...lang_li.map((l) => ({
      lang: l,
      href: absUrl(conf.url, hrefOf(l, out, conf.ext))
    })),
    {
      lang: 'x-default',
      href: absUrl(conf.url, hrefOf(conf.from, out, conf.ext))
    }
  ],
  // Compute localized HTML output file path relative to dist root
  fileOf = (lang, out, ext = '') => {
    const n = outNorm(out),
      prefix = lang ? lang + '/' : ''
    if (n === 'index') return prefix + 'index.html'
    if (n.endsWith('/index')) return prefix + n + '.html'
    return ext === '.html' ? prefix + n + '.html' : prefix + n + '/index.html'
  },
  // Compute unlocalized language-redirect stub file path relative to dist root
  stubFileOf = (out, ext = '') => fileOf('', out, ext),
  // Join base origin with site-relative href without double slashes
  absUrl = (base_url, href) =>
    String(base_url || '').replace(/\/+$/, '') +
    (href.startsWith('/') ? href : '/' + href),
  // Escape special characters for XML/HTML text and attribute values
  xmlEsc = escXml,
  // Build hreflang alternate link tags for sitemap or redirect stubs
  altHreflangLi = (conf, lang_li, out, tag, self_close = false) => {
    const end = self_close ? '/>' : '>'
    return altHrefLi(conf, lang_li, out)
      .map(
        ({ lang, href }) =>
          '<' +
          tag +
          ' rel="alternate" hreflang="' +
          xmlEsc(lang) +
          '" href="' +
          xmlEsc(href) +
          '"' +
          end
      )
      .join('')
  }

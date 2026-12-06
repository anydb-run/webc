import { STORAGE_LANG_KEY } from './const.js'
import { absUrl, hrefOf } from './url.js'

const htmlEsc = (s) =>
  String(s || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

// Generate ultra-lightweight (<1.5KB) browser language auto-redirect stub with hreflang SEO metadata
export const redirectHtml = ({ conf, lang_li, out, title = '' }) => {
    const def_href = hrefOf(conf.from, out, conf.ext),
      canon_url = absUrl(conf.url, def_href),
      alt_links =
        lang_li
          .map(
            (l) =>
              '<link rel="alternate" hreflang="' +
              htmlEsc(l) +
              '" href="' +
              htmlEsc(absUrl(conf.url, hrefOf(l, out, conf.ext))) +
              '">'
          )
          .join('') +
        '<link rel="alternate" hreflang="x-default" href="' +
        htmlEsc(canon_url) +
        '">',
      rel_suffix = def_href.startsWith('/' + conf.from)
        ? def_href.slice(conf.from.length + 1)
        : def_href,
      script =
        '(()=>{var S=' +
        JSON.stringify(STORAGE_LANG_KEY) +
        ',L=' +
        JSON.stringify(lang_li) +
        ',D=' +
        JSON.stringify(conf.from) +
        ',P=' +
        JSON.stringify(rel_suffix) +
        ',pick=(c)=>{if(!c)return "";if(L.indexOf(c)>=0)return c;var l=c.toLowerCase(),i;for(i=0;i<L.length;++i)if(L[i].toLowerCase()===l)return L[i];var b=l.split("-")[0];for(i=0;i<L.length;++i)if(L[i].toLowerCase().split("-")[0]===b)return L[i];return ""},t="";try{t=pick(localStorage.getItem(S))}catch(e){}if(!t){var n=navigator.languages||[navigator.language||""];for(var k=0;k<n.length&&!t;++k)t=pick(n[k])}location.replace("/"+(t||D)+P+location.search+location.hash)})();'

    return (
      '<!doctype html><html><head><meta charset="utf-8">' +
      '<title>' +
      htmlEsc(title || conf.name) +
      '</title>' +
      '<link rel="canonical" href="' +
      htmlEsc(canon_url) +
      '">' +
      alt_links +
      '<script>' +
      script +
      '</script>' +
      '<noscript><meta http-equiv="refresh" content="0;url=' +
      htmlEsc(def_href) +
      '"></noscript>' +
      '</head><body></body></html>\n'
    )
  },
  // Generate static 404.html fallback page linking home
  notFoundHtml = ({ conf }) =>
    '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>404 · ' +
    htmlEsc(conf.name) +
    '</title>' +
    '<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:system-ui,-apple-system,sans-serif;background:#f8fafc;color:#1e293b}main{text-align:center;padding:32px;background:#fff;border-radius:18px;border:1px solid #e2e8f0;box-shadow:0 8px 30px #0000000d}h1{margin:0 0 8px;font-size:42px}p{margin:0 0 20px;color:#64748b}a{display:inline-block;padding:8px 20px;border-radius:20px;background:#0071e3;color:#fff;text-decoration:none}</style>' +
    '</head><body><main><h1>404</h1><p>Page Not Found</p><a href="/">' +
    htmlEsc(conf.name) +
    '</a></main></body></html>\n'

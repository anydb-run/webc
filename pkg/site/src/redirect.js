import { STORAGE_LANG_KEY } from './const.js'
import { absUrl, altHrefLi, hrefOf, xmlEsc } from './url.js'

// Generate ultra-lightweight (<1.5KB) browser language auto-redirect stub with hreflang SEO metadata
export const redirectHtml = ({ conf, lang_li, out, title = '' }) => {
    const def_href = hrefOf(conf.from, out, conf.ext),
      canon_url = absUrl(conf.url, def_href),
      alt_links = altHrefLi(conf, lang_li, out)
        .map(
          ({ lang, href }) =>
            '<link rel="alternate" hreflang="' +
            xmlEsc(lang) +
            '" href="' +
            xmlEsc(href) +
            '">'
        )
        .join(''),
      rel_suffix = def_href.startsWith('/' + conf.from)
        ? def_href.slice(conf.from.length + 1)
        : def_href,
      script =
        '(()=>{const S=' +
        JSON.stringify(STORAGE_LANG_KEY) +
        ',L=' +
        JSON.stringify(lang_li) +
        ',D=' +
        JSON.stringify(conf.from) +
        ',P=' +
        JSON.stringify(rel_suffix) +
        ',pick=c=>{if(!c)return "";if(L.includes(c))return c;const l=c.toLowerCase(),b=l.split("-")[0];return L.find(x=>x.toLowerCase()===l)??L.find(x=>x.toLowerCase().split("-")[0]===b)??""};let t="";try{t=pick(localStorage.getItem(S))}catch{}if(!t)for(const c of navigator.languages||[navigator.language])if((t=pick(c)))break;location.replace("/"+(t||D)+P+location.search+location.hash)})();'

    return (
      '<!doctype html><html><head><meta charset="utf-8">' +
      '<title>' +
      xmlEsc(title || conf.name) +
      '</title>' +
      '<link rel="canonical" href="' +
      xmlEsc(canon_url) +
      '">' +
      alt_links +
      '<script>' +
      script +
      '</script>' +
      '<noscript><meta http-equiv="refresh" content="0;url=' +
      xmlEsc(def_href) +
      '"></noscript>' +
      '</head><body></body></html>\n'
    )
  },
  // Generate static 404.html fallback page linking home
  notFoundHtml = ({ conf }) =>
    '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>404 · ' +
    xmlEsc(conf.name) +
    '</title>' +
    '<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:system-ui,-apple-system,sans-serif;background:#f8fafc;color:#1e293b}main{text-align:center;padding:32px;background:#fff;border-radius:18px;border:1px solid #e2e8f0;box-shadow:0 8px 30px #0000000d}h1{margin:0 0 8px;font-size:42px}p{margin:0 0 20px;color:#64748b}a{display:inline-block;padding:8px 20px;border-radius:20px;background:#0071e3;color:#fff;text-decoration:none}</style>' +
    '</head><body><main><h1>404</h1><p>Page Not Found</p><a href="/">' +
    xmlEsc(conf.name) +
    '</a></main></body></html>\n'

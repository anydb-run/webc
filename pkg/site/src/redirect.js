import { jsonScriptSafe } from './seo/head.js'
import { langConstLoad, langMatchLoad } from './ui.js'
import { absUrl, altHreflangLi, hrefOf, xmlEsc } from './url.js'

// Generate ultra-lightweight (<1.5KB) browser language auto-redirect stub with hreflang SEO metadata
export const redirectMake = async (conf) => {
    const { STORAGE_KEY } = await langConstLoad(conf.ui_root),
      { langPick } = await langMatchLoad(conf.ui_root),
      pick = langPick.toString()
    return (lang_li, out, title = '') => {
      const def_href = hrefOf(conf.default_lang, out),
        canon_url = absUrl(conf.url, def_href),
        alt_links = conf.mode === 's3' ? '' : altHreflangLi(conf, lang_li, out),
        rel_suffix = hrefOf('', out).replace(/^\/$/, ''),
        script =
          '(()=>{const S=' +
          jsonScriptSafe(STORAGE_KEY) +
          ',L=' +
          jsonScriptSafe(lang_li) +
          ',D=' +
          jsonScriptSafe(conf.default_lang) +
          ',P=' +
          jsonScriptSafe(rel_suffix) +
          ',pick=' +
          pick +
          ';let t;try{t=pick(localStorage.getItem(S),L)}catch{t=""}if(!t)for(const c of navigator.languages||[navigator.language])if((t=pick(c,L)))break;location.replace("/"+(t||D)+P+location.search+location.hash)})();'

      return (
        '<!doctype html><html><head><meta charset="utf-8">' +
        '<title>' +
        xmlEsc(title || conf.name) +
        '</title>' +
        '<link rel="canonical" href="' +
        xmlEsc(canon_url) +
        '">' +
        alt_links +
        '<link rel="describedby" href="/llms.txt"><script>' +
        script +
        '</script>' +
        '<noscript><meta http-equiv="refresh" content="0;url=' +
        xmlEsc(def_href) +
        '"></noscript>' +
        '</head><body></body></html>\n'
      )
    }
  },
  // Generate static 404.html fallback page linking home
  notFoundHtml = (conf) =>
    '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="robots" content="noindex"><title>404 · ' +
    xmlEsc(conf.name) +
    '</title>' +
    '<style>body{margin:0;min-height:100dvh;display:flex;align-items:center;justify-content:center;font-family:system-ui,-apple-system,sans-serif;background:#f8fafc;color:#1e293b}main{text-align:center;padding:32px;background:#fff;border-radius:18px;border:1px solid #e2e8f0;box-shadow:0 8px 30px #0000000d}h1{margin:0 0 8px;font-size:42px}p{margin:0 0 20px;color:#64748b}a{display:inline-block;padding:8px 20px;border-radius:20px;background:#0071e3;color:#fff;text-decoration:none}</style>' +
    '</head><body><main><h1>404</h1><p>Page Not Found</p><a href="/">' +
    xmlEsc(conf.name) +
    '</a></main></body></html>\n'

import { existsSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import write from '@3-/write'
import { absUrl, hrefOf } from './url.js'

const xmlEsc = (s) =>
  String(s || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

// Generate multilingual XML sitemap with hreflang xhtml:link alternates and lastmod dates
export const sitemapBuild = ({ conf, lang_li, page_li, history_map }) => {
    const out_url_li = []
    for (const page of page_li) {
      const hist = history_map?.get(page.out),
        lastmod = hist?.updated ? hist.updated.slice(0, 10) : '',
        alt_xml =
          lang_li
            .map(
              (l) =>
                '<xhtml:link rel="alternate" hreflang="' +
                xmlEsc(l) +
                '" href="' +
                xmlEsc(absUrl(conf.url, hrefOf(l, page.out, conf.ext))) +
                '"/>'
            )
            .join('') +
          '<xhtml:link rel="alternate" hreflang="x-default" href="' +
          xmlEsc(absUrl(conf.url, hrefOf(conf.from, page.out, conf.ext))) +
          '"/>'

      for (const l of lang_li) {
        const loc = absUrl(conf.url, hrefOf(l, page.out, conf.ext))
        out_url_li.push(
          '<url><loc>' +
            xmlEsc(loc) +
            '</loc>' +
            (lastmod ? '<lastmod>' + lastmod + '</lastmod>' : '') +
            alt_xml +
            '</url>'
        )
      }
    }

    return (
      '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
      out_url_li.join('\n') +
      '\n</urlset>\n'
    )
  },
  // Create default public/robots.txt only if missing so manual edits remain untouched
  robotsEnsure = (public_dir, site_url) => {
    mkdirSync(public_dir, { recursive: true })
    const path = join(public_dir, 'robots.txt')
    if (existsSync(path)) return false
    write(
      path,
      'User-agent: *\nAllow: /\n\nSitemap: ' +
        absUrl(site_url, '/sitemap.xml') +
        '\n'
    )
    return true
  }

import {
  BLOG_AUTHOR,
  BLOG_TITLE,
  BLOG_DATE,
  FLAG_BLOG_IDX,
  P_MD_URL,
  P_DESC,
  P_FLAGS,
  P_TITLE,
  P_VIEW,
  VIEW_404,
  VIEW_BLOG,
  VIEW_UI_LS
} from '../proto.js'
import { absHrefOf, absUrl, llmPathOf, xmlEsc } from '../url.js'

export const jsonScriptSafe = (value) =>
    JSON.stringify(value).replaceAll('<', '\\u003c'),
  noIndex = '<meta data-seo name="robots" content="noindex">',
  // Shared by static rendering and client-side navigation.
  headHtml = (conf, lang, out, page, alternate) => {
    const view = page[P_VIEW]
    if (view === VIEW_404) return noIndex

    const flags = page[P_FLAGS],
      title = page[P_TITLE],
      desc = page[P_DESC],
      article = view === VIEW_BLOG && !(flags & FLAG_BLOG_IDX),
      canonical = absHrefOf(conf.url, lang, out),
      data = {
        '@context': 'https://schema.org',
        '@type': article
          ? 'BlogPosting'
          : view === VIEW_UI_LS || view === VIEW_BLOG
            ? 'CollectionPage'
            : 'WebPage',
        name: title,
        url: canonical,
        inLanguage: lang
      }
    if (desc) data.description = desc
    if (article) {
      data.headline = page[BLOG_TITLE] || title
      if (page[BLOG_DATE]) data.datePublished = page[BLOG_DATE]
      if (page[BLOG_AUTHOR])
        data.author = { '@type': 'Person', name: page[BLOG_AUTHOR] }
    }
    const og = (key, value) =>
        '<meta data-seo property="og:' +
        key +
        '" content="' +
        xmlEsc(value) +
        '">',
      link = (rel, href) =>
        '<link rel="' + rel + '" href="' + xmlEsc(href) + '" data-seo>'
    return (
      link('canonical', canonical) +
      alternate +
      link('describedby', absUrl(conf.url, llmPathOf(lang))) +
      (page[P_MD_URL]
        ? '<link rel="alternate" type="text/markdown" href="' +
          xmlEsc(page[P_MD_URL]) +
          '" data-seo>'
        : '') +
      og('site_name', conf.name) +
      og('type', article ? 'article' : 'website') +
      og('title', title) +
      og('url', canonical) +
      og('image', absUrl(conf.url, '/web-app-manifest-512x512.png')) +
      og('image:alt', conf.name) +
      (desc
        ? '<meta data-seo name="description" content="' +
          xmlEsc(desc) +
          '">' +
          og('description', desc)
        : '') +
      '<meta data-seo name="twitter:card" content="summary">' +
      '<script data-seo type="application/ld+json">' +
      jsonScriptSafe(data) +
      '</script>'
    )
  }

import { $hub } from '../dom/_.js'

const SKIP_EXT_LI = [
    '.xml',
    '.json',
    '.csv',
    '.txt',
    '.woff2',
    '.svg',
    '.png',
    '.ico',
    '.webmanifest',
    '.pdf',
    '.zip'
  ],
  isHttpProto = (proto) => proto === 'http:' || proto === 'https:',
  isSkipPath = (pathname, skip_li) =>
    skip_li.some((prefix) => pathname.startsWith(prefix)) ||
    SKIP_EXT_LI.some((ext) => pathname.endsWith(ext)),
  skipClick = (e) =>
    e.defaultPrevented ||
    e.button !== 0 ||
    e.metaKey ||
    e.ctrlKey ||
    e.shiftKey ||
    e.altKey

// Classify clicked <a> link: intercept same-origin HTML navigation or ensure external links open in a new tab
export const DEFAULT_SKIP_LI = [
    '/doc/',
    '/ls/',
    '/_i18n/',
    '/i18n/',
    '/static/',
    '/font/',
    '/_site_reload'
  ],
  selfLink = (link, e, skip_li = DEFAULT_SKIP_LI, local = false) => {
    if (!link || (e && skipClick(e))) return null
    const raw_href = link.getAttribute('href')
    if (!raw_href || link.hasAttribute('download')) return null

    const loc = globalThis.location,
      origin = loc.origin
    let parsed
    try {
      parsed = new URL(raw_href, loc.href)
    } catch {
      return null
    }

    const local_path =
      local &&
      parsed.protocol === loc.protocol &&
      (raw_href.startsWith('/') || raw_href.startsWith('#'))
    if (!isHttpProto(parsed.protocol) && !local_path) return null

    if (parsed.origin !== origin) {
      if (!link.getAttribute('target')) {
        link.setAttribute('target', '_blank')
        if (!link.getAttribute('rel')) {
          link.setAttribute('rel', 'noopener noreferrer')
        }
      }
      return null
    }

    if (link.getAttribute('target')) return null
    if (isSkipPath(parsed.pathname, skip_li)) return null

    const url = parsed.pathname + parsed.search + parsed.hash,
      same_doc =
        parsed.pathname === loc.pathname && parsed.search === loc.search
    if (e) e.preventDefault()
    return [url, same_doc, parsed.hash]
  },
  // Bind delegated click handler for internal navigation and automatic external _blank handling
  linkBind = (root, onNav, skip_li, local) =>
    $hub(root, 'click', (e) => {
      const link = e.target.closest('a'),
        picked = selfLink(link, e, skip_li, local)
      if (picked) onNav(...picked, link)
    })

const LINK_MAP = new WeakMap(),
  SHEET_MAP = new WeakMap(),
  seen = (map, root, key) => {
    let key_set = map.get(root)
    if (!key_set) {
      key_set = new Set()
      map.set(root, key_set)
    }
    if (key_set.has(key)) return true
    key_set.add(key)
    return false
  }

// Deduplicate styles per document or shadow root.
export const css = (txt, root = globalThis.document) => {
    if (!root || !txt || seen(SHEET_MAP, root, txt)) return null
    if (
      root.adoptedStyleSheets &&
      typeof CSSStyleSheet !== 'undefined' &&
      CSSStyleSheet.prototype.replaceSync
    ) {
      const sheet = new CSSStyleSheet()
      sheet.replaceSync(txt)
      root.adoptedStyleSheets.push(sheet)
      return sheet
    }

    const doc = root.ownerDocument || root,
      el = doc.createElement('style')
    el.textContent = txt
    const host = root.head || root
    host.append(el)
    return el
  },
  cssLoad = (url, doc = globalThis.document) => {
    if (!doc || seen(LINK_MAP, doc, url.href)) return null
    const link = doc.createElement('link')
    link.rel = 'stylesheet'
    link.href = url.href
    doc.head.append(link)
    return link
  }

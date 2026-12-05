const CSS_KEY = Symbol.for('webc:css'),
  STATE =
    globalThis[CSS_KEY] ??
    (globalThis[CSS_KEY] = {
      link_set: new Set(),
      sheet_map: new WeakMap()
    }),
  createEl = (doc, tag) => (doc?.createElement ? doc.createElement(tag) : null)

// Deduplicate and inject inline CSS text via CSSStyleSheet or style element fallback
export const css = (txt, root = globalThis.document) => {
    if (!txt || !root) return null
    let seen = STATE.sheet_map.get(root)
    if (!seen) {
      seen = new Set()
      STATE.sheet_map.set(root, seen)
    }
    if (seen.has(txt)) return null
    seen.add(txt)

    if (
      typeof globalThis.CSSStyleSheet === 'function' &&
      Array.isArray(root.adoptedStyleSheets)
    ) {
      const sheet = new globalThis.CSSStyleSheet()
      if (typeof sheet.replaceSync === 'function') sheet.replaceSync(txt)
      else sheet.replace?.(txt)
      root.adoptedStyleSheets.push(sheet)
      return sheet
    }

    const host = root.head ?? (root.append ? root : null),
      el = createEl(root.ownerDocument ?? root, 'style')
    if (!host || !el) return null
    el.textContent = txt
    host.append(el)
    return el
  },
  // Deduplicate and append stylesheet link for standalone ESM components
  cssLoad = (url, doc = globalThis.document) => {
    if (!url || !doc) return null
    const href = String(url)
    if (STATE.link_set.has(href)) return null
    STATE.link_set.add(href)

    const host = doc.head ?? (doc.append ? doc : null),
      link = createEl(doc, 'link')
    if (!host || !link) return null
    link.rel = 'stylesheet'
    link.href = href
    host.append(link)
    return link
  }

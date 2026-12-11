const INJECTED_DOCS = new WeakSet()

export const MATH_FONT_FAMILY = 'Latin Modern Math',
  MATH_CSS =
    "math{font-family:'Latin Modern Math','STIX Two Math',math;font-size:1.05em;line-height:1.4}" +
    'math[display="block"]{display:block;overflow-x:auto;max-width:100%;margin:12px 0;text-align:center}',
  // Resolve self-hosted math WOFF2 asset URL relative to module
  mathFontUrl = () => {
    try {
      return new URL('./font/math.woff2', import.meta.url).href
    } catch {
      return '/font/math.woff2'
    }
  },
  // Build @font-face and MathML layout CSS string for a given WOFF2 URL
  mathFontCss = ({ font_url = mathFontUrl() } = {}) => {
    return (
      '@font-face{font-family:' +
      JSON.stringify(MATH_FONT_FAMILY) +
      ';src:url(' +
      JSON.stringify(font_url) +
      ') format("woff2");font-weight:400;font-style:normal;font-display:swap}' +
      MATH_CSS
    )
  },
  // Generate static SSG <head> preload and inline style tags for pages containing formulas
  mathHeadHtml = ({ font_url = '/font/math.woff2' } = {}) => {
    const safe_url = String(font_url).replaceAll('"', '&quot;')
    return (
      '<link rel="preload" href="' +
      safe_url +
      '" as="font" type="font/woff2" crossorigin>' +
      '<style data-webc-math="1">' +
      mathFontCss({ font_url }) +
      '</style>'
    )
  },
  // Idempotently inject Latin Modern Math @font-face and layout rules into current document
  mathFontEnsure = ({ font_url = '', doc = globalThis.document } = {}) => {
    if (!doc || !doc.head || INJECTED_DOCS.has(doc)) return false
    if (doc.head.children?.some?.((el) => el.attrs?.get?.('data-webc-math'))) {
      INJECTED_DOCS.add(doc)
      return false
    }
    if (
      typeof doc.querySelector === 'function' &&
      doc.querySelector('style[data-webc-math]')
    ) {
      INJECTED_DOCS.add(doc)
      return false
    }
    INJECTED_DOCS.add(doc)
    const style = doc.createElement('style')
    style.setAttribute?.('data-webc-math', '1')
    style.textContent = mathFontCss({ font_url: font_url || mathFontUrl() })
    doc.head.append(style)
    return true
  }

export const MATH_FONT_FAMILY = 'm',
  MATH_CSS_URL = 'https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css',
  MATH_CSS =
    "math{font-family:m,'Latin Modern Math','STIX Two Math',math;font-size:1.05em;line-height:1.4}" +
    'math[display="block"]{display:block;overflow:visible;margin:12px 0;text-align:center}',
  // Generate static SSG <head> stylesheet link and inline MathML layout tags for pages containing formulas
  mathHeadHtml = (css_url = MATH_CSS_URL) => {
    const safe_url = (css_url || MATH_CSS_URL).replaceAll('"', '&quot;')
    return (
      '<link rel="stylesheet" href="' +
      safe_url +
      '" data-webc-math="1">' +
      '<style data-webc-math="1">' +
      MATH_CSS +
      '</style>'
    )
  },
  // Idempotently inject math font CSS link and layout rules into current document
  mathFontEnsure = (css_url = '', doc = globalThis.document) => {
    if (!doc) return false
    const { head } = doc,
      existing = head.querySelector('link[data-webc-math]')
    if (existing) {
      if (css_url && existing.getAttribute('href') !== css_url)
        existing.setAttribute('href', css_url)
      return false
    }
    if (head.querySelector('style[data-webc-math]')) return false
    const link = doc.createElement('link'),
      style = doc.createElement('style')
    link.setAttribute('rel', 'stylesheet')
    link.setAttribute('href', css_url || MATH_CSS_URL)
    link.setAttribute('data-webc-math', '1')
    style.setAttribute('data-webc-math', '1')
    style.textContent = MATH_CSS
    head.append(link, style)
    return true
  }

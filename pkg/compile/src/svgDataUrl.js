// Keep spaces and path separators compact inside a quoted CSS url().
const ESCAPE = /[%#<>?"\\]|[^\x20-\x7e]/gu

export default (source) => {
  let svg = source.trim()
  // Compact plain geometry only. Preserve mixed quotes, text and CDATA.
  if (!/'|<!|<text\b|>\s*[^<\s]/.test(svg)) {
    svg = svg.replaceAll('"', "'").replace(/>\s+</g, '><')
  }
  return 'data:image/svg+xml,' + svg.replace(ESCAPE, encodeURIComponent)
}

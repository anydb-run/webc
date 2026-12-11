import { TIP_SVG_PATH, TIP_WEBP } from './const.js'

const DECODER = new TextDecoder(),
  // Wrap UTF-8 inner SVG markup into a standalone 1024x1024 SVG string
  tipSvg = (data) =>
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">' +
    DECODER.decode(data) +
    '</svg>'

// Convert a decoded [tip_fmt, data] hint payload to a displayable URI (data URI or Blob URL)
export const tipUri = (tip_fmt, data) => {
  if (tip_fmt === TIP_SVG_PATH) {
    return (
      'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(tipSvg(data))
    )
  }
  if (tip_fmt === TIP_WEBP) {
    return URL.createObjectURL(new Blob([data], { type: 'image/webp' }))
  }
  return ''
}

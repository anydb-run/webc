import upload from '@i18n.site/s3up/upload.js'
import uploadExt from '@i18n.site/s3up/uploadExt.js'

const extClean = (ext) => (ext?.startsWith('.') ? ext.slice(1) : ext)

export default (code, default_ext, suffix, up = upload, up_ext = uploadExt) => {
  const buf = Buffer.from(code)
  if (!suffix) return up(buf, default_ext)
  return up_ext(buf, extClean(suffix) || default_ext)
}

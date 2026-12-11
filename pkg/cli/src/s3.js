import upload from '@i18n.site/s3up/upload.js'
import uploadExt from '@i18n.site/s3up/uploadExt.js'

const KIND_EXT_LI = ['', 'js', 'css', 'json', 'woff2', 'svg', 'png', 'bin']

// Route S3 upload to suffixed or bare content-hash key based on configured suffix
export const s3EmitMake =
  (up = upload, up_ext = uploadExt) =>
  (buf, kind, ext) => {
    const bytes = typeof buf === 'string' ? Buffer.from(buf) : buf
    if (!ext) return up(bytes, KIND_EXT_LI[kind] || 'bin')
    const clean = ext.startsWith('.') ? ext.slice(1) : ext
    return up_ext(bytes, clean || KIND_EXT_LI[kind] || 'bin')
  }

export default (code, default_ext, suffix, up = upload, up_ext = uploadExt) => {
  const buf = Buffer.from(code)
  if (!suffix) return up(buf, default_ext)
  const ext = suffix.startsWith('.') ? suffix.slice(1) : suffix
  return up_ext(buf, ext || default_ext)
}

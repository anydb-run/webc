import upload from '@i18n.site/s3up/upload.js'
import uploadExt from '@i18n.site/s3up/uploadExt.js'
import { isStr } from '@webc.site/compile/type.js'

const KIND_EXT_LI = ['', 'js', 'css', 'json', 'woff2', 'svg', 'png', 'bin'],
  extClean = (ext) => (ext?.startsWith('.') ? ext.slice(1) : ext)

// Route S3 upload to suffixed or bare content-hash key based on configured suffix
export const s3EmitMake =
  (up = upload, up_ext = uploadExt) =>
  (buf, kind, ext) => {
    const bytes = isStr(buf) ? Buffer.from(buf) : buf,
      kind_ext = KIND_EXT_LI[kind] || 'bin'
    if (!ext) return up(bytes, kind_ext)
    return up_ext(bytes, extClean(ext) || kind_ext)
  }

export default (code, default_ext, suffix, up = upload, up_ext = uploadExt) => {
  const buf = Buffer.from(code)
  if (!suffix) return up(buf, default_ext)
  return up_ext(buf, extClean(suffix) || default_ext)
}

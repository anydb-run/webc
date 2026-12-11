import siteBuild from '@webc.site/site/build.js'
import siteDevCmd from '@webc.site/site/dev.js'
import { s3EmitMake } from '../s3.js'
import dlCmd from './dl.js'
import pubCmd from './pub.js'
import tranCmd from './tran.js'

// Start SSG + Islands showcase site dev server
export const siteDev = (opts = {}) => siteDevCmd(opts)

// Build standalone static site via @webc.site/site
export default (opts = {}) => {
  const { s3 = false, emit = null, cdn_prefix, ...rest } = opts
  return siteBuild({
    ...rest,
    emit: emit || (s3 ? s3EmitMake() : null),
    cdn_prefix: cdn_prefix !== undefined ? cdn_prefix : s3 ? '' : undefined,
    dlCmd,
    pubCmd,
    tranCmd
  })
}

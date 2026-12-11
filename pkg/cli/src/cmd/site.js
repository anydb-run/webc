import siteBuild from '@webc.site/site/build.js'
import siteDevCmd from '@webc.site/site/dev.js'
import s3Upload from '../s3.js'
import dlCmd from './dl.js'
import pubCmd from './pub.js'
import tranCmd from './tran.js'

// Start SSG + Islands showcase site dev server
export const siteDev = (opts = {}) => siteDevCmd(opts)

// Build standalone static site via @webc.site/site
export default (opts = {}) =>
  siteBuild({
    ...opts,
    s3Upload,
    dlCmd,
    pubCmd,
    tranCmd
  })

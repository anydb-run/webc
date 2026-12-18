import { init, langFetch } from './_.js'

// Share the site's language header and HTTP transport with RPC.
export default (url) => [langFetch, init(url)]

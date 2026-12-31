import shareRequest from '@webc.site/ui/rx/request.js'
import { jsonFetch, sideData } from './common.js'

// The reader owns both the result cache and its in-flight requests.
export default () => {
  const cache = new Map(),
    read = shareRequest(async (url, signal) => {
      const data = sideData(await jsonFetch(url, signal))
      signal.throwIfAborted()
      if (data) cache.set(url, data)
      return data
    }),
    load = async (url, signal) => {
      signal?.throwIfAborted()
      return cache.get(url) ?? read(url, signal)
    }
  return [load, (url) => cache.get(url)]
}

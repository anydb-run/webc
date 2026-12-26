import shareRequest from '@webc.site/ui/rx/request.js'
import { jsonFetch, sideData } from './common.js'

// Only immutable, content-addressed side data can outlive the navigation.
export default () => {
  const cache = new Map(),
    read = shareRequest(async (url, signal) => {
      const data = sideData(await jsonFetch(url, signal))
      signal.throwIfAborted()
      if (data) cache.set(url, data)
      return data
    })
  return async (url, signal) => {
    signal.throwIfAborted()
    return cache.get(url) ?? read(url, signal)
  }
}

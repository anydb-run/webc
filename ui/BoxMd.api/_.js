import { langFetch, netRead } from '../net/_.js'

export default (url) => async (lang, signal) => {
  const path = url.replaceAll('$LANG', lang),
    res = await langFetch(path, { signal })
  if (!res.ok) throw res
  return [path, await netRead(res, res.text(), signal)]
}

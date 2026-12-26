import { rssBuild, rssPathOf } from '../rss.js'
import { ASSET_MD } from '../asset.js'
import { PFX_ASSET } from '../const.js'
import { absUrl, mdPathOf, llmPathOf, urlJoin } from '../url.js'
import { llmIndex } from './llm.js'

// Resolve the published address once, before page data is serialized.
export const markdownPublish = (conf, emit) => {
  if (conf.mode === 's3') {
    const prefix = conf.cdn_pfx_li[PFX_ASSET]
    return async (lang, out, text) => {
      const key = await emit(text, ASSET_MD),
        url = new URL(urlJoin(prefix, key), conf.url)
      if (!url.pathname.endsWith('.md'))
        throw new Error(
          'Expected .md asset for ' + lang + '/' + out + ': ' + key
        )
      return [prefix.startsWith('/') ? url.pathname : url.href, null]
    }
  }
  return (lang, out, text) => {
    const path = mdPathOf(lang, out)
    return [absUrl(conf.url, path), [path, text]]
  }
}

// Only published translations enter the language's feeds and text index.
export default function* contentFile(conf, lang, dict, doc_li) {
  const feed = new Map()
  for (const doc of doc_li) {
    if (doc.md_file) yield doc.md_file
    if (!doc.rss) continue
    if (!feed.has(doc.rss)) feed.set(doc.rss, [])
    feed.get(doc.rss).push(doc)
  }
  yield [llmPathOf(lang), llmIndex(conf, lang, dict, doc_li)]
  for (const [channel, item_li] of feed) {
    yield [rssPathOf(lang, channel), rssBuild({ conf, lang, channel, item_li })]
  }
}

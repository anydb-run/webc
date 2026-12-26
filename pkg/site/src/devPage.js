import { extname } from 'node:path'
import cachedLoad from '@webc.site/compile/cache.js'
import { DEV_DATA_PREFIX, MIME_MAP } from './const.js'
import { notFoundHtml, redirectMake } from './redirect.js'
import { PB_PAGE, siteRenderer } from './render.js'
import { VIEW_UI } from './proto.js'
import { routeScan } from './route.js'
import { llmRoot } from './seo/llm.js'
import { sitemapFile } from './seo/sitemap.js'
import { llmPathOf, outNorm } from './url.js'

const devRouteParse = (pathname, lang_set, page_by_out) => {
  const seg_li = pathname.split('/').filter(Boolean),
    lang = lang_set.has(seg_li[0]) ? seg_li.shift() : ''
  return [lang, page_by_out.get(outNorm(seg_li.join('/')))]
}

// Bind routes, renderer and caches together so a reload swaps them atomically.
export default async (conf, history_map, appAssets) => {
  const route = routeScan(conf),
    { lang_li, page_li } = route,
    lang_set = new Set(lang_li),
    page_by_out = new Map(page_li.map((page) => [page.out, page])),
    [[sideBuild, pageBuild], [pageHtml, notFoundPageHtml, contentBuild]] =
      await siteRenderer(conf, route, history_map),
    redirectHtml = await redirectMake(conf),
    content_cache = new Map(),
    sitemap_cache = new Map(),
    contentRead = async (lang) => {
      const built_li = []
      for (const page of page_li)
        if (!page.draft && page.source && page.source.text.has(lang))
          built_li.push(await pageBuild(page, lang))
      return new Map(await contentBuild(lang, built_li))
    },
    indexGet = async (path) => {
      if (path === llmPathOf('')) return llmRoot(conf, lang_li)
      if (path === '/sitemap.xml' || path.endsWith('.xml.gz')) {
        if (!sitemap_cache.size)
          for (const [key, data] of sitemapFile(
            conf,
            lang_li,
            page_li.filter((p) => !p.draft),
            history_map
          ))
            sitemap_cache.set(key, data)
        return sitemap_cache.get(path)
      }
      if (
        path.endsWith('.md') ||
        path.endsWith('/rss.xml') ||
        path.endsWith('/llms.txt')
      ) {
        const lang = path.split('/')[1]
        if (lang_set.has(lang))
          return (await cachedLoad(content_cache, lang, contentRead)).get(path)
      }
    },
    // Live JSON: /_d/<lang>/_<side_id> and /_d/<lang>/<out>.
    dataGet = async (rest) => {
      const slash = rest.indexOf('/'),
        lang = rest.slice(0, slash)
      if (slash <= 0 || !lang_set.has(lang)) return
      const sub = rest.slice(slash + 1)
      if (sub.startsWith('_')) return sideBuild(lang, Number(sub.slice(1)))
      const page = page_by_out.get(outNorm(sub))
      if (
        !page ||
        (page.source && !page.source.text.has(lang) && page.boot[0] !== VIEW_UI)
      )
        return
      const built = await pageBuild(page, lang)
      return built[PB_PAGE]
    },
    serve = async (pathname, res, next) => {
      if (pathname.startsWith(DEV_DATA_PREFIX)) {
        const data = await dataGet(pathname.slice(DEV_DATA_PREFIX.length))
        if (data === undefined) res.statusCode = 404
        res.setHeader('Content-Type', MIME_MAP['.json'])
        res.end(data === undefined ? 'null' : JSON.stringify(data))
        return
      }

      const data = await indexGet(pathname)
      if (data !== undefined) {
        res.setHeader('Content-Type', MIME_MAP[extname(pathname)])
        res.end(data)
        return
      }

      const [lang, page] = devRouteParse(pathname, lang_set, page_by_out)
      if (!page && !lang && extname(pathname) && !pathname.endsWith('.html'))
        return next()

      res.setHeader('Content-Type', MIME_MAP['.html'])
      if (
        !page ||
        (lang &&
          page.source &&
          !page.source.text.has(lang) &&
          page.boot[0] !== VIEW_UI)
      ) {
        res.statusCode = 404
        res.end(
          conf.not_found_view
            ? await notFoundPageHtml(await appAssets())
            : notFoundHtml(conf)
        )
        return
      }
      if (!lang) {
        res.end(redirectHtml(lang_li, page.out))
        return
      }
      const built = await pageBuild(page, lang),
        html = await pageHtml(built, lang, page, await appAssets())
      res.end(html)
    }
  return [route, serve]
}

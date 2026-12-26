import { join } from 'node:path'
import { writeFile } from 'node:fs/promises'
import write from '@3-/write'
import { MIME_MAP } from './const.js'
import { notFoundHtml, redirectMake } from './redirect.js'
import { pageKey, put } from './s3.js'
import { llmRoot } from './seo/llm.js'
import { sitemapFile } from './seo/sitemap.js'
import { fileOf, llmPathOf, stubFileOf } from './url.js'

const target = async (conf, pages) => {
  if (conf.mode === 's3') {
    const { minify } = await import('@minify-html/node')
    return [
      pageKey,
      (path, data) => put(pages, path, data),
      (path, html) =>
        put(pages, path, minify(Buffer.from(html), {}), MIME_MAP['.html'])
    ]
  }
  const save = (path, data) => write(join(conf.out_dir, path), data)
  return [
    (lang, out) => (lang ? fileOf(lang, out) : stubFileOf(out)),
    (path, data) =>
      path.endsWith('.gz')
        ? writeFile(join(conf.out_dir, path), data)
        : save(path, data),
    save
  ]
}

export default async (conf, route, history_map, pages, renderer) => {
  const { lang_li, page_li } = route,
    [pageHtml, notFoundPageHtml, contentBuild] = renderer,
    [keyOf, save, htmlWrite] = await target(conf, pages),
    languageWrite = async (lang, built_li, assets) => {
      for (const [idx, built] of built_li.entries()) {
        const page = page_li[idx]
        htmlWrite(
          keyOf(lang, page.out),
          await pageHtml(built, lang, page, assets)
        )
      }
      for (const [path, text] of await contentBuild(lang, built_li))
        save(path, text)
    },
    indexWrite = async (title_li, assets) => {
      const redirect = await redirectMake(conf)
      for (const [idx, { out }] of page_li.entries())
        htmlWrite(keyOf('', out), redirect(lang_li, out, title_li[idx]))
      htmlWrite(
        '404.html',
        conf.not_found_view
          ? await notFoundPageHtml(assets)
          : notFoundHtml(conf)
      )
      save(llmPathOf(''), llmRoot(conf, lang_li))
      for (const [path, data] of sitemapFile(
        conf,
        lang_li,
        page_li,
        history_map
      ))
        await save(path, data)
    }
  return [languageWrite, indexWrite]
}

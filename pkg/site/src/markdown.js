import { dirname, join, relative, resolve } from 'node:path'
import { isDir, isPathIn, posNorm } from '@webc.site/compile/fs.js'
import {
  isRelUrl,
  splitQueryHash,
  urlResolve
} from '../../../ui/markdown/url.js'
import { absHrefOf, absUrl, hrefOf, mdPathOf } from './url.js'

// Resolve source paths once per language, including component directory links.
export const sourceIndex = (ui_root, lang, page_li) => {
    const map = new Map()
    for (const page of page_li) {
      if (page.source) {
        map.set(page.source.abs_file, page)
        map.set(page.langFile(lang), page)
      }
      if (page.out === 'ui' || page.out.startsWith('ui/'))
        map.set(join(ui_root, page.out.slice(3)), page)
    }
    return map
  },
  hrefResolver = (conf, page, lang, file, index) => {
    const base = dirname(file),
      canonical = absHrefOf(conf.url, lang, page.out),
      href_base = page.href_base || conf.md.href_base,
      dir_base = page.dir_base || conf.md.dir_base || href_base,
      img_base = page.img_base || conf.md.img_base || href_base
    return (raw, image, markdown = false) => {
      if (markdown && raw.startsWith('/') && !raw.startsWith('//'))
        return new URL(raw, conf.url).href
      if (!isRelUrl(raw)) return raw
      const [path, tail] = splitQueryHash(raw)
      if (!path) return markdown ? new URL(raw, canonical).href : raw
      const target = resolve(base, path)
      if (!image) {
        const dest = index.get(target) || index.get(join(target, 'README.md'))
        if (dest) {
          if (!markdown) return hrefOf(lang, dest.out) + tail
          // Linking to canonical pages keeps cyclic references independent of asset hashes.
          const href =
            dest.source && conf.mode !== 's3'
              ? mdPathOf(lang, dest.out)
              : hrefOf(lang, dest.out)
          return absUrl(conf.url, href) + tail
        }
      }
      const dir = !image && (path.endsWith('/') || isDir(target)),
        prefix = image ? img_base : dir ? dir_base : href_base,
        rel =
          prefix && isPathIn(conf.cwd, target)
            ? posNorm(relative(conf.cwd, target)) + (dir ? '/' : '') + tail
            : raw,
        url = urlResolve(prefix, rel)
      return markdown && !url.startsWith('//')
        ? new URL(url, canonical).href
        : url
    }
  }

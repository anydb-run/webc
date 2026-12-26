import { readFile } from 'node:fs/promises'
import { extname, relative } from 'node:path'
import { walkFiles } from '@webc.site/compile/scan.js'
import { posNorm } from '@webc.site/compile/fs.js'
import { isStr } from '@webc.site/compile/type.js'
import svgShare from '@webc.site/compile/svgShare.js'
import { ASSET_JS, ASSET_CSS, ASSET_BIN, ASSET_EXT_LI } from './asset.js'
import { urlJoin } from './url.js'

const BUILD_SUFFIX = /\.__webc_hash__\.(?:js|css|woff2|svg|png)/g,
  prefixStrip = (url, prefix) => {
    const key = url.startsWith(prefix) ? url.slice(prefix.length) : url
    return key.replace(/^\/+/, '')
  },
  stemOf = (name) => name.slice(0, name.length - extname(name).length),
  // Both virtual modules and disk bundles carry the type through the last extension.
  sources = (bundle, first_css) => {
    const data_map = new Map(),
      css_map = new Map()
    for (const name of [...bundle.keys()].sort()) {
      if (name === 'manifest.json' || name.endsWith('.map')) continue
      const buf = bundle.get(name),
        ext = extname(name),
        idx = ext === '.mjs' ? ASSET_JS : ASSET_EXT_LI.indexOf(ext),
        kind = idx > 0 ? idx : ASSET_BIN,
        source =
          kind === ASSET_JS || kind === ASSET_CSS
            ? buf.toString().replace(BUILD_SUFFIX, '')
            : buf
      data_map.set(name, [kind, source])
      if (kind === ASSET_CSS) css_map.set(name, source)
    }
    let shared = ''
    svgShare(css_map, (_, definition) => {
      shared += definition
    })
    for (const [name, css] of css_map)
      data_map.set(name, [ASSET_CSS, name === first_css ? css + shared : css])
    return [data_map, shared]
  },
  references = (data_map) => {
    const ref_map = new Map()
    for (const name of data_map.keys()) {
      const file = name.replace(BUILD_SUFFIX, ''),
        stem = stemOf(file)
      ref_map.set(file, name)
      if (stem.length >= 8) ref_map.set(stem, name)
    }
    const pattern = [...ref_map.keys()]
      .sort((a, b) => b.length - a.length)
      .map(RegExp.escape)
      .join('|')
    return [
      ref_map,
      new RegExp('(?<![\\w-])(?:' + pattern + ')(?![\\w-])', 'g')
    ]
  },
  levels = (data_map, ref_map, ref_re) => {
    // Validate the whole graph before handing any chunk to the uploader.
    const visiting = new Set(),
      level_map = new Map(),
      level_li = [],
      visit = (name) => {
        if (level_map.has(name)) return level_map.get(name)
        if (visiting.has(name)) {
          throw new Error(
            'Circular asset reference: ' + [...visiting, name].join(' -> ')
          )
        }
        visiting.add(name)
        let level = 0
        const [, source] = data_map.get(name)
        if (isStr(source))
          for (const [token] of source.matchAll(ref_re))
            level = Math.max(level, visit(ref_map.get(token)) + 1)
        visiting.delete(name)
        level_map.set(name, level)
        level_li[level] ??= []
        level_li[level].push(name)
        return level
      }
    for (const name of data_map.keys()) visit(name)
    return level_li
  }

export const bundleRead = async (dir) => {
    const bundle = new Map()
    await Promise.all(
      walkFiles(dir).map(async (file) => {
        if (!file.endsWith('.map'))
          bundle.set(posNorm(relative(dir, file)), await readFile(file))
      })
    )
    return bundle
  },
  bundleEmit = async (bundle, { js = [], css = [] }, emit, prefix = '/') => {
    const strip = (url) => prefixStrip(url, prefix),
      [data_map, shared] = sources(bundle, css.length ? strip(css[0]) : ''),
      [ref_map, ref_re] = references(data_map),
      key_map = new Map(),
      replace = (token) => {
        const name = ref_map.get(token),
          key = strip(key_map.get(name))
        return token === name.replace(BUILD_SUFFIX, '') ? key : stemOf(key)
      },
      url = (name) => urlJoin(prefix, key_map.get(strip(name)))
    for (const name_li of levels(data_map, ref_map, ref_re))
      await Promise.all(
        name_li.map(async (name) => {
          const [kind, source] = data_map.get(name),
            data = isStr(source) ? source.replace(ref_re, replace) : source
          key_map.set(name, await emit(data, kind))
        })
      )
    const css_li = css.map(url)
    if (shared && !css.length)
      css_li.push(urlJoin(prefix, await emit(shared, ASSET_CSS)))
    return [js.map(url), css_li, key_map]
  }

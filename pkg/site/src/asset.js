import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { extname, join, relative } from 'node:path'
import write from '@3-/write'
import { jsParse } from '@webc.site/compile/ast.js'
import { posNorm } from '@webc.site/compile/fs.js'
import { isBuf, isStr } from '@webc.site/compile/type.js'
import { walkFiles } from '@webc.site/compile/scan.js'
import svgShare from '@webc.site/compile/svgShare.js'
import { urlJoin as assetUrl } from './url.js'

// Keep real extensions through Rsbuild's type-specific minimizers. Only remove
// our reserved suffixes from the runtime filename table, never a generic '.js'.
const BUILD_SUFFIX = /\.__webc_hash__\.(?:js|css|woff2|svg|png)/g,
  HASH_LEN = 12,
  // A NUL separates the MIME header from arbitrary asset bytes.
  assetHash = (mime, buf) =>
    createHash('sha3-256')
      .update(mime + '\0')
      .update(buf)
      .digest('base64url')
      .slice(0, HASH_LEN),
  prefixStrip = (url, prefix) => {
    let s = String(url || '')
    if (prefix && s.startsWith(prefix)) s = s.slice(prefix.length)
    return s.replace(/^\/+/, '')
  }

// Numeric asset kind constants and lookup tables
export const ASSET_JS = 1,
  ASSET_CSS = 2,
  ASSET_JSON = 3,
  ASSET_FONT = 4,
  ASSET_SVG = 5,
  ASSET_PNG = 6,
  ASSET_BIN = 7,
  ASSET_MIME_LI = [
    '',
    'text/javascript; charset=utf-8',
    'text/css; charset=utf-8',
    'application/json; charset=utf-8',
    'font/woff2',
    'image/svg+xml',
    'image/png',
    'application/octet-stream'
  ],
  ASSET_EXT_LI = ['', '.js', '.css', '.json', '.woff2', '.svg', '.png', ''],
  ASSET_NAME_LI = ['', 'js', 'css', 'json', 'woff2', 'svg', 'png', 'bin'],
  EMIT_FN = 0,
  EMIT_STATS = 1,
  // Normalize suffix string ('' for extensionless, or leading dot)
  suffixNorm = (val) => {
    if (!val) return ''
    return val.startsWith('.') ? val : '.' + val
  },
  extResolve = (kind, suffix = {}) =>
    suffixNorm(suffix[ASSET_NAME_LI[kind]] ?? suffix.all ?? ASSET_EXT_LI[kind]),
  bundleExt = (kind, suffix) =>
    extResolve(kind, suffix) || '.__webc_hash__' + ASSET_EXT_LI[kind],
  // Classify numeric ASSET_* kind from filename extension
  kindByFile = (file_path) => {
    const ext = extname(file_path).toLowerCase()
    if (ext === '.js' || ext === '.mjs') return ASSET_JS
    if (ext === '.css') return ASSET_CSS
    if (ext === '.json') return ASSET_JSON
    if (ext === '.woff2') return ASSET_FONT
    if (ext === '.svg') return ASSET_SVG
    if (ext === '.png') return ASSET_PNG
    return ASSET_BIN
  },
  // Classify numeric ASSET_* kind from extension or content magic bytes / AST parse
  kindSniff = (buf, file_path = '') => {
    const by_ext = kindByFile(file_path)
    if (by_ext !== ASSET_BIN) return by_ext
    if (buf.length >= 4) {
      if (
        buf[0] === 0x77 &&
        buf[1] === 0x4f &&
        buf[2] === 0x46 &&
        buf[3] === 0x32
      ) {
        return ASSET_FONT
      }
      if (
        buf[0] === 0x89 &&
        buf[1] === 0x50 &&
        buf[2] === 0x4e &&
        buf[3] === 0x47
      ) {
        return ASSET_PNG
      }
    }
    const txt = buf.toString('utf8').trimStart()
    if (
      txt.startsWith('<svg') ||
      (txt.startsWith('<?xml') && txt.includes('<svg'))
    ) {
      return ASSET_SVG
    }
    try {
      jsParse(txt, 'chunk.js')
      return ASSET_JS
    } catch {
      return ASSET_CSS
    }
  },
  // Preserve the public asset.js export for existing build scripts.
  urlJoin = assetUrl,
  // Default local flat-hash disk emitter; optionally records [name, kind] for extensionless preview MIME lookup
  diskEmitMake = (out_dir, mime_li = null) => {
    const written_set = new Set()
    return (buf, kind, ext, hash_key) => {
      const name = hash_key + ext
      if (!written_set.has(name)) {
        written_set.add(name)
        write(join(out_dir, name), buf)
        if (mime_li) mime_li.push([name, kind])
      }
      return name
    }
  },
  // Wrap any emitter with content-hash deduplication and bounded concurrency pool
  emitPoolMake = (rawEmit, suffix, concurrency = 16) => {
    const cache_map = new Map(),
      queue_li = []
    let active = 0,
      emit_cnt = 0,
      dedup_cnt = 0

    const runOne = async (run, resolve, reject) => {
        try {
          resolve(await run())
        } catch (err) {
          reject(err)
        } finally {
          --active
          pump()
        }
      },
      pump = () => {
        while (active < concurrency && queue_li.length > 0) {
          const [run, resolve, reject] = queue_li.shift()
          ++active
          void runOne(run, resolve, reject)
        }
      },
      schedule = (run) =>
        new Promise((resolve, reject) => {
          queue_li.push([run, resolve, reject])
          pump()
        }),
      emit = (input, kind) => {
        const buf = isBuf(input) ? input : Buffer.from(input),
          ext = extResolve(kind, suffix),
          hash_key = assetHash(ASSET_MIME_LI[kind], buf),
          dedup_key = hash_key + ext,
          hit = cache_map.get(dedup_key)
        if (hit) {
          ++dedup_cnt
          return hit
        }
        const task = schedule(async () => {
          const key = await rawEmit(buf, kind, ext, hash_key)
          ++emit_cnt
          return key
        })
        cache_map.set(dedup_key, task)
        return task
      }

    return [emit, () => [emit_cnt, dedup_cnt]]
  },
  // Emit Rsbuild flat bundle directory in leaf-to-root order, remapping chunk refs if uploader re-hashes keys
  bundleEmit = async (
    bundle_dir,
    manifest_obj,
    emit,
    entry_name = 'app',
    asset_prefix = '/'
  ) => {
    const file_li = walkFiles(bundle_dir)
        .map((abs) => posNorm(relative(bundle_dir, abs)))
        .filter((rel) => rel !== 'manifest.json' && !rel.endsWith('.map')),
      entry = manifest_obj.entries[entry_name],
      strip = (url) => prefixStrip(url, asset_prefix),
      initial_li = [
        ...(entry.initial.js ?? []),
        ...(entry.initial.css ?? [])
      ].map(strip),
      stemOf = (name) => name.slice(0, name.length - extname(name).length),
      ref_map = new Map(file_li.map((name) => [name, name])),
      data_map = new Map(),
      dep_map = new Map(),
      rel_to_key = new Map()

    // Rspack's runtime also stores bare chunk stems and appends the suffix at runtime.
    for (const name of file_li) {
      const stem = stemOf(name.replace(BUILD_SUFFIX, ''))
      if (stem.length >= 8 && !ref_map.has(stem)) ref_map.set(stem, name)
    }
    const pattern = [...ref_map.keys()]
        .toSorted((a, b) => b.length - a.length)
        .map(RegExp.escape)
        .join('|'),
      ref_re = new RegExp('(?<![\\w-])(?:' + pattern + ')(?![\\w-])', 'g')

    await Promise.all(
      file_li.map(async (name) => {
        const buf = await readFile(join(bundle_dir, name)),
          kind = kindSniff(buf, name),
          source =
            kind === ASSET_JS || kind === ASSET_CSS
              ? buf.toString().replace(BUILD_SUFFIX, '')
              : buf,
          dep_set = new Set()
        data_map.set(name, [kind, source])
        dep_map.set(name, dep_set)
      })
    )

    // The initial sheet is loaded on every route, including lazy views.
    const css_map = new Map(),
      initial_css = initial_li.find(
        (name) => data_map.get(name)[0] === ASSET_CSS
      )
    for (const name of file_li.toSorted()) {
      const [kind, source] = data_map.get(name)
      if (kind === ASSET_CSS) css_map.set(name, source)
    }
    let shared = ''
    svgShare(css_map, (_, definition) => {
      shared += definition
    })
    for (const [name, css] of css_map) {
      data_map.set(name, [
        ASSET_CSS,
        css + (name === initial_css ? shared : '')
      ])
    }
    for (const [name, [, source]] of data_map) {
      if (!isStr(source)) continue
      for (const [token] of source.matchAll(ref_re))
        dep_map.get(name).add(ref_map.get(token))
    }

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
        for (const dep of dep_map.get(name))
          level = Math.max(level, visit(dep) + 1)
        visiting.delete(name)
        level_map.set(name, level)
        level_li[level] ??= []
        level_li[level].push(name)
        return level
      },
      replace = (token) => {
        const name = ref_map.get(token),
          key = strip(rel_to_key.get(name))
        return name === token ? key : stemOf(key)
      }
    file_li.forEach(visit)
    for (const name_li of level_li) {
      await Promise.all(
        name_li.map(async (name) => {
          const [kind, source] = data_map.get(name),
            data = isStr(source) ? source.replace(ref_re, replace) : source
          rel_to_key.set(name, await emit(data, kind))
        })
      )
    }

    // Legacy extensionless manifests may list CSS under initial.js.
    const urlsFor = (kind) =>
      initial_li
        .filter((name) => data_map.get(name)[0] === kind)
        .map((name) => urlJoin(asset_prefix, rel_to_key.get(name)))
    const css_li = urlsFor(ASSET_CSS)
    if (shared && !initial_css)
      css_li.push(urlJoin(asset_prefix, await emit(shared, ASSET_CSS)))
    return [urlsFor(ASSET_JS), css_li, rel_to_key]
  }

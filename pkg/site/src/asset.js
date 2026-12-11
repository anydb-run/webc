import { readFileSync } from 'node:fs'
import { extname, join, relative } from 'node:path'
import write from '@3-/write'
import { jsParse } from '@webc.site/compile/ast.js'
import { posNorm, sha } from '@webc.site/compile/fs.js'
import { walkFiles } from '@webc.site/compile/scan.js'

const stripPrefix = (url, prefix) => {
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
  // Resolve output suffix for a given numeric ASSET_* kind
  extResolve = (kind, suffix) => {
    if (suffix === undefined || suffix === null) return ASSET_EXT_LI[kind] || ''
    if (typeof suffix === 'string') return suffixNorm(suffix)
    if (Array.isArray(suffix)) {
      const hit = suffix.find(([k]) => k === kind)
      return hit ? suffixNorm(hit[1]) : ASSET_EXT_LI[kind] || ''
    }
    return ASSET_EXT_LI[kind] || ''
  },
  // Classify numeric ASSET_* kind from filename extension, or sniff content when extensionless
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
  kindSniff = (buf, file_path = '') => {
    const by_ext = kindByFile(file_path)
    if (by_ext !== ASSET_BIN) return by_ext
    if (buf.length >= 4) {
      // WOFF2 magic: "wOF2"
      if (
        buf[0] === 0x77 &&
        buf[1] === 0x4f &&
        buf[2] === 0x46 &&
        buf[3] === 0x32
      ) {
        return ASSET_FONT
      }
      // PNG magic: 89 50 4E 47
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
  // Join CDN prefix with returned key unless key is already an absolute or root URL
  urlJoin = (prefix, key) => {
    if (!key) return ''
    if (
      key.startsWith('http://') ||
      key.startsWith('https://') ||
      key.startsWith('/')
    ) {
      return key
    }
    if (!prefix) return key
    return (prefix.endsWith('/') ? prefix : prefix + '/') + key
  },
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
  emitPoolMake = (rawEmit, suffix = undefined, concurrency = 16) => {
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
      emit = (input, kind, forced_key = '') => {
        const buf =
            typeof input === 'string'
              ? Buffer.from(input, 'utf8')
              : Buffer.isBuffer(input)
                ? input
                : Buffer.from(input),
          ext = extResolve(kind, suffix),
          hash_key = forced_key || sha(buf),
          dedup_key = hash_key + ':' + kind + ':' + ext,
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
  // Emit Rsbuild flat bundle directory in leaf-to-root order, remapping internal chunk refs if uploader re-hashes keys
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
      init_obj = manifest_obj?.entries?.[entry_name]?.initial || {},
      init_all_li = [...(init_obj.css || []), ...(init_obj.js || [])].map((u) =>
        stripPrefix(u, asset_prefix)
      ),
      init_set = new Set(init_all_li),
      kind_map = new Map(),
      leaf_li = [],
      css_li = [],
      async_js_li = [],
      entry_js_li = []

    for (const rel of file_li) {
      const kind = kindSniff(readFileSync(join(bundle_dir, rel)), rel)
      kind_map.set(rel, kind)
      if (kind === ASSET_CSS) css_li.push([rel, ASSET_CSS])
      else if (kind === ASSET_JS && init_set.has(rel)) {
        entry_js_li.push([rel, ASSET_JS])
      } else if (kind === ASSET_JS) async_js_li.push([rel, ASSET_JS])
      else leaf_li.push([rel, kind])
    }

    const remap_li = [],
      rel_to_key = new Map(),
      rewriteText = (txt) => {
        let out = txt
        for (const [old_tok, new_tok] of remap_li) {
          if (old_tok && old_tok !== new_tok && out.includes(old_tok)) {
            out = out.replaceAll(old_tok, new_tok)
          }
        }
        return out
      },
      emitOne = async (rel, kind, is_text) => {
        const abs = join(bundle_dir, rel),
          raw_buf = readFileSync(abs),
          payload = is_text
            ? Buffer.from(rewriteText(raw_buf.toString('utf8')), 'utf8')
            : raw_buf,
          rel_ext = extname(rel),
          stem = rel_ext ? rel.slice(0, -rel_ext.length) : rel,
          use_stem = Buffer.compare(raw_buf, payload) === 0 ? stem : '',
          key = await emit(payload, kind, use_stem),
          rel_key = stripPrefix(key, asset_prefix),
          key_ext = extname(rel_key),
          new_stem = key_ext ? rel_key.slice(0, -key_ext.length) : rel_key
        rel_to_key.set(rel, key)
        if (rel_key !== rel) remap_li.push([rel, rel_key])
        if (stem && new_stem && stem !== new_stem && stem.length >= 8) {
          remap_li.push([stem, new_stem])
        }
      }

    // 1. Leaf assets (fonts, images, svg)
    await Promise.all(leaf_li.map(([rel, kind]) => emitOne(rel, kind, false)))
    // 2. CSS files (may reference fonts/images)
    await Promise.all(css_li.map(([rel, kind]) => emitOne(rel, kind, true)))
    // 3. Async JS chunks (may reference CSS/images/other chunks)
    for (const [rel, kind] of async_js_li.sort((a, b) =>
      a[0].localeCompare(b[0])
    )) {
      await emitOne(rel, kind, true)
    }
    // 4. Entry JS chunks (reference async chunks)
    for (const [rel, kind] of entry_js_li.sort((a, b) =>
      a[0].localeCompare(b[0])
    )) {
      await emitOne(rel, kind, true)
    }

    const out_js_li = [],
      out_css_li = []
    for (const rel of init_all_li) {
      const url = urlJoin(asset_prefix, rel_to_key.get(rel) ?? rel)
      if (kind_map.get(rel) === ASSET_CSS) out_css_li.push(url)
      else out_js_li.push(url)
    }

    return [out_js_li, out_css_li, rel_to_key]
  }

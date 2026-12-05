import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import {
  CDN_HOST_LI,
  DEFAULT_DEST,
  DEFAULT_PKG,
  ERR_CLI,
  ERR_COMP_NOT_FOUND
} from '../const.js'
import { cacheDump, cacheLoad } from '../lib/cache.js'
import { sha12 } from '../lib/css.js'

const HTTP_RE = /^https?:\/\//,
  // Parse specs: Comp, pkg/Comp, pkg@ver/Comp, @scope/pkg/Comp, @scope/pkg@ver/Comp
  specParse = (raw, fallback_pkg) => {
    if (!raw.includes('/')) {
      return { pkg: fallback_pkg, ver: '', comp: raw }
    }
    const part_li = raw.split('/'),
      pkg_end = raw.startsWith('@') ? 2 : 1,
      pkg_part = part_li.slice(0, pkg_end).join('/'),
      comp = part_li.slice(pkg_end).join('/')
    if (!comp) throw [ERR_CLI, 'invalid component specifier: ' + raw]
    const at_idx = pkg_part.lastIndexOf('@')
    if (at_idx > 0) {
      return {
        pkg: pkg_part.slice(0, at_idx),
        ver: pkg_part.slice(at_idx + 1),
        comp
      }
    }
    return { pkg: pkg_part, ver: '', comp }
  },
  // Parse direct URL pointing to <base>/dl/<Comp>/_.js, <base>/<Comp>.js, or root <base>
  urlParse = (raw_url, comp_override = '') => {
    if (comp_override) {
      const base = raw_url.endsWith('/') ? raw_url : raw_url + '/'
      return { base, comp: comp_override, ver: '' }
    }
    const dl_match = raw_url.match(/^(https?:\/\/.+\/)([^/]+)\/_\.js$/)
    if (dl_match) {
      return { base: dl_match[1], comp: dl_match[2], ver: '' }
    }
    const pub_match = raw_url.match(/^(https?:\/\/.+\/)([^/]+)\.js$/)
    if (pub_match) {
      return { base: pub_match[1] + 'dl/', comp: pub_match[2], ver: '' }
    }
    throw [ERR_CLI, 'cannot infer component name from URL: ' + raw_url]
  },
  cdnFetch = async (path, parseFn, fetchFn, cdn_li) => {
    for (const host of cdn_li) {
      const url = 'https://' + host + path
      try {
        const res = await fetchFn(url)
        if (res.ok) return await parseFn(res, host)
      } catch {}
    }
    return null
  },
  urlSource = (base, ver, fetchFn) => ({
    ver,
    readBuf: async (rel) => {
      const url = new URL(rel, base).href,
        res = await fetchFn(url)
      if (!res.ok) throw [ERR_COMP_NOT_FOUND, url]
      return Buffer.from(await res.arrayBuffer())
    }
  }),
  localSource = (dir) => {
    const dl_sub = join(dir, 'dl'),
      root = existsSync(join(dl_sub, 'manifest.json')) ? dl_sub : dir
    if (!existsSync(join(root, 'manifest.json'))) {
      throw [ERR_COMP_NOT_FOUND, join(root, 'manifest.json')]
    }
    return {
      ver: 'local',
      readBuf: async (rel) => {
        const full = join(root, rel)
        if (!existsSync(full)) throw [ERR_COMP_NOT_FOUND, full]
        return readFileSync(full)
      }
    }
  },
  openSource = async (raw, from, cwd, fetchFn, cdn_li) => {
    if (HTTP_RE.test(raw)) {
      const { base, comp, ver } = urlParse(raw)
      return { comp, src: urlSource(base, ver, fetchFn) }
    }
    if (HTTP_RE.test(from)) {
      const { base, comp, ver } = urlParse(from, raw)
      return { comp, src: urlSource(base, ver, fetchFn) }
    }
    const local_dir = resolve(cwd, from)
    if (existsSync(local_dir)) {
      return { comp: raw, src: localSource(local_dir) }
    }
    const { pkg, ver: spec_ver, comp } = specParse(raw, from)
    let ver = spec_ver,
      host = ''
    if (ver) {
      const meta = await cdnFetch(
        '/npm/' + pkg + '@' + ver + '/package.json',
        async (r, h) => [await r.json(), h],
        fetchFn,
        cdn_li
      )
      host = meta?.[1] ?? cdn_li[0]
    } else {
      const meta = await cdnFetch(
        '/npm/' + pkg + '/package.json',
        async (r, h) => [await r.json(), h],
        fetchFn,
        cdn_li
      )
      if (!meta?.[0]?.version) {
        throw [ERR_COMP_NOT_FOUND, pkg]
      }
      ver = meta[0].version
      host = meta[1]
    }
    return {
      comp,
      src: urlSource(
        'https://' + host + '/npm/' + pkg + '@' + ver + '/dl/',
        ver,
        fetchFn
      )
    }
  },
  normLangs = (lang_li = []) => {
    const out_li = []
    for (const item of lang_li) {
      for (const code of String(item).split(',')) {
        const trimmed = code.trim()
        if (trimmed && !out_li.includes(trimmed)) out_li.push(trimmed)
      }
    }
    return out_li
  }

// Download zero-npm Web ESM components + transitive deps into target directory
export default async ({
  comp_li,
  cwd = process.cwd(),
  from = DEFAULT_PKG,
  out = DEFAULT_DEST,
  lang_li = [],
  force = false,
  fetchFn = globalThis.fetch,
  cdn_li = CDN_HOST_LI
} = {}) => {
  if (!comp_li || comp_li.length === 0) {
    throw [ERR_CLI, 'missing component name']
  }

  const dest_dir = resolve(cwd, out),
    csv_path = join(dest_dir, 'cache.csv'),
    cache_map = await cacheLoad(csv_path),
    filter_lang_li = normLangs(lang_li),
    installed_set = new Set(),
    written_li = [],
    skipped_li = [],
    kept_li = [],
    target_li = await Promise.all(
      comp_li.map((raw) => openSource(raw, from, cwd, fetchFn, cdn_li))
    )

  for (const { comp: entry_comp, src } of target_li) {
    const manifest = JSON.parse(
      (await src.readBuf('manifest.json')).toString('utf8')
    )
    if (!manifest.comp?.[entry_comp]) {
      throw [ERR_COMP_NOT_FOUND, entry_comp]
    }

    const queue = [entry_comp],
      visited = new Set()
    while (queue.length > 0) {
      const cur = queue.shift()
      if (visited.has(cur)) continue
      const meta = manifest.comp[cur]
      if (!meta) throw [ERR_COMP_NOT_FOUND, cur]
      visited.add(cur)
      installed_set.add(cur)
      for (const dep of meta.deps ?? []) {
        if (!visited.has(dep)) queue.push(dep)
      }
    }

    const file_set = new Set()
    for (const comp of visited) {
      const meta = manifest.comp[comp]
      for (const f of meta.files ?? []) file_set.add(f)
      for (const c of meta.chunks ?? []) file_set.add(c)
      if (meta.i18n) {
        const want_li =
          filter_lang_li.length > 0
            ? [
                ...new Set([
                  meta.i18n.from,
                  ...meta.i18n.lang_li.filter((l) => filter_lang_li.includes(l))
                ])
              ]
            : meta.i18n.lang_li
        for (const lang of want_li) {
          if (meta.i18n.lang_li.includes(lang)) {
            file_set.add(comp + '/i18n/' + lang + '.js')
          }
        }
      }
    }

    for (const rel of [...file_set].sort()) {
      const dst_path = join(dest_dir, rel),
        src_hash = manifest.hash?.[rel] ?? ''

      if (existsSync(dst_path)) {
        const local_hash = sha12(readFileSync(dst_path)),
          [, rec_hash] = cache_map.get(rel) ?? []
        if (src_hash && local_hash === src_hash) {
          if (!rec_hash) cache_map.set(rel, [src.ver, local_hash])
          skipped_li.push(rel)
          continue
        }
        if (
          !force &&
          ((rec_hash && local_hash !== rec_hash) || (!rec_hash && !src_hash))
        ) {
          kept_li.push(rel)
          continue
        }
      }

      const buf = await src.readBuf(rel),
        got_hash = sha12(buf)
      if (src_hash && got_hash !== src_hash) {
        throw [ERR_CLI, 'hash mismatch for ' + rel]
      }
      mkdirSync(dirname(dst_path), { recursive: true })
      writeFileSync(dst_path, buf)
      cache_map.set(rel, [src.ver, got_hash])
      written_li.push(rel)
    }
  }

  cacheDump(csv_path, cache_map)
  return {
    comp_li: [...installed_set].sort(),
    written_li,
    skipped_li,
    kept_li,
    out_dir: dest_dir
  }
}

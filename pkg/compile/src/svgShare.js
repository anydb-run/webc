import { sha } from './fs.js'

// Match double-quoted, single-quoted, or unquoted SVG data URLs (including params & fragments).
const SVG_URL =
    /url\(\s*(?:"(data:image\/svg\+xml(?:;[^",]+)?,[^"]+)"|'(data:image\/svg\+xml(?:;[^',]+)?,[^']+)'|(data:image\/svg\+xml(?:;[^,)\s]+)?,[^)\s]+))\s*\)/gi,
  normUrl = (raw) => 'url("' + raw.replaceAll('"', '\\"') + '")'

// Keep single uses inline, local repetitions in their sheet, and emit
// deterministically sorted merged :root blocks so unrelated chunk hash shifts
// never churn the main CSS cache.
export default (css_map, share) => {
  const uses = new Map(),
    replacement = new Map()
  for (const [key, css] of css_map) {
    for (const match of css.matchAll(SVG_URL)) {
      const url = normUrl(match[1] ?? match[2] ?? match[3]),
        owners = uses.get(url)
      if (owners) owners.push(key)
      else uses.set(url, [key])
    }
  }
  const shared_li = [],
    local_map = new Map()
  for (const [url, owners] of uses) {
    if (owners.length === 1) continue
    const hash = sha(url),
      name = '--w_' + hash,
      decl = name + ':' + url,
      owner_set = new Set(owners)
    replacement.set(url, 'var(' + name + ')')
    if (owner_set.size > 1) shared_li.push([hash, decl, owner_set])
    else {
      const [key] = owners
      let li = local_map.get(key)
      if (!li) local_map.set(key, (li = []))
      li.push([hash, decl])
    }
  }
  if (!replacement.size) return
  shared_li.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
  for (const [hash, decl, owner_set] of shared_li) {
    share(hash, ':root{' + decl + '}', owner_set)
  }
  for (const [key, css] of css_map) {
    const local_li = local_map.get(key),
      tail = local_li
        ? ':root{' +
          local_li
            .sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
            .map(([, decl]) => decl)
            .join(';') +
          '}'
        : ''
    css_map.set(
      key,
      css.replace(SVG_URL, (full, d, s, u) => {
        const url = normUrl(d ?? s ?? u)
        return replacement.get(url) ?? full
      }) + tail
    )
  }
}

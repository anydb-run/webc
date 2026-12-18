import { sha } from './fs.js'

// Match the quoted URLs produced by svgDataUrl, including any external fragment.
const SVG_URL = /url\("data:image\/svg\+xml,[^"]+"\)/g

// Keep single uses inline, local repetitions in their sheet, and let the
// caller decide where definitions shared by multiple sheets are loaded.
export default (css_map, share) => {
  const uses = new Map(),
    replacement = new Map()
  for (const [key, css] of css_map) {
    for (const [url] of css.matchAll(SVG_URL)) {
      const owners = uses.get(url)
      if (owners) owners.push(key)
      else uses.set(url, [key])
    }
  }
  const local = new Map()
  for (const [url, owners] of uses) {
    if (owners.length === 1) continue
    const hash = sha(url),
      name = '--w_' + hash,
      definition = ':root{' + name + ':' + url + '}',
      owner_set = new Set(owners)
    replacement.set(url, 'var(' + name + ')')
    if (owner_set.size > 1) share(hash, definition, owner_set)
    else {
      const [key] = owners
      local.set(key, (local.get(key) ?? '') + definition)
    }
  }
  if (!replacement.size) return
  for (const [key, css] of css_map) {
    css_map.set(
      key,
      css.replace(SVG_URL, (url) => replacement.get(url) ?? url) +
        (local.get(key) ?? '')
    )
  }
}

import { likelyRegion } from '../country/_.js'
import region_li from '../country/dial.js'

export const PREFIX = 1,
  regionKey = ([iso, prefix]) => iso + prefix

// The first entry is the default for a shared code or a multi-code region.
const by_key = new Map(),
  by_iso = new Map(),
  by_prefix = new Map()
for (const row of region_li) {
  const [iso, prefix] = row
  by_key.set(regionKey(row), row)
  if (!by_iso.has(iso)) by_iso.set(iso, row)
  if (!by_prefix.has(prefix)) by_prefix.set(prefix, row)
}

export const regionByKey = (key) => by_key.get(key),
  regionByLang = (lang) => by_iso.get(likelyRegion(lang)) ?? by_iso.get('CN'),
  // Prefer a longer Caribbean prefix before resolving shared codes like +1.
  regionByPhone = (phone, selected) => {
    for (let len = Math.min(5, phone.length); len > 1; --len) {
      const code = phone.slice(0, len)
      if (code === selected[PREFIX]) return selected
      const match = by_prefix.get(code)
      if (match) return match
    }
  },
  compact = (value) => value.normalize('NFKC').replaceAll(/[\s()-]/g, ''),
  validLocal = (prefix, local) =>
    prefix.length + local.length <= 16 && /^\d*$/.test(local)

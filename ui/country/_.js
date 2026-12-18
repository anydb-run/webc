import dial_li from './dial.js'

// Additional M49 territories have no separate entry in the SMS dialing table.
// https://unstats.un.org/unsd/methodology/m49/overview/
const EXTRA = 'AQ AX BL BV CC CX EH GG GS HM IM IO JE MF SJ TF UM VA YT'

// Keep only the current locale and share its read-only options between fields.
export const localizedOptions = (build) => {
    let code, options
    return (lang) => {
      if (!options || code !== lang) {
        const item_li = build(lang)
        for (const item of item_li) {
          const [, , , aliases] = item
          Object.freeze(aliases)
          Object.freeze(item)
        }
        options = Object.freeze(item_li)
        code = lang
      }
      return options
    }
  },
  likelyRegion = (lang) => new Intl.Locale(lang || 'zh').maximize().region,
  regionNames = (lang) => {
    const name = new Intl.DisplayNames(lang, { type: 'region' }),
      short = new Intl.DisplayNames(lang, { type: 'region', style: 'short' }),
      english = new Intl.DisplayNames('en', { type: 'region' })
    return (iso) => [name.of(iso), [iso, short.of(iso), english.of(iso)]]
  },
  countryOptions = localizedOptions((lang) => {
    const names = regionNames(lang),
      by_iso = new Map(),
      compare = new Intl.Collator(lang).compare,
      add = (iso, prefix) => {
        if (!by_iso.has(iso)) by_iso.set(iso, names(iso))
        const [, aliases] = by_iso.get(iso)
        if (prefix) aliases.push(prefix, prefix.slice(1))
      }
    for (const [iso, prefix] of dial_li) add(iso, prefix)
    for (const iso of EXTRA.split(' ')) add(iso)
    return Array.from(by_iso, ([iso, [name, aliases]]) => [
      iso,
      name,
      '',
      aliases
    ]).sort((a, b) => compare(a[1], b[1]))
  })

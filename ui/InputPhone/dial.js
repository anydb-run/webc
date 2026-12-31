import { localizedOptions, regionNames } from '../country/_.js'
import dial_li from '../country/dial.js'
import { regionKey } from './number.js'

// Keep one option per dialing prefix even for countries with several codes.
export default localizedOptions((lang) => {
  const names = regionNames(lang)
  return dial_li.map((item) => {
    const [iso, prefix] = item,
      [name, aliases] = names(iso)
    return [regionKey(item), name, prefix, [prefix.slice(1), ...aliases]]
  })
})

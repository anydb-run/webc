import storeBind from '../storeBind/_.js'
import { PREFIX, regionByKey, regionKey, validLocal } from './number.js'

export const storageKey = (name) => 'webc:phone:' + name

// One record keeps a shared calling code and its exact region together.
export default (name, restore) => {
  const [write, un] = storeBind(storageKey(name), (raw) => {
      if (!raw) return restore('', null)
      const split = raw.indexOf(':')
      if (split < 0) return
      const region = regionByKey(raw.slice(0, split)),
        local = raw.slice(split + 1)
      if (region && validLocal(region[PREFIX], local)) restore(local, region)
    }),
    save = (region, local) => write(regionKey(region) + ':' + local)
  return [save, un]
}

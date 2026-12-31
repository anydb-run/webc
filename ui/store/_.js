// Read persisted string value safely from localStorage
export const storeRead = (key) => {
    if (!key) return ''
    try {
      return globalThis.localStorage?.getItem(key) || ''
    } catch {
      return ''
    }
  },
  // Write persisted string value safely to localStorage
  storeWrite = (key, val) => {
    if (!key) return false
    try {
      const store = globalThis.localStorage
      if (!store) return false
      store.setItem(key, val)
      return true
    } catch {
      // Access can be denied even while reading the storage property.
      return false
    }
  }

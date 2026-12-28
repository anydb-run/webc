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
    if (!key) return
    try {
      globalThis.localStorage?.setItem(key, val)
    } catch {}
  }

export let PAGE = null
export let PAGE_ID = 0
export let IN_RENDER = false

let flush_queued = false

export const pageInit = (page) => {
    PAGE = page
    PAGE_ID =
      typeof globalThis.__GetElementUniqueID === 'function'
        ? globalThis.__GetElementUniqueID(page)
        : 0
    return PAGE_ID
  },
  renderFlagSet = (flag) => {
    IN_RENDER = flag
  },
  flushNow = () => {
    flush_queued = false
    if (typeof globalThis.__FlushElementTree === 'function') {
      globalThis.__FlushElementTree(PAGE || undefined, {})
    }
  },
  microFlush = async () => {
    await Promise.resolve()
    flushNow()
  },
  flushSchedule = () => {
    if (IN_RENDER || flush_queued) return
    flush_queued = true
    void microFlush()
  }

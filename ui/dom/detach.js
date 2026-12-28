import { $hub, $un } from './_.js'

// Shared lazy MutationObserver that fires once when a connected element leaves the document.
const entry_set = /*#__PURE__*/ new Set()
let observer

const stopObserver = () => {
    if (!observer || entry_set.size) return
    observer.disconnect()
    observer = undefined
  },
  flush = (record_li) => {
    if (!entry_set.size) return
    let changed = false
    for (const rec of record_li) {
      if (rec.removedNodes.length || rec.addedNodes.length) {
        changed = true
        break
      }
    }
    if (!changed) return
    for (const entry of entry_set) {
      if (entry.el.isConnected) {
        entry.seen = true
      } else if (entry.seen && entry_set.delete(entry)) {
        stopObserver()
        entry.onRemove()
      }
    }
  },
  ensureObserver = () => {
    if (observer) return
    observer = new MutationObserver(flush)
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true
    })
  }

export const onDetach = (el, onRemove) => {
    if (
      !el ||
      typeof el.isConnected !== 'boolean' ||
      typeof MutationObserver !== 'function' ||
      typeof document === 'undefined' ||
      !document.documentElement
    )
      return () => {}
    const entry = { el, onRemove, seen: el.isConnected }
    entry_set.add(entry)
    ensureObserver()
    return () => {
      if (!entry_set.delete(entry)) return
      stopObserver()
    }
  },
  // Fire once on DOM removal or non-BFCache page unload.
  onLeave = (el, onRemove) => {
    let fired = false
    const fire = () => {
        if (fired) return
        fired = true
        un()
        onRemove()
      },
      un_li = [onDetach(el, fire)]
    if (typeof window !== 'undefined' && window?.addEventListener) {
      un_li.push(
        $hub(window, 'pagehide', (e) => {
          if (!e?.persisted) fire()
        })
      )
    }
    const un = $un(un_li)
    return un
  }

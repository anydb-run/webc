// Duplicate subscriptions share the same disposer until the callback is removed.
const listen = (onEmpty) => {
  const off_map = new Map()
  let snapshot
  const on = (fn) => {
      const current = off_map.get(fn)
      if (current) return current
      const off = () => {
        if (off_map.get(fn) !== off) return
        off_map.delete(fn)
        snapshot = undefined
        if (!off_map.size) onEmpty?.()
      }
      off_map.set(fn, off)
      snapshot = undefined
      return off
    },
    emit = (...args) => {
      // Keep this dispatch stable even if a callback subscribes or unsubscribes.
      snapshot ??= [...off_map.keys()]
      for (const fn of snapshot) fn(...args)
    }
  return [on, emit]
}

// Attach the source once per key and release it with the last subscription.
export const listenKey = (groups, key, attach) => {
  const current = groups.get(key)
  if (current) return current
  const pair = listen(() => {
      groups.delete(key)
      detach()
    }),
    detach = attach(pair[1])
  groups.set(key, pair)
  return pair
}

export default listen

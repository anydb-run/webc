import { $un } from '../dom/_.js'

const dropOf = (res) => {
  if (typeof res === 'function') return res
  if (typeof res?.destroy === 'function') return () => res.destroy()
  return null
}

// LIFO GPU resource scope with rollback guard and replaceable single-resource slots.
export default () => {
  let alive = true
  const un_li = [],
    clearAll = $un(un_li),
    dispose = () => {
      alive = false
      clearAll()
    },
    own = (res) => {
      const stop = dropOf(res)
      if (!stop) return res
      if (alive) un_li.push(stop)
      else stop()
      return res
    },
    slot = () => {
      let cur
      const clear = () => {
          const prev = cur
          cur = undefined
          dropOf(prev)?.()
        },
        set = (next) => {
          if (next === cur) return next
          clear()
          if (!alive) {
            dropOf(next)?.()
            return undefined
          }
          cur = next
          return next
        }
      own(clear)
      return [() => cur, set, clear]
    },
    guard = async (fn) => {
      try {
        return await fn()
      } catch (err) {
        dispose()
        throw err
      }
    }
  return [own, slot, dispose, guard]
}

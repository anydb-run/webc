import listen from './listen.js'

export const hook = (replay = false) => {
    const pair = listen()
    if (!replay) return pair
    const [on, emit] = pair
    let last
    return [
      (fn) => {
        const off = on(fn)
        if (last) fn(...last)
        return off
      },
      (...args) => {
        last = args
        emit(...args)
      }
    ]
  },
  // Create a minimal reactive value container returning [get, set, sub]
  val = (init) => {
    let cur = init
    const [sub, emit] = listen(),
      get = () => cur,
      set = (next) => {
        if (Object.is(cur, next)) return cur
        cur = next
        emit(cur)
        return cur
      }
    return [get, set, sub]
  },
  // Derive a reactive value from a dependency list
  calc = (dep_li, fn) => {
    const read = () => fn(...dep_li.map((dep) => dep[0]())),
      [get, set, sub] = val(read()),
      update = () => set(read()),
      un_li = dep_li.map((dep) => dep[2](update))
    return [get, () => un_li.forEach((un) => un()), sub]
  },
  // Bind a reactive source [get, ..., sub] to a side-effect callback and return unmount
  bind = (src, fn) => {
    fn(src[0]())
    return src[2](fn)
  },
  // A channel only receives peer messages. The owner closes it after use.
  bc = (name) => {
    const channel = new BroadcastChannel(name),
      post = (data) => channel.postMessage(data),
      on = (fn) => {
        const receive = ({ data }) => fn(data)
        channel.addEventListener('message', receive)
        return () => channel.removeEventListener('message', receive)
      }
    return [post, on, () => channel.close()]
  },
  // A cleanup owns one assignment, even when the same value is set twice.
  setter = (apply) => {
    let current
    return (value, ...rest) => {
      const unset = () => {
        if (current !== unset) return
        current = undefined
        apply(undefined)
      }
      current = unset
      apply(value ?? undefined, ...rest)
      return unset
    }
  },
  // Keep fluent options local to one call or render.
  optionsNew = (define, defaults) => {
    const opt = { ...defaults },
      update = (patch) => Object.assign(opt, patch)
    return update(define(update))
  }

// Create a Set-backed pub-sub hook returning [on, emit]; replays last args to late subscribers when replay is true
export const hook = (replay = false) => {
    const sub_set = new Set()
    let last
    return [
      (fn) => {
        sub_set.add(fn)
        if (replay && last) fn(...last)
        return () => sub_set.delete(fn)
      },
      (...arg_li) => {
        last = arg_li
        for (const fn of [...sub_set]) fn(...arg_li)
      }
    ]
  },
  // Create a minimal reactive value container returning [get, set, sub]
  val = (init) => {
    let cur = init
    const [sub, emit] = hook(),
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
  }

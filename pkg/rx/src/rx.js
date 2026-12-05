// Create a minimal reactive value container returning [get, set, sub]
export const val = (init) => {
    let cur = init
    const sub_set = new Set(),
      get = () => cur,
      sub = (fn) => {
        sub_set.add(fn)
        return () => sub_set.delete(fn)
      },
      set = (next) => {
        if (Object.is(cur, next)) return cur
        cur = next
        sub_set.forEach((fn) => fn(cur))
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

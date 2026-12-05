// Convert Lynx JSON fragment arrays (e.g. ['Hi ', 0, '!']) into callable interpolators
export const tplBind = (entry_li) =>
  entry_li.map((item) => {
    if (!Array.isArray(item)) return item
    return (...arg_li) => {
      let out = ''
      for (let i = 0; i < item.length; ++i) {
        const seg = item[i]
        out += typeof seg === 'number' ? (arg_li[seg] ?? '') : seg
      }
      return out
    }
  })

const ESC_RE = /[&<>"']/g,
  ESC_MAP = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;'
  },
  esc = (val) =>
    typeof val === 'string'
      ? val.replace(ESC_RE, (ch) => ESC_MAP[ch])
      : '' + val

// Bind Lynx JSON fragment arrays (number=raw idx, [idx]=HTML-escaped idx) into callable functions
export const tplBind = (entry_li) =>
  entry_li.map((item) => {
    if (!Array.isArray(item)) return item
    return (...arg_li) => {
      let out = ''
      for (let i = 0; i < item.length; ++i) {
        const seg = item[i]
        if (typeof seg === 'number') {
          out += arg_li[seg] ?? ''
        } else if (Array.isArray(seg)) {
          out += esc(arg_li[seg[0]] ?? '')
        } else {
          out += seg
        }
      }
      return out
    }
  })

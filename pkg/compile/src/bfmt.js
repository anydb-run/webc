import { ERR_NT_VAR, IDENT_RE } from './const.js'

const ARG_PREFIX = '_a',
  // Parse `$[name]` placeholders and `\$` escapes matching bfmt syntax
  parseSeg = (text) => {
    const seg_li = []
    let buf = '',
      i = 0
    while (i < text.length) {
      const ch = text[i]
      if (ch === '\\' && text[i + 1] === '$') {
        buf += '$'
        i += 2
        continue
      }
      if (ch === '$' && text[i + 1] === '[') {
        const end = text.indexOf(']', i + 2)
        if (end !== -1) {
          const name = text.slice(i + 2, end)
          if (!IDENT_RE.test(name)) throw [ERR_NT_VAR, name]
          if (buf) {
            seg_li.push(buf)
            buf = ''
          }
          seg_li.push({ name })
          i = end + 1
          continue
        }
      }
      buf += ch
      ++i
    }
    if (buf) seg_li.push(buf)
    return seg_li
  },
  segJoin = (seg_li) => seg_li.join('')

export const tplScan = (text) => {
    const raw_li = parseSeg(text),
      var_li = [],
      seg_li = raw_li.map((seg) => {
        if (typeof seg === 'string') return seg
        let idx = var_li.indexOf(seg.name)
        if (idx === -1) {
          idx = var_li.length
          var_li.push(seg.name)
        }
        return idx
      })
    return { seg_li, var_li }
  },
  tplAlign = (text, fb_var_li) => {
    const raw_li = parseSeg(text),
      used_li = new Array(fb_var_li.length).fill(false),
      seg_li = raw_li.map((seg) => {
        if (typeof seg === 'string') return seg
        const idx = fb_var_li.indexOf(seg.name)
        if (idx === -1) throw [ERR_NT_VAR, seg.name]
        used_li[idx] = true
        return idx
      }),
      unused_li = fb_var_li.filter((_, idx) => !used_li[idx])
    return { seg_li, unused_li }
  },
  tplJs = (seg_li, fb_var_li) => {
    if (fb_var_li.length === 0) return JSON.stringify(segJoin(seg_li))
    const arg_li = fb_var_li.map((_, idx) => ARG_PREFIX + idx)
    if (seg_li.length === 0) return '(' + arg_li.join(',') + ")=>''"
    const expr_li = seg_li.map((seg) =>
      typeof seg === 'number' ? arg_li[seg] : JSON.stringify(seg)
    )
    if (typeof seg_li[0] === 'number') expr_li.unshift("''")
    return '(' + arg_li.join(',') + ')=>' + expr_li.join('+')
  },
  tplLynx = (seg_li, fb_var_li) =>
    fb_var_li.length === 0 ? segJoin(seg_li) : seg_li

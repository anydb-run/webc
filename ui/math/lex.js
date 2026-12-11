import {
  TOK_CMD,
  TOK_EOF,
  TOK_IDENT,
  TOK_LBRACE,
  TOK_NUM,
  TOK_OP,
  TOK_RBRACE,
  TOK_SUB
} from './const/tok.js'

const skip = (str, idx) => {
    while (idx < str.length && str.charCodeAt(idx) <= 32) ++idx
    return idx
  },
  NUM_RE = /\d+(?:\.\d+)?|\.\d+/y,
  CMD_RE = /\\(?:[a-zA-Z]+|.)/y

// Tokenize a LaTeX math expression into flat [type, value, ...] pairs
export default (str) => {
  const res_li = [],
    len = str.length
  let idx = 0
  while (idx < len) {
    idx = skip(str, idx)
    if (idx >= len) break

    CMD_RE.lastIndex = idx
    let m = CMD_RE.exec(str)
    if (m) {
      let cmd = m[0]
      idx += cmd.length
      // Normalize text variants (\textrm, \textbf, ...) to \text
      const is_text = /^\\text(?:rm|bf|it|sf|tt)?$/.test(cmd)
      if (is_text) cmd = '\\text'
      res_li.push(TOK_CMD, cmd)
      if (is_text) {
        const pos = skip(str, idx)
        if (str.charCodeAt(pos) === 123) {
          let braces = 1,
            t_idx = pos
          while (t_idx < len && braces) {
            const cc = str.charCodeAt(++t_idx)
            if (cc === 123) ++braces
            else if (cc === 125) --braces
          }
          if (!braces) {
            res_li.push(
              TOK_LBRACE,
              '',
              TOK_IDENT,
              str.slice(pos + 1, t_idx),
              TOK_RBRACE,
              ''
            )
            idx = t_idx + 1
          }
        }
      }
      continue
    }

    NUM_RE.lastIndex = idx
    m = NUM_RE.exec(str)
    if (m) {
      const num = m[0]
      res_li.push(TOK_NUM, num)
      idx += num.length
      continue
    }

    const ch = str[idx],
      pos = '_^{}'.indexOf(ch)
    res_li.push(
      ((ch.charCodeAt(0) | 32) - 97) >>> 0 < 26
        ? TOK_IDENT
        : pos >= 0
          ? pos + TOK_SUB
          : TOK_OP,
      ch
    )
    ++idx
  }
  res_li.push(TOK_EOF, '')
  return res_li
}

import { ERR_EMPTY, ERR_EOF, ERR_TRAILING, ERR_VER, VER } from './const.js'
import { varintRead } from './varint.js'

const MAX_ROUND = 8,
  MAX_TIP = 16,
  u8Read = (buf, pos) => {
    if (pos >= buf.length) throw [ERR_EOF, pos]
    return buf[pos]
  },
  u16Read = (buf, pos) => {
    if (pos + 2 > buf.length) throw [ERR_EOF, pos]
    return buf[pos] | (buf[pos + 1] << 8)
  },
  sliceRead = (buf, pos, len) => {
    const end = pos + len
    if (end > buf.length) throw [ERR_EOF, pos]
    return [buf.subarray(pos, end), end]
  }

// Decode binary challenge frame into [token, round_li, width, height] with zero-copy Uint8Array views
export default (input) => {
  const buf = input instanceof Uint8Array ? input : new Uint8Array(input)
  if (u8Read(buf, 0) !== VER) throw [ERR_VER, 0]
  const width = u16Read(buf, 1),
    height = u16Read(buf, 3),
    [token_len, tok_pos] = varintRead(buf, 5),
    [token, cnt_pos] = sliceRead(buf, tok_pos, token_len),
    round_cnt = u8Read(buf, cnt_pos)
  if (round_cnt === 0 || round_cnt > MAX_ROUND) throw [ERR_EMPTY, cnt_pos]

  const round_li = []
  let pos = cnt_pos + 1
  for (let idx = 0; idx < round_cnt; ++idx) {
    const kind = u8Read(buf, pos),
      click_cnt = u8Read(buf, pos + 1),
      [arg_len, arg_pos] = varintRead(buf, pos + 2),
      [arg_li, tip_cnt_pos] = sliceRead(buf, arg_pos, arg_len),
      tip_cnt = u8Read(buf, tip_cnt_pos)
    if (tip_cnt > MAX_TIP) throw [ERR_EMPTY, tip_cnt_pos]
    pos = tip_cnt_pos + 1
    const tip_li = []
    for (let tip_idx = 0; tip_idx < tip_cnt; ++tip_idx) {
      const tip_fmt = u8Read(buf, pos),
        [tip_len, tip_pos] = varintRead(buf, pos + 1),
        [tip_data, tip_next] = sliceRead(buf, tip_pos, tip_len)
      tip_li.push([tip_fmt, tip_data])
      pos = tip_next
    }
    const [webp_len, webp_pos] = varintRead(buf, pos),
      [webp, next_pos] = sliceRead(buf, webp_pos, webp_len)
    round_li.push([kind, click_cnt, arg_li, tip_li, webp])
    pos = next_pos
  }
  if (pos !== buf.length) throw [ERR_TRAILING, pos]
  return [token, round_li, width, height]
}

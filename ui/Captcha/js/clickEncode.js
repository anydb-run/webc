import { VER } from './const.js'
import { varintLen, varintWrite } from './varint.js'

// Encode challenge token and flat [[x, y], ...] clicks into compact binary uplink frame
export default (token, click_li) => {
  const token_u8 = token instanceof Uint8Array ? token : new Uint8Array(token),
    token_len = token_u8.length,
    click_cnt = click_li.length,
    out = new Uint8Array(
      1 +
        varintLen(token_len) +
        token_len +
        varintLen(click_cnt) +
        click_cnt * 4
    )
  out[0] = VER
  let pos = varintWrite(out, 1, token_len)
  out.set(token_u8, pos)
  pos += token_len
  pos = varintWrite(out, pos, click_cnt)
  click_li.forEach(([coord_x, coord_y]) => {
    const px = Math.round(coord_x),
      py = Math.round(coord_y)
    out[pos] = px & 0xff
    out[pos + 1] = (px >>> 8) & 0xff
    out[pos + 2] = py & 0xff
    out[pos + 3] = (py >>> 8) & 0xff
    pos += 4
  })
  return out
}

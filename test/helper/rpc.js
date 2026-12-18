import { bytes, struct, u8, u32, vec } from '@i18n.site/icode/decode.js'
import { EXTRA_CAPTCHA_ANSWER } from '../../ui/hix/_.js'

const call = struct([vec(u32), vec(u32), vec(bytes), vec(struct([u8, bytes]))]),
  uvarint = (val) => {
    const out = []
    while (val >= 0x80) {
      out.push((val & 0x7f) | 0x80)
      val = Math.floor(val / 128)
    }
    out.push(val)
    return out
  }

export const decodeBody = (init) => call(init.body),
  captchaAnswer = (extra_li) =>
    extra_li.find(([kind]) => kind === EXTRA_CAPTCHA_ANSWER)?.[1],
  frame = (id, state, payload = new Uint8Array()) =>
    Uint8Array.from([
      ...uvarint(id),
      state,
      ...uvarint(payload.length),
      ...payload
    ])

import {
  arr,
  bytes,
  str,
  struct,
  u8,
  u16,
  vec
} from '@i18n.site/icode/decode.js'
import {
  arr as arrE,
  tuple,
  u8 as u8E,
  u16 as u16E,
  vec as vecE
} from '@i18n.site/icode/encode.js'
import { KIND_ICON } from '../Captcha/_.js'

const ROUND_D = /*#__PURE__*/ struct([struct([u8]), vec(str), bytes]),
  CHALLENGE_D = /*#__PURE__*/ struct([arr(u8, 16), u16, u16, vec(ROUND_D)]),
  CLICK_E = /*#__PURE__*/ tuple([arrE(u8E, 16), vecE(tuple([u16E, u16E]))])

// Decode Challenge wire payload into [seed, round_li, width, height]
export const challengeDecode = (raw) => {
    const [seed, width, height, raw_li] = CHALLENGE_D(raw)
    if (!raw_li.length || !width || !height) {
      throw new Error('empty captcha challenge')
    }
    const round_li = raw_li.map(([[kind], hint_li, webp]) => {
      if (
        kind !== KIND_ICON ||
        !hint_li.length ||
        !webp.length ||
        hint_li.some((svg) => !svg)
      )
        throw new Error('invalid captcha round')
      return [
        kind,
        hint_li.map((svg) => new Blob([svg], { type: 'image/svg+xml' })),
        new Blob([webp], { type: 'image/webp' })
      ]
    })
    return [seed, round_li, width, height]
  },
  // Encode (Seed, Vec<(u16, u16)>) click answer payload for the CAPTCHA answer extension
  clickEncode = (seed, click_li) => CLICK_E([seed, click_li])

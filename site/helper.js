import { hrefOf } from '../pkg/site/src/url.js'
import compGroup from './compGroup.js'
import { BG_POST, NC_MATCH, NC_OUT, T_KEY_LI } from './proto.js'

const RTL_SET = new Set(['ar', 'ckb', 'fa', 'he', 'ug', 'ur']),
  navActive = (nav_item, out) => {
    const match = nav_item[NC_MATCH],
      nav_out = nav_item[NC_OUT]
    if (match) return out.startsWith(match)
    if (nav_out === 'index') return out === 'index'
    const base_seg = nav_out.split('/')[0]
    return out === nav_out || out.startsWith(base_seg + '/')
  },
  blogPostTotal = (group_li) => {
    let total = 0
    for (const grp of group_li) total += grp[BG_POST].length
    return total
  },
  tKeyOf = (idx) => T_KEY_LI[idx] || ''

export const langDir = (lang) =>
  RTL_SET.has(lang.split('-')[0]) ? 'rtl' : 'ltr'

// Shared pure helper tuple passed as 4th argument `h` to all isomorphic Pug templates
export default [hrefOf, navActive, compGroup, blogPostTotal, tKeyOf, langDir]

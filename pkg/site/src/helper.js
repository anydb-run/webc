import { BG_POST, NC_MATCH } from './proto.js'
import { hrefOf } from './url.js'

const RTL_SET = /*#__PURE__*/ new Set(['ar', 'ckb', 'fa', 'he', 'ug', 'ur'])

// `match` is the route's static out prefix: a page itself ('ui') or a directory ('doc/')
const navActive = (nav_item, out) => {
    const match = nav_item[NC_MATCH]
    if (match.endsWith('/'))
      return out === match.slice(0, -1) || out.startsWith(match)
    return out === match || out.startsWith(match + '/')
  },
  blogPostTotal = (group_li) => {
    let total = 0
    for (const grp of group_li) total += grp[BG_POST].length
    return total
  }

export const langDir = (lang) =>
    RTL_SET.has(lang.split('-')[0]) ? 'rtl' : 'ltr',
  helperMake = (groupComps = null) => [
    hrefOf,
    navActive,
    groupComps,
    blogPostTotal,
    langDir
  ]

// Default shared pure helper tuple passed as 4th argument `h` to isomorphic Pug templates
export default /*#__PURE__*/ helperMake()

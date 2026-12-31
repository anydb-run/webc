import { BG_POST, NC_MATCH } from './proto.js'
import { hrefOf } from './url.js'

const DOC_DRAFT = 2,
  POST_DRAFT = 5,
  RTL_SET = /*#__PURE__*/ new Set(['ar', 'ckb', 'fa', 'he', 'ug', 'ur'])

// A language's sidebar already excludes unavailable translations.
function* pageList(side, blog) {
  if (!blog) yield* side
  else for (const group of side) yield* group[BG_POST]
}

// `match` is the route's static out prefix: a page itself ('ui') or a directory ('doc/')
const navActive = (nav_item, out) => {
    const match = nav_item[NC_MATCH]
    if (match.endsWith('/'))
      return out === match.slice(0, -1) || out.startsWith(match)
    return out === match || out.startsWith(match + '/')
  },
  pagePair = (out, side, blog = false) => {
    const draft = blog ? POST_DRAFT : DOC_DRAFT
    let prev,
      found = false
    for (const item of pageList(side, blog)) {
      if (!item[0]) continue
      // The desktop blog index displays the first post.
      out ??= item[0]
      if (item[0] === out) found = true
      else if (!item[draft]) {
        if (found) return [prev, item]
        prev = item
      }
    }
    return found ? [prev] : []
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
    langDir,
    pagePair
  ]

// Default shared pure helper tuple passed as 4th argument `h` to isomorphic Pug templates
export default /*#__PURE__*/ helperMake()

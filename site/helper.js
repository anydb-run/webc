import { hrefOf } from '../pkg/site/src/url.js'
import {
  BG_POST,
  CK_JS,
  CK_STYLE,
  COMP_KIND,
  COMP_NAME,
  NC_MATCH,
  NC_OUT,
  T_CAT_DOC,
  T_CAT_JS,
  T_CAT_STYLE,
  T_CAT_UI,
  T_KEY_LI,
  UL_BRIEF,
  UL_NAME
} from './proto.js'

const navActive = (nav_item, out) => {
    const match = nav_item[NC_MATCH],
      nav_out = nav_item[NC_OUT]
    if (match) return out.startsWith(match)
    if (nav_out === 'index') return out === 'index'
    const base_seg = nav_out.split('/')[0]
    return out === nav_out || out.startsWith(base_seg + '/')
  },
  groupComps = (comp_li, side_li, doc_comp_li) => {
    const brief_map = new Map(
        (side_li || []).map((item) => [item[UL_NAME], item[UL_BRIEF]])
      ),
      doc_comp_set = new Set(doc_comp_li || []),
      style_li = [],
      ui_li = [],
      doc_li = [],
      js_li = []

    for (const c of comp_li || []) {
      const name = c[COMP_NAME],
        kind = c[COMP_KIND],
        entry = [name, brief_map.get(name) || '']
      if (kind === CK_STYLE) style_li.push(entry)
      else if (kind === CK_JS) js_li.push(entry)
      else if (doc_comp_set.has(name)) doc_li.push(entry)
      else ui_li.push(entry)
    }

    return [
      [T_CAT_STYLE, style_li],
      [T_CAT_UI, ui_li],
      [T_CAT_DOC, doc_li],
      [T_CAT_JS, js_li]
    ]
  },
  blogPostTotal = (group_li) => {
    let total = 0
    for (const grp of group_li || []) total += (grp[BG_POST] || []).length
    return total
  },
  tKeyOf = (idx) => (idx >= 0 ? T_KEY_LI[idx] || '' : '')

// Shared pure helper tuple passed as 4th argument `h` to all isomorphic Pug templates
export default [hrefOf, navActive, groupComps, blogPostTotal, tKeyOf]

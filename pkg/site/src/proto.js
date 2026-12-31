// Shared numeric protocol constants and tuple indices for SSG build and browser runtime
// View IDs
export const VIEW_HOME = 1,
  VIEW_DOC = 2,
  VIEW_BLOG = 3,
  VIEW_UI_LS = 4,
  VIEW_UI = 5,
  VIEW_404 = 6,
  VIEW_NAME_LI = ['', 'home', 'doc', 'blog', 'uiLs', 'ui', 'http404'],
  // Bitmask flags on page tuple (low 8 bits = page flags, high bits = back_id index into BACK_LI)
  FLAG_MATH = 1,
  FLAG_BLOG_IDX = 2,
  FLAG_DRAFT = 4,
  // Back button display mode in #NavL
  BACK_NONE = 0,
  BACK_ALL = 1,
  BACK_MOB = 2,
  backIdOf = (flags) => flags >>> 8,
  flagsWithBack = (flags, back_id = 0) => (flags & 255) | (back_id << 8),
  // Shared per-language side collection IDs
  SIDE_NONE = 0,
  SIDE_DOC = 1,
  SIDE_BLOG = 2,
  SIDE_UI_LS = 3,
  SIDE_SEARCH = 4,
  // The build and the browser must agree before the page payload arrives.
  viewSideId = (view, out) => {
    if (view === VIEW_BLOG) return SIDE_BLOG
    if (view === VIEW_UI_LS) return SIDE_UI_LS
    return view === VIEW_DOC && (out === 'doc' || out.startsWith('doc/'))
      ? SIDE_DOC
      : SIDE_NONE
  },
  // Common page tuple envelope: [view_id, title, desc, flags, side_id, md_url, ...payload]
  P_VIEW = 0,
  P_TITLE = 1,
  P_DESC = 2,
  P_FLAGS = 3,
  P_SIDE = 4,
  P_MD_URL = 5,
  // VIEW_HOME payload
  HOME_BODY = 6,
  // VIEW_DOC payload: [..., title, toc_li, body]
  DOC_TOC = 7,
  DOC_BODY = 8,
  // VIEW_BLOG payload: extends VIEW_DOC with [..., date, author]
  BLOG_TITLE = 6,
  BLOG_DATE = 9,
  BLOG_AUTHOR = 10,
  // VIEW_UI payload: [..., component name, brief, body]
  UI_COMP = 6,
  UI_BODY = 8,
  // SIDE_BLOG tuple: [tag_li, group_li, rss_href]
  SB_GROUP = 1,
  // Blog group tuple: [year, post_li]
  BG_POST = 1,
  // Blog post tuple: [out, title, date, month_day, tag_slug_li]
  BP_OUT = 0,
  BP_DATE = 2,
  BP_TAG = 4,
  // Component meta tuple: [name, kind_id, has_demo, has_export, has_default]
  COMP_NAME = 0,
  CK_UI = 1,
  CK_STYLE = 2,
  CK_JS = 3,
  // Nav config tuple: [i18n_key, out, match]
  NC_MATCH = 2,
  // Render context tuple: [lang, out, site_name, author, t_map, nav_li, comp_li, doc_comp_li]
  CTX_LANG = 0,
  CTX_T = 4,
  // Map view name string to numeric VIEW_* ID
  viewIdOf = (name) => {
    const idx = VIEW_NAME_LI.indexOf(name)
    return idx > 0 ? idx : 0
  },
  // Map component kind string to numeric CK_* ID
  compKindId = (kind) =>
    kind === 'style' ? CK_STYLE : kind === 'js' ? CK_JS : CK_UI

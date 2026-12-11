// Shared numeric protocol constants and tuple indices for SSG build and browser runtime
export const SCHEMA_VER = 1,
  // View IDs
  VIEW_HOME = 1,
  VIEW_DOC = 2,
  VIEW_BLOG = 3,
  VIEW_UI_LS = 4,
  VIEW_UI = 5,
  VIEW_404 = 6,
  VIEW_NAME_LI = ['', 'home', 'doc', 'blog', 'uiLs', 'ui', 'http404'],
  // Bitmask flags on page tuple (low 8 bits = page flags, high bits = back_id index into BACK_LI)
  FLAG_MATH = 1,
  FLAG_BLOG_IDX = 2,
  // Back button display mode in #NavL
  BACK_NONE = 0,
  BACK_ALL = 1,
  BACK_MOB = 2,
  // BACK_LI entry tuple: [mode, out, t_idx]
  B_MODE = 0,
  B_OUT = 1,
  B_LABEL = 2,
  backIdOf = (flags) => (flags || 0) >>> 8,
  flagsWithBack = (flags, back_id = 0) => (flags & 255) | (back_id << 8),
  // Shared per-language side collection IDs
  SIDE_NONE = 0,
  SIDE_DOC = 1,
  SIDE_BLOG = 2,
  SIDE_UI_LS = 3,
  // Common page tuple envelope: [view_id, title, desc, flags, side_id, ...payload]
  P_VIEW = 0,
  P_TITLE = 1,
  P_DESC = 2,
  P_FLAGS = 3,
  P_SIDE = 4,
  // VIEW_HOME payload
  HOME_BODY = 5,
  // VIEW_DOC payload: [..., title, toc_li, body]
  DOC_TITLE = 5,
  DOC_TOC = 6,
  DOC_BODY = 7,
  // VIEW_BLOG payload: extends VIEW_DOC with [..., date, author]
  BLOG_TITLE = DOC_TITLE,
  BLOG_TOC = DOC_TOC,
  BLOG_BODY = DOC_BODY,
  BLOG_DATE = 8,
  BLOG_AUTHOR = 9,
  // TOC item tuple: [level, id, text]
  TOC_LEVEL = 0,
  TOC_ID = 1,
  TOC_TEXT = 2,
  // VIEW_UI payload
  UI_COMP = 5,
  UI_TITLE = 6,
  UI_BRIEF = 7,
  UI_BODY = 8,
  // SIDE_DOC item tuple: [out, label]
  DN_OUT = 0,
  DN_LABEL = 1,
  // SIDE_BLOG tuple: [tag_li, group_li, rss_href]
  SB_TAG = 0,
  SB_GROUP = 1,
  SB_RSS = 2,
  // Blog group tuple: [year, post_li]
  BG_YEAR = 0,
  BG_POST = 1,
  // Blog post tuple: [out, title, date, month_day, tag_slug_li]
  BP_OUT = 0,
  BP_TITLE = 1,
  BP_DATE = 2,
  BP_MD = 3,
  BP_TAG = 4,
  // SIDE_UI_LS item tuple: [name, brief, has_demo]
  UL_NAME = 0,
  UL_BRIEF = 1,
  UL_DEMO = 2,
  // Component meta tuple: [name, kind_id, has_demo, has_export, has_default]
  COMP_NAME = 0,
  COMP_KIND = 1,
  COMP_DEMO = 2,
  COMP_EXPORT = 3,
  COMP_DEF = 4,
  CK_UI = 1,
  CK_STYLE = 2,
  CK_JS = 3,
  // Nav config tuple: [t_idx, out, match]
  NC_KEY = 0,
  NC_OUT = 1,
  NC_MATCH = 2,
  // Render context tuple: [lang, out, ext, site_name, author, t_li, nav_li, comp_li, doc_comp_li]
  CTX_LANG = 0,
  CTX_OUT = 1,
  CTX_EXT = 2,
  CTX_NAME = 3,
  CTX_AUTHOR = 4,
  CTX_T = 5,
  CTX_NAV = 6,
  CTX_COMP = 7,
  CTX_DOC_COMP = 8,
  // Boot JSON tuple embedded in static HTML: [lang_idx, route_idx, view_id, ext, flags, extra]
  W_LANG = 0,
  W_ROUTE = 1,
  W_VIEW = 2,
  W_EXT = 3,
  W_FLAGS = 4,
  W_EXTRA = 5,
  // Site fixed UI i18n tuple indices (order matches T_KEY_LI)
  T_TITLE = 0,
  T_BRIEF = 1,
  T_ALL = 2,
  T_INSTALL = 3,
  T_DEMO = 4,
  T_DOC = 5,
  T_BACK_HOME = 6,
  T_CAT_STYLE = 7,
  T_CAT_JS = 8,
  T_CAT_UI = 9,
  T_CAT_DOC = 10,
  T_HOME = 11,
  T_NAV_DOC = 12,
  T_UI = 13,
  T_BLOG = 14,
  T_ABOUT = 15,
  T_MENU = 16,
  T_TOC = 17,
  T_RSS = 18,
  T_ALL_TAG = 19,
  T_BACK_BLOG = 20,
  T_KEY_LI = [
    'title',
    'brief',
    'all',
    'install',
    'demo',
    'doc',
    'back_home',
    'cat_style',
    'cat_js',
    'cat_ui',
    'cat_doc',
    'home',
    'nav_doc',
    'ui',
    'blog',
    'about',
    'menu',
    'toc',
    'rss',
    'all_tag',
    'back_blog'
  ],
  // Map view name string to numeric VIEW_* ID
  viewIdOf = (name) => {
    const idx = VIEW_NAME_LI.indexOf(name)
    return idx > 0 ? idx : 0
  },
  // Map site.nt nav key string to numeric T_* index
  tIdxOf = (key) => T_KEY_LI.indexOf(key),
  // Convert dictionary object to ordered t_li array
  tDictToLi = (dict) => T_KEY_LI.map((k) => String(dict?.[k] || '')),
  // Map component kind string to numeric CK_* ID
  compKindId = (kind) =>
    kind === 'style' ? CK_STYLE : kind === 'js' ? CK_JS : CK_UI

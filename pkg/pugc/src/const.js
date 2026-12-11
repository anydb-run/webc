// Operation codes, error codes, and void HTML tag set for @webc.site/pugc
export const OP_TEXT = 1,
  OP_ATTR = 2,
  OP_CLS = 3,
  OP_RAW = 4,
  OP_IF = 5,
  OP_EACH = 6,
  // Block tuple indices: [html, path_li, op_li, code_li, sub_li, has_doctype]
  B_HTML = 0,
  B_PATH = 1,
  B_OP = 2,
  B_CODE = 3,
  B_SUB = 4,
  B_DOC = 5,
  // Error codes
  ERR_PUGC_UNSUPPORTED = 50,
  ERR_PUGC_PARSE = 51,
  // Default runtime specifier imported by compiled browser DOM modules
  DEFAULT_RT_SPEC = '@webc.site/pugc/rt.js',
  // Standard HTML void tags without closing tag
  VOID_TAG_SET = new Set([
    'area',
    'base',
    'br',
    'col',
    'embed',
    'hr',
    'img',
    'input',
    'link',
    'meta',
    'param',
    'source',
    'track',
    'wbr'
  ])

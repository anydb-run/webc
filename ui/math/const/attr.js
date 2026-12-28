const space = (n) => ' lspace="' + n + 'px" rspace="' + n + 'px"',
  mathvar = (v) => ' mathvariant="' + v + '"'

export const ATTR_NORMAL = /*#__PURE__*/ mathvar('normal'),
  ATTR_BOLD = /*#__PURE__*/ mathvar('bold'),
  ATTR_DOUBLE_STRUCK = /*#__PURE__*/ mathvar('double-struck'),
  ATTR_SCRIPT = /*#__PURE__*/ mathvar('script'),
  ATTR_FRAKTUR = /*#__PURE__*/ mathvar('fraktur'),
  ATTR_SANSSERIF = /*#__PURE__*/ mathvar('sans-serif'),
  ATTR_MONOSPACE = /*#__PURE__*/ mathvar('monospace'),
  ATTR_ITALIC = /*#__PURE__*/ mathvar('italic'),
  ATTR_BOLD_ITALIC = /*#__PURE__*/ mathvar('bold-italic'),
  ATTR_STRETCHY_FALSE = ' stretchy="false"',
  ATTR_BIN = /*#__PURE__*/ space(4),
  ATTR_REL = /*#__PURE__*/ space(5)

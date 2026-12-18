import {
  MATH_CSS,
  MATH_CSS_URL,
  MATH_FONT_FAMILY,
  mathFontEnsure,
  mathHeadHtml
} from './font.js'
import mathml from './mathml.js'

if (typeof document !== 'undefined') mathFontEnsure()

export {
  MATH_CSS,
  MATH_CSS_URL,
  MATH_FONT_FAMILY,
  mathFontEnsure,
  mathHeadHtml,
  mathml
}
export default mathml

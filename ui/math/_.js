import {
  MATH_CSS,
  MATH_CSS_URL,
  MATH_FONT_FAMILY,
  mathFontEnsure,
  mathHeadHtml
} from './font.js'
import mathmlRaw from './mathml.js'

const mathml = (tex, block = false) => {
  mathFontEnsure()
  return mathmlRaw(tex, block)
}

export {
  MATH_CSS,
  MATH_CSS_URL,
  MATH_FONT_FAMILY,
  mathFontEnsure,
  mathHeadHtml,
  mathml
}
export default mathml

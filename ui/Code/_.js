import './_.styl'
import '../Lg/_.js'
import { $add, $join, $div, $txt, $unRoot } from '../dom/_.js'
import block from './block.js'
import Copy from '../Copy/_.js'

const C_ROOT = 'Code',
  C_INLINE = 'Inline',
  C_COPY = 'CodeCopy'

export const codeCopy = (root, code) => {
  const slot = $div(C_COPY)
  $add(root, slot)
  return $unRoot(slot, [Copy(slot, () => code.textContent)])
}

// Mount light seamless code block or inline command row with embedded Copy button
export default (dom, text = '', lang = '', inline = false) => {
  const root = $div($join(C_ROOT, inline && C_INLINE)),
    code_el = block(root, text, lang, inline),
    setText = $txt.bind(null, code_el),
    un_copy = codeCopy(root, code_el)
  $add(dom, root)

  return [setText, $unRoot(root, [un_copy])]
}

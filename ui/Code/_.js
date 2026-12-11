import './_.styl'
import '../Lg/_.js'
import { $add, $attr, $join, $div, $new, $rm, $txt, $un } from '../dom/_.js'
import Copy from '../Copy/_.js'

const C_ROOT = 'Code',
  C_INLINE = 'Inline',
  C_COPY = 'CodeCopy'

// Mount light seamless code block or inline command row with embedded Copy button
export default (dom, textGet, lang = '', inline = false) => {
  const text_get = typeof textGet === 'function' ? textGet : () => textGet
  let cur_text = text_get() ?? ''

  const root = $div($join(C_ROOT, inline && C_INLINE)),
    code_el = $new('code'),
    copy_slot = $div(C_COPY),
    setText = (next_val) => {
      cur_text = String(next_val ?? '')
      $txt(code_el, cur_text)
    }

  if (lang) $attr(code_el, 'data-lang', lang)
  $txt(code_el, cur_text)

  if (inline) {
    $add(root, code_el, copy_slot)
  } else {
    const pre = $new('pre')
    $add(pre, code_el)
    $add(root, pre, copy_slot)
  }

  const un_copy = Copy(copy_slot, () => cur_text)
  $add(dom, root)

  return [setText, $un([un_copy], () => $rm(dom, root))]
}

import './_.styl'
import { $add, $attr, $div, $new, $rm, $txt } from '@webc.site/web'
import Copy from '../Copy/_.js'

const C_ROOT = 'Code',
  C_INLINE = 'Inline',
  C_COPY = 'CodeCopy'

// Mount light seamless code block or inline command row with embedded Copy button
export default (dom, textGet, lang = '', inline = false) => {
  let cur_text =
    typeof textGet === 'function' ? (textGet() ?? '') : (textGet ?? '')

  const root = $div(inline ? C_ROOT + ' ' + C_INLINE : C_ROOT),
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

  const un_copy = Copy(copy_slot, () =>
    typeof textGet === 'function' ? (textGet() ?? '') : cur_text
  )
  $add(dom, root)

  let mounted = true
  const unmount = () => {
    if (!mounted) return
    mounted = false
    un_copy()
    $rm(dom, root)
  }

  return [setText, unmount]
}

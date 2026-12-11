import './_.styl'
import '../Lg/_.js'
import { $add, $attr, $new, $rm, $span, $txt, $un } from '../dom/_.js'

const C_ROOT = 'Input'

// Mount floating-label liquid-glass input and return [ipt, set, unmount]
export default (dom, { val = '', type = 'text', cls = '' } = {}) => {
  const box = $new('label', cls ? C_ROOT + ' ' + cls : C_ROOT),
    ipt = $new('input'),
    lbl = $span(),
    set = (label, hint) => {
      $txt(lbl, label)
      if (hint !== undefined) $attr(ipt, 'placeholder', hint || ' ')
    }

  ipt.type = type
  ipt.value = val
  $attr(ipt, 'placeholder', ' ')
  $add(box, ipt, lbl)
  $add(dom, box)

  return [ipt, set, $un([], () => $rm(dom, box))]
}

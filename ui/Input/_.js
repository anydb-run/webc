import './_.styl'
import '../Lg/_.js'
import {
  $add,
  $attr,
  $div,
  $get,
  $has,
  $ins,
  $join,
  $new,
  $rm,
  $span,
  $toggle,
  $txt,
  $un,
  $unRoot
} from '../dom/_.js'
import errorBind from './error.js'

let seq = 0
const SYNC_MAP = new WeakMap(),
  hintAdd = (anchor) => {
    // Keep messages outside labels, button rows and nested pickers.
    while ($has(anchor.parentNode, 'InputGroup')) anchor = anchor.parentNode
    const hint = errorBox('InputHint')
    hint.id = 'InputError' + ++seq
    $ins(anchor.parentNode, hint, anchor.nextSibling)
    return hint
  }

export const errorBox = (cls) => {
    const node = $div($join('InputError', cls))
    $attr(node, 'role', 'alert')
    return node
  },
  inputRequired = (input) => {
    input.required = true
    if (input.type === 'text' && !input.pattern) input.pattern = '.*\\S.*'
  },
  inputValidity = (input, message, show) => {
    input.setCustomValidity(message)
    return SYNC_MAP.get(input)(show)
  },
  inputFeedback = (input, box = input) => {
    let hint
    const invalid = $get(input, 'aria-invalid'),
      previous = $get(input, 'aria-errormessage'),
      marked = $has(box, 'Err'),
      [sync, drop] = errorBind(input, (message) => {
        const visible = Boolean(message)
        $toggle(box, 'Err', visible)
        $attr(input, 'aria-invalid', String(visible))
        if (visible) hint ??= hintAdd(box)
        if (!hint) return
        $attr(input, 'aria-errormessage', visible ? hint.id : null)
        if (hint.textContent !== message) $txt(hint, message)
      })
    SYNC_MAP.set(input, sync)
    return $un([drop], () => {
      SYNC_MAP.delete(input)
      $toggle(box, 'Err', marked)
      $attr(input, 'aria-invalid', invalid || null)
      $attr(input, 'aria-errormessage', previous || null)
      if (hint) $rm(hint)
    })
  }

export default (dom, value = '', type = 'text', cls = '') => {
  const box = $new('label', $join('Input', cls)),
    input = $new('input'),
    label = $span('LgEllipsis'),
    init = (name, hint = '') => {
      $txt(label, name)
      $attr(input, 'placeholder', hint || ' ')
    }

  input.type = type
  input.value = value
  $add(box, input, label)
  $add(dom, box)
  return [input, init, $unRoot(box, [inputFeedback(input, box)])]
}

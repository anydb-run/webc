import {
  $add,
  $attr,
  $div,
  $hub,
  $iconBtn,
  $label,
  $new,
  $span,
  $txt,
  $un
} from '../dom/_.js'
import { $i18n } from '../$i18n/_.js'
import triggerBind from '../Box/trigger.js'
import { isEditable } from '../key/_.js'
import Pop from '../Pop/_.js'

const shortcutBind = (open) =>
  $hub(document, 'keydown', (e) => {
    if (e.defaultPrevented || e.isComposing) return
    const { key, metaKey, ctrlKey, altKey, target } = e,
      slash = key === '/' && !metaKey && !ctrlKey && !altKey,
      command = (metaKey || ctrlKey) && key.toLowerCase() === 'k'
    if (!command && !(slash && !isEditable(target))) return
    e.preventDefault()
    open()
  })

export const searchHead = (root) => {
    const head = $div('SearchHead BoxHead'),
      input = $new('input', 'SearchIpt'),
      clear = $iconBtn('BtnIco ClearBtn')
    $attr(input, 'role', 'searchbox')
    $attr(input, 'inputmode', 'search')
    $attr(input, 'autocomplete', 'off')
    $attr(input, 'placeholder', ' ')
    $add(head, $span('SearchIco'), input, clear)
    $add(root, head)
    return [input, clear]
  },
  searchTrigger = (dom, load, open) => {
    let tip_el
    const btn = $iconBtn('SearchBtn BtnC'),
      [, un_pop] = Pop(
        dom,
        (trig) => $add(trig, btn),
        (tip) => {
          tip_el = tip
        },
        'bottom'
      ),
      un_lang = $i18n((search) => {
        $label(btn, search)
        $txt(tip_el, search + '  /')
      })

    return $un([un_pop, un_lang, triggerBind(btn, load, open, shortcutBind)])
  }

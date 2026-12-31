import { $a, $add, $attr, $div, $has, $ins, $rm, $un } from '../dom/_.js'
import { C_SLOT, codeEnhance } from './code.js'

const C_ANCHOR = 'MdA'

export const C_ROOT = 'Md',
  anchorAdd = (h, id, label) => {
    const a = $a(C_ANCHOR)
    $attr(a, 'href', '#' + id)
    if (label) $attr(a, 'aria-label', label)
    $add(h, a)
    return a
  },
  mdHydrate = (root) => {
    const un_li = []
    for (const pre of root.querySelectorAll('pre.MdCode')) {
      if ($has(pre.parentNode, C_SLOT)) continue
      const wrap = $div(C_SLOT)
      $ins(pre.parentNode, wrap, pre)
      $add(wrap, pre)
      un_li.push(() => {
        // A template patch may already have detached the wrapper.
        if (wrap.parentNode) $ins(wrap.parentNode, pre, wrap)
        $rm(wrap)
      })
      codeEnhance(wrap, pre, pre.querySelector('code') ?? pre, un_li)
    }
    const scope = $has(root, C_ROOT) ? '' : '.' + C_ROOT + ' '
    for (const h of root.querySelectorAll(scope + ':is(h2,h3,h4,h5)[id]')) {
      const id = h.getAttribute('id')
      if (!id || h.querySelector('.' + C_ANCHOR)) continue
      const a = anchorAdd(h, id, h.textContent.trim())
      un_li.push(() => $rm(a))
    }
    return $un(un_li)
  }

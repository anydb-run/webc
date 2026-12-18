import preload from '../preload/_.js'
import enhance from './enhance.js'
import {
  $a,
  $add,
  $attr,
  $div,
  $has,
  $ins,
  $rm,
  $toggle,
  $un
} from '../dom/_.js'

const copy = /*#__PURE__*/ preload(() => import('../Code/_.js'))

export const enableCopy = (wrap, code) =>
    enhance(wrap, copy, ({ codeCopy }) => {
      $toggle(wrap, 'Code', true)
      return codeCopy(wrap, code)
    }),
  C_ROOT = 'Md',
  C_ANCHOR = 'MdA',
  anchorAdd = (h, id, label) => {
    const a = $a(C_ANCHOR)
    $attr(a, 'href', '#' + id)
    if (label) $attr(a, 'aria-label', label)
    $add(h, a)
    return a
  },
  // Attach Copy buttons and hash anchors to server-rendered content.
  mdHydrate = (root) => {
    const un_li = []
    for (const pre of root.querySelectorAll('pre.MdCode')) {
      if ($has(pre.parentNode, 'MdCodeWrap')) continue
      const wrap = $div('MdCodeWrap'),
        code_el = pre.querySelector('code') ?? pre
      $ins(pre.parentNode, wrap, pre)
      $add(wrap, pre)
      un_li.push(
        () => {
          // A template patch may already have detached the wrapper.
          if (wrap.parentNode) $ins(wrap.parentNode, pre, wrap)
          $rm(wrap)
        },
        enableCopy(wrap, code_el)
      )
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

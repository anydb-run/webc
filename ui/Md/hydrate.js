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

const copy = /*#__PURE__*/ preload(() => import('../Code/_.js')),
  diagram = /*#__PURE__*/ preload(() => import('../mermaid/_.js')),
  C_ANCHOR = 'MdA',
  C_MERMAID = 'MdMermaid',
  wrapPre = (pre, cls, enhanceFn, un_li) => {
    if ($has(pre.parentNode, cls)) return
    const wrap = $div(cls)
    $ins(pre.parentNode, wrap, pre)
    $add(wrap, pre)
    un_li.push(() => {
      pre.hidden = false
      // A template patch may already have detached the wrapper.
      if (wrap.parentNode) $ins(wrap.parentNode, pre, wrap)
      $rm(wrap)
    }, enhanceFn(wrap))
  }

export const enableCopy = (wrap, code) =>
    enhance(wrap, copy, ({ codeCopy }) => {
      $toggle(wrap, 'Code', true)
      return codeCopy(wrap, code)
    }),
  enableMermaid = (wrap, pre, src) =>
    enhance(wrap, diagram, ({ default: render }) => {
      const svg = render(src)
      if (!svg) return
      const stage = $div('MdMermaidSvg')
      stage.innerHTML = svg
      pre.hidden = true
      $add(wrap, stage)
      return () => {
        $rm(stage)
        pre.hidden = false
      }
    }),
  C_ROOT = 'Md',
  anchorAdd = (h, id, label) => {
    const a = $a(C_ANCHOR)
    $attr(a, 'href', '#' + id)
    if (label) $attr(a, 'aria-label', label)
    $add(h, a)
    return a
  },
  // Attach Copy buttons, lazy Mermaid diagrams, and hash anchors to server-rendered content.
  mdHydrate = (root) => {
    const un_li = []
    for (const pre of root.querySelectorAll('pre.MdCode')) {
      const code_el = pre.querySelector('code') ?? pre,
        lang = (
          pre.getAttribute('data-lang') ||
          code_el.getAttribute('data-lang') ||
          ''
        ).toLowerCase()
      if (lang === 'mermaid')
        wrapPre(
          pre,
          C_MERMAID,
          (wrap) => enableMermaid(wrap, pre, code_el.textContent),
          un_li
        )
      else
        wrapPre(pre, 'MdCodeWrap', (wrap) => enableCopy(wrap, code_el), un_li)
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

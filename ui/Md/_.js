import './_.styl'
import '../Lg/_.js'
import {
  $a,
  $add,
  $attr,
  $b,
  $blank,
  $div,
  $img,
  $new,
  $rm,
  $span,
  $txt,
  $un,
  $unPush,
  $unRoot
} from '../dom/_.js'
import preload from '../preload/_.js'
import enhance from './enhance.js'
import block from '../Code/block.js'
import {
  C_ROOT,
  anchorAdd,
  enableCopy,
  enableMermaid,
  mdHydrate as hydrate
} from './hydrate.js'
import { mdBrief } from '../markdown/_.js'
import { parseBody } from '../markdown/block.js'
import { slugify } from '../markdown/char.js'
import { inlinePlain } from '../markdown/html.js'
import { isExtUrl, resolveHref, resolveImg } from '../markdown/url.js'
import {
  ALIGN_CLASS,
  MD_DEFAULT,
  N_ALERT,
  N_BR,
  N_CHECK,
  N_CODE,
  N_DEL,
  N_EM,
  N_H,
  N_HR,
  N_HTML,
  N_IMG,
  N_INLINE_CODE,
  N_LINK,
  N_MATH_BLOCK,
  N_MATH_INLINE,
  N_OL,
  N_P,
  N_QUOTE,
  N_RAW_HTML,
  N_STRONG,
  N_TABLE,
  N_TEXT,
  N_UL
} from '../markdown/const.js'

const math = /*#__PURE__*/ preload(() => import('../math/_.js')),
  appendSpan = (parent, cls, text) => {
    const el = $span(cls)
    $txt(el, text)
    $add(parent, el)
    return el
  },
  appendInlines = (parent, node_li, math_slot_li, opt) => {
    for (const n of node_li) {
      const t = n[0]
      if (t === N_TEXT || t === N_RAW_HTML) {
        appendSpan(parent, '', n[1])
      } else if (t === N_INLINE_CODE) {
        const code_el = $new('code')
        $txt(code_el, n[1])
        $add(parent, code_el)
      } else if (t === N_STRONG || t === N_EM || t === N_DEL) {
        const wrap = $new(t === N_STRONG ? 'strong' : t === N_EM ? 'em' : 'del')
        appendInlines(wrap, n[1], math_slot_li, opt)
        $add(parent, wrap)
      } else if (t === N_LINK) {
        const href = resolveHref(n[1], opt.href_prefix, opt.hrefResolve)
        if (href) {
          const link = $a()
          $attr(link, 'href', href)
          if (opt.ext_blank && isExtUrl(href)) $blank(link)
          appendInlines(link, n[2], math_slot_li, opt)
          $add(parent, link)
        } else {
          appendInlines(parent, n[2], math_slot_li, opt)
        }
      } else if (t === N_IMG) {
        const img = $img()
        $attr(
          img,
          'src',
          resolveImg(n[1], opt.href_prefix, opt.src_prefix, opt.hrefResolve)
        )
        $attr(img, 'alt', n[2])
        $add(parent, img)
      } else if (t === N_CHECK) {
        const chk = $new('input')
        $attr(chk, 'type', 'checkbox')
        $attr(chk, 'disabled', '')
        if (n[1]) $attr(chk, 'checked', '')
        $add(parent, chk)
      } else if (t === N_BR) {
        $add(parent, $new('br'))
      } else if (t === N_MATH_INLINE) {
        const slot = $span('MdMath')
        $txt(slot, n[1])
        $add(parent, slot)
        math_slot_li.push([slot, n[1], false])
      }
    }
  },
  mountQuote = (parent, b, codeMount, un_li, math_slot_li, opt, slug_map) => {
    const is_alert = b[0] === N_ALERT,
      q = $new('blockquote', is_alert ? 'q ' + b[1].toLowerCase() : '')
    if (is_alert) {
      const qt = $b('qt')
      $add(qt, $new('i', 'qi'))
      appendSpan(qt, '', b[1])
      $add(q, qt)
    }
    mountBlockList(
      q,
      b[is_alert ? 2 : 1],
      codeMount,
      un_li,
      math_slot_li,
      opt,
      slug_map
    )
    $add(parent, q)
  },
  mountList = (parent, b, codeMount, un_li, math_slot_li, opt, slug_map) => {
    const is_ol = b[0] === N_OL,
      ul = $new(is_ol ? 'ol' : 'ul')
    if (is_ol && b[3] > 1) $attr(ul, 'start', String(b[3]))
    for (const [, sub_li] of b[1]) {
      const li = $new('li')
      if (!b[2] && sub_li.length === 1 && sub_li[0][0] === N_P) {
        appendInlines(li, sub_li[0][1], math_slot_li, opt)
      } else {
        mountBlockList(
          li,
          sub_li,
          codeMount,
          un_li,
          math_slot_li,
          opt,
          slug_map
        )
      }
      $add(ul, li)
    }
    $add(parent, ul)
  },
  mountTable = (parent, b, math_slot_li, opt) => {
    const [, align_li, head_li, row_li] = b,
      tbl = $new('table'),
      thead = $new('thead'),
      tbody = $new('tbody'),
      addRow = (section, tag, cell_li) => {
        const row = $new('tr')
        cell_li.forEach((cell, col) => {
          const el = $new(tag, ALIGN_CLASS[align_li[col]])
          appendInlines(el, cell, math_slot_li, opt)
          $add(row, el)
        })
        $add(section, row)
      }
    addRow(thead, 'th', head_li)
    for (const row of row_li) addRow(tbody, 'td', row)
    $add(tbl, thead, tbody)
    $add(parent, tbl)
  },
  mountBlockList = (
    parent,
    block_li,
    codeMount,
    un_li,
    math_slot_li,
    opt,
    slug_map
  ) => {
    for (const b of block_li) {
      const t = b[0]
      if (t === N_H) {
        const level = b[1],
          h = $new('h' + level)
        appendInlines(h, b[2], math_slot_li, opt)
        if (level >= 2 && opt.heading_ids) {
          const plain = inlinePlain(b[2]).trim(),
            id = slugify(plain, slug_map)
          if (id) {
            $attr(h, 'id', id)
            anchorAdd(h, id, plain)
          }
        }
        $add(parent, h)
      } else if (t === N_P || t === N_HTML) {
        const p = $new('p')
        if (t === N_P) appendInlines(p, b[1], math_slot_li, opt)
        else $txt(p, b[1])
        $add(parent, p)
      } else if (t === N_CODE) {
        const code_host = $div('MdCodeSlot')
        $add(parent, code_host)
        if (codeMount) {
          const [, un_code] = codeMount(code_host, b[2], b[1])
          $unPush(un_li, un_code)
        } else if ((b[1] || '').toLowerCase() === 'mermaid') {
          const wrap = $div('MdMermaid'),
            code_el = block(wrap, b[2], b[1], false, 'MdCode')
          $add(code_host, wrap)
          un_li.push(enableMermaid(wrap, code_el.parentNode, b[2]))
        } else {
          const wrap = $div('MdCodeWrap')
          $add(code_host, wrap)
          un_li.push(enableCopy(wrap, block(wrap, b[2], b[1], false, 'MdCode')))
        }
      } else if (t === N_HR) {
        $add(parent, $new('hr'))
      } else if (t === N_QUOTE || t === N_ALERT) {
        mountQuote(parent, b, codeMount, un_li, math_slot_li, opt, slug_map)
      } else if (t === N_UL || t === N_OL) {
        mountList(parent, b, codeMount, un_li, math_slot_li, opt, slug_map)
      } else if (t === N_TABLE) {
        mountTable(parent, b, math_slot_li, opt)
      } else if (t === N_MATH_BLOCK) {
        const box = $div('MdMath MdMathBlock')
        $txt(box, b[1])
        $add(parent, box)
        math_slot_li.push([box, b[1], true])
      }
    }
  }

// Reuse the same title extraction as the standalone parser.
export const mdSplit = mdBrief,
  mdHydrate = hydrate,
  // Render safe DOM markdown nodes inside host with embedded Code blocks and lazy MathML
  mdRender = (host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle) => {
    const [title, body] = mdBrief(md_text)
    onTitle?.(title)
    if (!body) return () => {}
    const { block_li, has_math } = parseBody(body),
      un_li = [],
      math_slot_li = [],
      prev_len = host.children.length

    mountBlockList(
      host,
      block_li,
      codeMount,
      un_li,
      math_slot_li,
      opt,
      opt.heading_ids ? new Map() : null
    )

    const added_li = []
    let index = 0
    for (const child of host.children) {
      if (index++ >= prev_len) added_li.push(child)
    }
    if (has_math) {
      for (const [slot, tex, is_block] of math_slot_li) {
        const show = (render) => {
          try {
            slot.innerHTML = render(tex, is_block)
          } catch {
            $txt(slot, tex)
          }
        }
        if (opt.mathRender) show(opt.mathRender)
        else
          $unPush(
            un_li,
            enhance(slot, math, ({ default: render }) => show(render))
          )
      }
    }
    return $un(un_li, () => added_li.forEach($rm))
  }

// Mount Markdown viewer component and return [setMd, unmount]
export default (dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle) => {
  const root = $div(C_ROOT)
  $add(dom, root)

  let un_body = mdRender(root, md_text, codeMount, opt, onTitle)

  const setMd = (next_md, next_opt = opt) => {
    un_body()
    un_body = mdRender(root, next_md, codeMount, next_opt, onTitle)
  }

  return [setMd, $unRoot(root, [() => un_body()])]
}

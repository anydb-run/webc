import './_.styl'
import '../Lg/_.js'
import {
  $a,
  $add,
  $attr,
  $b,
  $div,
  $has,
  $img,
  $ins,
  $new,
  $rm,
  $span,
  $txt,
  $un
} from '../dom/_.js'
import Code from '../Code/_.js'
import Copy from '../Copy/_.js'
import { mdBrief, parse } from '../markdown/_.js'
import { slugify } from '../markdown/char.js'
import { inlinePlain } from '../markdown/html.js'
import { isExtUrl, mdConf, resolveHref } from '../markdown/url.js'
import {
  ALIGN_CLASS,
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

const C_ROOT = 'Md',
  C_ANCHOR = 'MdA',
  anchorAdd = (h, id, label) => {
    const a = $a(C_ANCHOR)
    $attr(a, 'href', '#' + id)
    if (label) $attr(a, 'aria-label', label)
    $add(h, a)
    return a
  },
  appendSpan = (parent, cls, text) => {
    const el = $span(cls)
    $txt(el, text)
    $add(parent, el)
    return el
  },
  appendInlines = (parent, node_li, math_slot_li, opt = {}) => {
    for (const n of node_li || []) {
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
        const href = resolveHref(n[1], {
          href_prefix: opt.href_prefix,
          src_prefix: opt.src_prefix,
          hrefResolve: opt.hrefResolve
        })
        if (href) {
          const link = $a()
          $attr(link, 'href', href)
          if (opt.ext_blank && isExtUrl(href)) {
            $attr(link, 'target', '_blank')
            $attr(link, 'rel', 'noopener noreferrer')
          }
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
          resolveHref(n[1], {
            href_prefix: opt.href_prefix,
            src_prefix: opt.src_prefix,
            hrefResolve: opt.hrefResolve,
            is_img: true
          })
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
      if (b[1]) appendSpan(qt, '', b[1])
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
      if (sub_li.length === 1 && sub_li[0][0] === N_P) {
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
      hdr = $new('tr'),
      tbody = $new('tbody')
    head_li.forEach((cell, col) => {
      const th = $new('th', ALIGN_CLASS[align_li[col]] || '')
      appendInlines(th, cell, math_slot_li, opt)
      $add(hdr, th)
    })
    $add(thead, hdr)
    for (const row of row_li) {
      const tr = $new('tr')
      row.forEach((cell, col) => {
        const td = $new('td', ALIGN_CLASS[align_li[col]] || '')
        appendInlines(td, cell, math_slot_li, opt)
        $add(tr, td)
      })
      $add(tbody, tr)
    }
    $add(tbl, thead, tbody)
    $add(parent, tbl)
  },
  mountBlockList = (
    parent,
    block_li,
    codeMount,
    un_li,
    math_slot_li,
    opt = {},
    slug_map = null
  ) => {
    for (const b of block_li) {
      const t = b[0]
      if (t === N_H) {
        const level = b[1],
          h = $new('h' + level)
        appendInlines(h, b[2], math_slot_li, opt)
        if (level >= 2 && opt.heading_ids !== false && slug_map) {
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
        const [, un_code] = codeMount(code_host, b[2], b[1])
        if (typeof un_code === 'function') un_li.push(un_code)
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

// Extract first H1 heading as brief and return [brief, body]
export { mdBrief as mdSplit } from '../markdown/_.js'

// Attach floating Copy buttons and hover-only hash anchors onto pre-rendered SSG .Md content
export const mdHydrate = (root) => {
    if (!root?.querySelectorAll) return () => {}
    const un_li = []
    for (const pre of root.querySelectorAll('pre.MdCode')) {
      if ($has(pre.parentNode, 'MdCodeWrap')) continue
      const wrap = $div('MdCodeWrap'),
        code_el = pre.querySelector('code'),
        code_txt = (code_el || pre).textContent || ''
      $ins(pre.parentNode, wrap, pre)
      $add(wrap, pre)
      const copy_box = $div('MdCodeCopy')
      $add(wrap, copy_box)
      const un_copy = Copy(copy_box, () => code_txt)
      if (typeof un_copy === 'function') un_li.push(un_copy)
    }
    const head_sel = $has(root, C_ROOT)
      ? 'h2[id], h3[id], h4[id], h5[id]'
      : '.' +
        C_ROOT +
        ' h2[id], .' +
        C_ROOT +
        ' h3[id], .' +
        C_ROOT +
        ' h4[id], .' +
        C_ROOT +
        ' h5[id]'
    for (const h of root.querySelectorAll(head_sel)) {
      const id = h.getAttribute?.('id')
      if (!id || h.querySelector?.('.' + C_ANCHOR)) continue
      const a = anchorAdd(h, id, (h.textContent || '').trim())
      un_li.push(() => $rm(h, a))
    }
    return $un(un_li)
  },
  // Render safe DOM markdown nodes inside host with embedded Code blocks, [[MD_XXX, val]] config, and lazy MathML
  mdRender = (host, md_text = '', { codeMount = Code, conf_li = [] } = {}) => {
    const [, body] = mdBrief(md_text),
      un_li = [],
      math_slot_li = [],
      prev_len = host.children?.length ?? 0

    if (!body) return () => {}

    const { block_li, has_math } = parse(body),
      opt = mdConf(conf_li)
    mountBlockList(
      host,
      block_li,
      codeMount,
      un_li,
      math_slot_li,
      opt,
      new Map()
    )

    const added_li = host.children ? [...host.children].slice(prev_len) : []
    let active = true

    if (
      has_math &&
      math_slot_li.length > 0 &&
      typeof document !== 'undefined'
    ) {
      const mountMath = async () => {
        try {
          const { default: mathml, mathFontEnsure } =
            await import('../math/_.js')
          if (!active) return
          mathFontEnsure()
          for (const [slot, tex, is_block] of math_slot_li) {
            if ('innerHTML' in slot) slot.innerHTML = mathml(tex, is_block)
          }
        } catch {}
      }
      void mountMath()
    }

    return $un(
      [
        () => {
          active = false
        },
        ...un_li
      ],
      () => added_li.forEach((el) => $rm(host, el))
    )
  }

// Mount Markdown viewer component and return [setMd, unmount]
export default (dom, md_text = '', { codeMount = Code, conf_li = [] } = {}) => {
  const root = $div(C_ROOT)
  $add(dom, root)

  let un_body = mdRender(root, md_text, { codeMount, conf_li })

  const setMd = (next_md, next_opt = { codeMount, conf_li }) => {
    un_body()
    un_body = mdRender(root, next_md, next_opt)
  }

  return [setMd, $un([() => un_body()], () => $rm(dom, root))]
}

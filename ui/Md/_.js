import './_.styl'
import { $add, $a, $attr, $div, $new, $rm, $span, $txt } from '@webc.site/web'
import Code from '../Code/_.js'
import Copy from '../Copy/_.js'
import { mdBrief, parse } from '../markdown/_.js'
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
  HEAD_CLS = ['', 'MdH2', 'MdH2', 'MdH3', 'MdH4', 'MdH4', 'MdH4'],
  appendSpan = (parent, cls, text) => {
    const el = $span(cls)
    $txt(el, text)
    $add(parent, el)
    return el
  },
  appendInlines = (parent, node_li, math_slot_li, opt = {}) => {
    for (const n of node_li || []) {
      const t = n[0]
      if (t === N_TEXT) {
        appendSpan(parent, '', n[1])
      } else if (t === N_INLINE_CODE) {
        const code_el = $new('code', 'MdInlineCode')
        $txt(code_el, n[1])
        $add(parent, code_el)
      } else if (t === N_STRONG || t === N_EM || t === N_DEL) {
        const cls = t === N_STRONG ? 'MdB' : t === N_EM ? 'MdI' : 'MdDel',
          wrap = $span(cls)
        appendInlines(wrap, n[1], math_slot_li, opt)
        $add(parent, wrap)
      } else if (t === N_LINK) {
        const href = resolveHref(
          n[1],
          opt.href_prefix,
          opt.src_prefix,
          opt.hrefResolve,
          false
        )
        if (href) {
          const link = $a('MdLink')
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
        const img = $new('img', 'MdImg')
        $attr(
          img,
          'src',
          resolveHref(
            n[1],
            opt.href_prefix,
            opt.src_prefix,
            opt.hrefResolve,
            true
          )
        )
        $attr(img, 'alt', n[2])
        $add(parent, img)
      } else if (t === N_CHECK) {
        const box = $span(n[1] ? 'MdChk On' : 'MdChk')
        $txt(box, n[1] ? '☑ ' : '☐ ')
        $add(parent, box)
      } else if (t === N_BR) {
        appendSpan(parent, 'MdBr', '\n')
      } else if (t === N_MATH_INLINE) {
        const slot = $span('MdMath')
        $txt(slot, n[1])
        $add(parent, slot)
        math_slot_li.push([slot, n[1], false])
      } else if (t === N_RAW_HTML) {
        const s = $span()
        $txt(s, n[1])
        $add(parent, s)
      }
    }
  },
  mountBlockList = (
    parent,
    block_li,
    codeMount,
    un_li,
    math_slot_li,
    opt = {}
  ) => {
    for (const b of block_li) {
      const t = b[0]
      if (t === N_H) {
        const h = $div(HEAD_CLS[b[1]] || 'MdH4')
        appendInlines(h, b[2], math_slot_li, opt)
        $add(parent, h)
      } else if (t === N_P) {
        const p = $div('MdP')
        appendInlines(p, b[1], math_slot_li, opt)
        $add(parent, p)
      } else if (t === N_CODE) {
        const code_host = $div('MdCodeSlot')
        $add(parent, code_host)
        const [, un_code] = codeMount(code_host, b[2], b[1])
        if (typeof un_code === 'function') un_li.push(un_code)
      } else if (t === N_HR) {
        $add(parent, $div('MdHr'))
      } else if (t === N_QUOTE || t === N_ALERT) {
        const is_alert = t === N_ALERT,
          q = $div(is_alert ? 'MdQuote q ' + b[1].toLowerCase() : 'MdQuote')
        if (is_alert) {
          const qt = $div('qt')
          $add(qt, $span('qi'))
          $add(q, qt)
        }
        mountBlockList(
          q,
          b[is_alert ? 2 : 1],
          codeMount,
          un_li,
          math_slot_li,
          opt
        )
        $add(parent, q)
      } else if (t === N_UL || t === N_OL) {
        const ul = $div(t === N_OL ? 'MdOl' : 'MdUl')
        for (const [, sub_li] of b[1]) {
          const li = $div('MdLi')
          if (sub_li.length === 1 && sub_li[0][0] === N_P) {
            appendInlines(li, sub_li[0][1], math_slot_li, opt)
          } else {
            mountBlockList(li, sub_li, codeMount, un_li, math_slot_li, opt)
          }
          $add(ul, li)
        }
        $add(parent, ul)
      } else if (t === N_TABLE) {
        const [, align_li, head_li, row_li] = b,
          tbl = $div('MdTbl'),
          hdr = $div('MdTr MdTrHead')
        head_li.forEach((cell, col) => {
          const th = $div('MdTh ' + (ALIGN_CLASS[align_li[col]] || ''))
          appendInlines(th, cell, math_slot_li, opt)
          $add(hdr, th)
        })
        $add(tbl, hdr)
        for (const row of row_li) {
          const tr = $div('MdTr')
          row.forEach((cell, col) => {
            const td = $div('MdTd ' + (ALIGN_CLASS[align_li[col]] || ''))
            appendInlines(td, cell, math_slot_li, opt)
            $add(tr, td)
          })
          $add(tbl, tr)
        }
        $add(parent, tbl)
      } else if (t === N_MATH_BLOCK) {
        const box = $div('MdMath MdMathBlock')
        $txt(box, b[1])
        $add(parent, box)
        math_slot_li.push([box, b[1], true])
      } else if (t === N_HTML) {
        const div = $div('MdP')
        $txt(div, b[1])
        $add(parent, div)
      }
    }
  }

// Extract first H1 heading as brief and return [brief, body]
export const mdSplit = (md_text = '') => {
    const [brief, body] = mdBrief(md_text)
    return [brief, body]
  },
  // Attach floating Copy buttons onto pre-rendered SSG <pre class="MdCode"> blocks
  mdHydrate = (root) => {
    if (!root?.querySelectorAll) return () => {}
    const un_li = []
    for (const pre of root.querySelectorAll('pre.MdCode')) {
      if (pre.parentNode?.className?.includes('MdCodeWrap')) continue
      const wrap = $div('MdCodeWrap'),
        code_el = pre.querySelector('code'),
        code_txt = (code_el || pre).textContent || ''
      pre.parentNode?.insertBefore?.(wrap, pre)
      $add(wrap, pre)
      const copy_box = $div('MdCodeCopy')
      $add(wrap, copy_box)
      const un_copy = Copy(copy_box, () => code_txt)
      if (typeof un_copy === 'function') un_li.push(un_copy)
    }
    return () => {
      for (let i = un_li.length - 1; i >= 0; --i) un_li[i]()
    }
  },
  // Render safe DOM markdown nodes inside host with embedded Code blocks, [[MD_XXX, val]] config, and lazy MathML
  mdRender = (host, md_text = '', codeMount = Code, conf_li = []) => {
    const [, body] = mdSplit(md_text),
      un_li = [],
      math_slot_li = [],
      prev_len = host.children?.length ?? 0

    if (!body) return () => {}

    const { block_li, has_math } = parse(body),
      opt = mdConf(conf_li)
    mountBlockList(host, block_li, codeMount, un_li, math_slot_li, opt)

    const added_li = host.children ? host.children.slice(prev_len) : []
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

    return () => {
      active = false
      un_li.forEach((un) => un())
      added_li.forEach((el) => $rm(host, el))
    }
  }

// Mount Markdown viewer component and return [setMd, unmount]
export default (dom, md_text = '', codeMount = Code, conf_li = []) => {
  const root = $div(C_ROOT)
  $add(dom, root)

  let un_body = mdRender(root, md_text, codeMount, conf_li)

  const setMd = (next_md, next_conf_li = conf_li) => {
    un_body()
    un_body = mdRender(root, next_md, codeMount, next_conf_li)
  }

  let mounted = true
  const unmount = () => {
    if (!mounted) return
    mounted = false
    un_body()
    $rm(dom, root)
  }

  return [setMd, unmount]
}

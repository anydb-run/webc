import { $a, $add, $attr, $div, $new, $span, $txt } from '@webc.site/web'

const SAFE_URL_RE = /^(https?:\/\/|\/)/,
  INLINE_RE = /`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)/g,
  inlineAppend = (parent, text) => {
    let cursor = 0
    INLINE_RE.lastIndex = 0
    for (;;) {
      const m = INLINE_RE.exec(text)
      if (!m) break
      if (m.index > cursor) {
        const plain = $span()
        $txt(plain, text.slice(cursor, m.index))
        $add(parent, plain)
      }
      if (m[1] !== undefined) {
        const code_el = $new('code', 'MdInlineCode')
        $txt(code_el, m[1])
        $add(parent, code_el)
      } else {
        const label = m[2],
          href = m[3].trim()
        if (SAFE_URL_RE.test(href)) {
          const link = $a('MdLink')
          $attr(link, 'href', href)
          if (href.startsWith('http')) {
            $attr(link, 'target', '_blank')
            $attr(link, 'rel', 'noopener noreferrer')
          }
          $txt(link, label)
          $add(parent, link)
        } else {
          const plain = $span()
          $txt(plain, label)
          $add(parent, plain)
        }
      }
      cursor = m.index + m[0].length
    }
    if (cursor < text.length) {
      const tail = $span()
      $txt(tail, text.slice(cursor))
      $add(parent, tail)
    }
  }

// Extract first H1 heading as brief and return [brief, body]
export const mdSplit = (md_text = '') => {
    const line_li = String(md_text).replaceAll('\r\n', '\n').split('\n')
    for (let i = 0; i < line_li.length; ++i) {
      const trimmed = line_li[i].trim()
      if (!trimmed) continue
      if (trimmed.startsWith('# ')) {
        const rest = [...line_li.slice(0, i), ...line_li.slice(i + 1)]
          .join('\n')
          .trim()
        return [trimmed.slice(2).trim(), rest]
      }
      break
    }
    return ['', String(md_text).trim()]
  },
  // Render safe DOM markdown nodes with embedded Copy buttons for code blocks
  mdRender = (host, md_text, Copy) => {
    host.textContent = ''
    const [, body] = mdSplit(md_text),
      un_li = []

    if (!body) return () => {}

    const line_li = body.split('\n')
    let code_li = null,
      code_lang = '',
      ul_el = null

    const flushUl = () => {
      ul_el = null
    }

    for (let i = 0; i < line_li.length; ++i) {
      const raw = line_li[i],
        trimmed = raw.trim()

      if (code_li !== null) {
        if (trimmed.startsWith('```')) {
          const box = $div('MdCode'),
            pre = $new('pre'),
            code = $new('code'),
            text = code_li.join('\n')
          if (code_lang) $attr(code, 'data-lang', code_lang)
          $txt(code, text)
          $add(pre, code)
          $add(box, pre)
          if (Copy) {
            const slot = $div('MdCodeCopy')
            $add(box, slot)
            un_li.push(Copy(slot, () => text))
          }
          $add(host, box)
          code_li = null
          code_lang = ''
        } else {
          code_li.push(raw)
        }
        continue
      }

      if (trimmed.startsWith('```')) {
        flushUl()
        code_li = []
        code_lang = trimmed.slice(3).trim()
        continue
      }

      if (!trimmed) {
        flushUl()
        continue
      }

      if (trimmed.startsWith('### ')) {
        flushUl()
        const h3 = $div('MdH3')
        inlineAppend(h3, trimmed.slice(4).trim())
        $add(host, h3)
        continue
      }

      if (trimmed.startsWith('## ')) {
        flushUl()
        const h2 = $div('MdH2')
        inlineAppend(h2, trimmed.slice(3).trim())
        $add(host, h2)
        continue
      }

      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        if (!ul_el) {
          ul_el = $div('MdUl')
          $add(host, ul_el)
        }
        const li = $div('MdLi')
        inlineAppend(li, trimmed.slice(2).trim())
        $add(ul_el, li)
        continue
      }

      flushUl()
      const p = $div('MdP')
      inlineAppend(p, trimmed)
      $add(host, p)
    }

    return () => {
      for (let i = 0; i < un_li.length; ++i) un_li[i]()
    }
  }

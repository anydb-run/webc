import './_.styl'
import { $a, $add, $attr, $div, $new, $rm, $span, $txt } from '@webc.site/web'
import Code from '../Code/_.js'

const C_ROOT = 'Md',
  SAFE_URL_RE = /^(https?:\/\/|\/)/,
  INLINE_RE = /`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)/g,
  HEAD_MAP = [
    ['#### ', 'MdH4'],
    ['### ', 'MdH3'],
    ['## ', 'MdH2']
  ],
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
  // Render safe DOM markdown nodes inside host with embedded Code blocks
  mdRender = (host, md_text = '', codeMount = Code) => {
    const [, body] = mdSplit(md_text),
      un_li = [],
      node_li = [],
      addTop = (el) => {
        $add(host, el)
        node_li.push(el)
      }

    if (!body) return () => {}

    const line_li = body.split('\n')
    let code_li = null,
      code_lang = '',
      ul_el = null,
      quote_el = null

    const flush = () => {
      ul_el = null
      quote_el = null
    }

    for (const raw of line_li) {
      const trimmed = raw.trim()

      if (code_li !== null) {
        if (trimmed.startsWith('```')) {
          const code_host = $div('MdCodeSlot')
          addTop(code_host)
          const [, un_code] = codeMount(
            code_host,
            code_li.join('\n'),
            code_lang
          )
          if (typeof un_code === 'function') un_li.push(un_code)
          code_li = null
          code_lang = ''
        } else {
          code_li.push(raw)
        }
        continue
      }

      if (trimmed.startsWith('```')) {
        flush()
        code_li = []
        code_lang = trimmed.slice(3).trim()
        continue
      }

      if (!trimmed) {
        flush()
        continue
      }

      if (trimmed === '---' || trimmed === '***') {
        flush()
        addTop($div('MdHr'))
        continue
      }

      const head = HEAD_MAP.find(([prefix]) => trimmed.startsWith(prefix))
      if (head) {
        flush()
        const h = $div(head[1])
        inlineAppend(h, trimmed.slice(head[0].length).trim())
        addTop(h)
        continue
      }

      if (trimmed.startsWith('> ')) {
        ul_el = null
        if (!quote_el) {
          quote_el = $div('MdQuote')
          addTop(quote_el)
        }
        const qp = $div('MdP')
        inlineAppend(qp, trimmed.slice(2).trim())
        $add(quote_el, qp)
        continue
      }

      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        quote_el = null
        if (!ul_el) {
          ul_el = $div('MdUl')
          addTop(ul_el)
        }
        const li = $div('MdLi')
        inlineAppend(li, trimmed.slice(2).trim())
        $add(ul_el, li)
        continue
      }

      flush()
      const p = $div('MdP')
      inlineAppend(p, trimmed)
      addTop(p)
    }

    return () => {
      un_li.forEach((un) => un())
      node_li.forEach((el) => $rm(host, el))
    }
  }

// Mount Markdown viewer component and return [setMd, unmount]
export default (dom, md_text = '', codeMount = Code) => {
  const root = $div(C_ROOT)
  $add(dom, root)

  let un_body = mdRender(root, md_text, codeMount)

  const setMd = (next_md) => {
    un_body()
    un_body = mdRender(root, next_md, codeMount)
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

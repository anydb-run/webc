import { escHtml, slugify } from './char.js'
import { isExtUrl, mdConf, resolveHref } from './url.js'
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
} from './const.js'

const inlinePlain = (node_li) => {
    let out = ''
    for (const n of node_li || []) {
      const t = n[0]
      if (t === N_TEXT || t === N_INLINE_CODE || t === N_MATH_INLINE) {
        out += n[1]
      } else if (t === N_EM || t === N_STRONG || t === N_DEL) {
        out += inlinePlain(n[1])
      } else if (t === N_LINK) {
        out += inlinePlain(n[2])
      } else if (t === N_IMG) {
        out += n[2]
      } else if (t === N_BR) {
        out += ' '
      }
    }
    return out
  },
  renderInlines = (node_li, opt) => {
    let out = ''
    for (const n of node_li || []) {
      const t = n[0]
      if (t === N_TEXT) {
        out += escHtml(n[1])
      } else if (t === N_INLINE_CODE) {
        out += '<code>' + escHtml(n[1]) + '</code>'
      } else if (t === N_EM) {
        out += '<em>' + renderInlines(n[1], opt) + '</em>'
      } else if (t === N_STRONG) {
        out += '<strong>' + renderInlines(n[1], opt) + '</strong>'
      } else if (t === N_DEL) {
        out += '<del>' + renderInlines(n[1], opt) + '</del>'
      } else if (t === N_LINK) {
        const href = resolveHref(
            n[1],
            opt.href_prefix,
            opt.src_prefix,
            opt.hrefResolve,
            false
          ),
          inner = renderInlines(n[2], opt),
          title = n[3] ? ' title="' + escHtml(n[3]) + '"' : '',
          ext =
            href && opt.ext_blank && isExtUrl(href)
              ? ' target="_blank" rel="noopener noreferrer"'
              : ''
        if (href) {
          out +=
            '<a href="' +
            escHtml(href) +
            '"' +
            title +
            ext +
            '>' +
            inner +
            '</a>'
        } else {
          out += '<a>' + inner + '</a>'
        }
      } else if (t === N_IMG) {
        const src = resolveHref(
            n[1],
            opt.href_prefix,
            opt.src_prefix,
            opt.hrefResolve,
            true
          ),
          title = n[3] ? ' title="' + escHtml(n[3]) + '"' : ''
        out +=
          '<img src="' +
          escHtml(src) +
          '" alt="' +
          escHtml(n[2]) +
          '"' +
          title +
          '>'
      } else if (t === N_BR) {
        out += n[1] || opt.breaks ? '<br>' : '\n'
      } else if (t === N_CHECK) {
        out += n[1]
          ? '<input type="checkbox" disabled checked> '
          : '<input type="checkbox" disabled> '
      } else if (t === N_RAW_HTML) {
        out += n[1]
      } else if (t === N_MATH_INLINE) {
        out += opt.mathRender
          ? opt.mathRender(n[1], false)
          : '<span class="MdMath">' + escHtml(n[1]) + '</span>'
      }
    }
    return out
  },
  renderBlocks = (block_li, opt, state) => {
    const out_li = []
    for (const b of block_li) {
      const t = b[0]
      if (t === N_H) {
        const level = b[1],
          plain = inlinePlain(b[2]).trim()
        if (level === 1 && !state.h1_seen) {
          state.h1_seen = true
          if (!state.title) state.title = plain
          if (opt.strip_h1) continue
        }
        const id = slugify(plain, state.slug_map)
        if (level >= 2 || !opt.strip_h1) {
          state.toc_li.push({ level, id, text: plain })
        }
        const id_attr = opt.heading_ids ? ' id="' + escHtml(id) + '"' : ''
        out_li.push(
          '<h' +
            level +
            id_attr +
            '>' +
            renderInlines(b[2], opt) +
            '</h' +
            level +
            '>'
        )
      } else if (t === N_P) {
        if (!state.desc) {
          const d = inlinePlain(b[1]).trim()
          if (d) state.desc = d.length > 180 ? d.slice(0, 177) + '...' : d
        }
        out_li.push('<p>' + renderInlines(b[1], opt) + '</p>')
      } else if (t === N_CODE) {
        const lang = b[1],
          cls = lang ? ' class="language-' + escHtml(lang) + '"' : '',
          data_lang = lang ? ' data-lang="' + escHtml(lang) + '"' : ''
        out_li.push(
          '<pre class="MdCode"' +
            data_lang +
            '><code' +
            cls +
            '>' +
            escHtml(b[2]) +
            '</code></pre>'
        )
      } else if (t === N_HR) {
        out_li.push('<hr>')
      } else if (t === N_HTML) {
        out_li.push(b[1])
      } else if (t === N_MATH_BLOCK) {
        out_li.push(
          opt.mathRender
            ? opt.mathRender(b[1], true)
            : '<div class="MdMath">' + escHtml(b[1]) + '</div>'
        )
      } else if (t === N_QUOTE) {
        out_li.push(
          '<blockquote>' + renderBlocks(b[1], opt, state) + '</blockquote>'
        )
      } else if (t === N_ALERT) {
        const kind = b[1],
          low = kind.toLowerCase()
        out_li.push(
          '<blockquote class="q ' +
            low +
            '"><b class="qt"><i class="qi"></i>' +
            kind +
            '</b>' +
            renderBlocks(b[2], opt, state) +
            '</blockquote>'
        )
      } else if (t === N_UL || t === N_OL) {
        const tag = t === N_OL ? 'ol' : 'ul',
          start_attr = t === N_OL && b[3] > 1 ? ' start="' + b[3] + '"' : '',
          loose = b[2],
          li_html = b[1]
            .map(([, sub]) => {
              if (!loose && sub.length === 1 && sub[0][0] === N_P) {
                return '<li>' + renderInlines(sub[0][1], opt) + '</li>'
              }
              return '<li>' + renderBlocks(sub, opt, state) + '</li>'
            })
            .join('')
        out_li.push('<' + tag + start_attr + '>' + li_html + '</' + tag + '>')
      } else if (t === N_TABLE) {
        const [, align_li, head_li, row_li] = b,
          th_html = head_li
            .map((cell, col) => {
              const cls = ALIGN_CLASS[align_li[col]]
              return (
                '<th' +
                (cls ? ' class="' + cls + '"' : '') +
                '>' +
                renderInlines(cell, opt) +
                '</th>'
              )
            })
            .join(''),
          tr_html = row_li
            .map(
              (r) =>
                '<tr>' +
                r
                  .map((cell, col) => {
                    const cls = ALIGN_CLASS[align_li[col]]
                    return (
                      '<td' +
                      (cls ? ' class="' + cls + '"' : '') +
                      '>' +
                      renderInlines(cell, opt) +
                      '</td>'
                    )
                  })
                  .join('') +
                '</tr>'
            )
            .join('')
        out_li.push(
          '<table><thead><tr>' +
            th_html +
            '</tr></thead><tbody>' +
            tr_html +
            '</tbody></table>'
        )
      }
    }
    return out_li.join('\n')
  }

// Render parsed AST blocks into semantic HTML plus extracted title, desc, and TOC
export const blocksToHtml = (parsed, conf_li = []) => {
  const opt = mdConf(conf_li),
    state = {
      title: String(parsed.meta?.title || ''),
      desc: String(parsed.meta?.desc || parsed.meta?.description || ''),
      h1_seen: false,
      toc_li: [],
      slug_map: new Map()
    },
    html = renderBlocks(parsed.block_li, opt, state)

  return {
    html,
    title: state.title,
    desc: state.desc,
    toc_li: state.toc_li,
    meta: parsed.meta,
    has_math: parsed.has_math
  }
}

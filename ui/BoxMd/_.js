import './_.styl'
import { $i18n, onLang } from '../$i18n/_.js'
import { boxDialog } from '../Box/_.js'
import { lazyDialog } from '../lazyMount/_.js'
import { $add, $attr, $div, $ins, $one, $new, $txt, $un } from '../dom/_.js'

const textLoad = async (path, signal) => {
    const { langFetch } = await import('../net/_.js')
    signal.throwIfAborted()
    const res = await langFetch(path, { signal })
    if (!res.ok) throw res
    return res.text()
  },
  contentMount = (body, card, path, result) => {
    const [text, { default: Md }, { mdOptions }, { default: Scroll }] = result,
      [inner, sync, drop] = Scroll(body, 'v', 'Fit'),
      host = $div('BoxMdContent'),
      opt = mdOptions()
        .setHeadingIds(false)
        .setPrefix(path.slice(0, path.lastIndexOf('/') + 1))
    $add(inner, host)
    const [, unmount] = Md(host, text, undefined, opt, (heading) => {
      if (!heading) return
      const h = $new('h2', 'BoxMdTitle')
      $txt(h, heading)
      $ins(host, h, host.children[0])
      $attr(card, 'aria-label', heading)
    })
    sync()
    return $un([drop, unmount])
  },
  render = (url, card) => {
    let drop, title
    const off = $i18n((document_title) => {
        title = document_title
        if (!$one(card, 'BoxMdTitle')) $attr(card, 'aria-label', title)
      }),
      un_lang = onLang((lang) => {
        drop?.()
        const path = url.replaceAll('$LANG', lang)
        $attr(card, 'aria-label', title)
        drop = lazyDialog(
          card,
          (signal) =>
            Promise.all([
              textLoad(path, signal),
              import('../Md/_.js'),
              import('../markdown/_.js'),
              import('../Scroll/_.js')
            ]),
          (result) => {
            const body = $div('BoxBody')
            $add(card, body)
            return contentMount(body, card, path, result)
          },
          (btn) => {
            const box = $div('LoadBox')
            $add(card, box)
            return $i18n((failed, retry) => {
              $txt(box, failed)
              $txt(btn, retry)
              $add(box, btn)
            })
          }
        )
      })
    return $un([() => drop?.(), off, un_lang])
  }

export const mdDialog = (url, dom) =>
  boxDialog(render.bind(null, url), 'BoxMd Wide', dom)

export default (url, dom) => mdDialog(url, dom)[0]

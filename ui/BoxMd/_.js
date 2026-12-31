import './_.styl'
import { $i18n, onLang } from '../$i18n/_.js'
import { boxDialog } from '../Box/_.js'
import { loadDefault, loadGroup } from '../preload/_.js'
import { lazyDialog } from '../lazyMount/_.js'
import { $add, $attr, $div, $one, $txt, $un } from '../dom/_.js'

const loadContent = /*#__PURE__*/ loadDefault(() => import('./content.js')),
  render = (load, card) => {
    let drop, title
    const off = $i18n((document_title) => {
        title = document_title
        if (!$one(card, 'BoxTitle')) $attr(card, 'aria-label', title)
      }),
      un_lang = onLang((lang) => {
        drop?.()
        $attr(card, 'aria-label', title)
        drop = lazyDialog(
          card,
          loadGroup([load.bind(null, lang), loadContent]),
          ([[path, text], mount]) => mount(card, path, text),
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

export const mdDialog = (load, dom) =>
  boxDialog(render.bind(null, load), 'BoxMd Wide', dom)

export default (load, dom) => mdDialog(load, dom)[0]

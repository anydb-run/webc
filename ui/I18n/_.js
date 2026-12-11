import './_.styl'
import '../Btn/_.js'
import { CODE } from '@i18n.site/lang/CODE.js'
import NAME from '@i18n.site/lang/NAME.js'
import byCode from '@i18n.site/lang/byCode.js'
import nameOf from '@i18n.site/lang/nameOf.js'
import {
  $add,
  $btn,
  $div,
  $label,
  $on,
  $rm,
  $span,
  $toggle,
  $txt,
  $un
} from '../dom/_.js'
import { $i18n, LANG_LI, langSet, onLang } from '@webc.site/i18n'
import Box from '../Box/_.js'
import Scroll from '../Scroll/_.js'

const C_ROOT = 'I18n',
  C_TITLE = 'Title',
  C_LIST = 'List',
  C_GRID = 'Grid',
  C_BTN = 'LangBtn',
  C_MAIN = 'Main',
  C_TRIGGER = 'I18nBtn BtnC',
  C_ICO = 'Ico',
  langPairLi = (code_li) => {
    const src_li = code_li?.length ? code_li : LANG_LI.length ? LANG_LI : null
    if (!src_li) return CODE.map((code, i) => [NAME[i], code])
    return src_li.map((code) => [nameOf(byCode(code) ?? code) ?? code, code])
  }

// Open language picker modal with virtual scrollbar backed by @i18n.site/lang
export const i18nOpen = (
  pop_dom,
  code_li,
  { onPick = null, onClose = null } = {}
) => {
  return Box(
    (card, boxClose) => {
      const root = $div(C_ROOT),
        title = $div(C_TITLE),
        grid = $div(C_GRID),
        pair_li = langPairLi(code_li),
        btn_li = [],
        un_li = []

      $add(root, title)
      $add(card, root)

      const [inner, sync, un_scroll] = Scroll(root, {
        axis: 'v',
        cls: C_LIST
      })
      $add(inner, grid)
      un_li.push(un_scroll)

      pair_li.forEach(([label, code]) => {
        const btn = $btn(C_BTN)
        $txt(btn, label)
        $add(grid, btn)
        btn_li.push([btn, code])
        un_li.push(
          $on(btn, 'tap', () => {
            langSet(code)
            onPick?.(code)
            boxClose()
          })
        )
      })

      un_li.push(
        onLang((cur) => {
          const norm = byCode(cur) ?? cur
          btn_li.forEach(([btn, code]) => {
            $toggle(btn, C_MAIN, code === cur || code === norm)
          })
        }),
        $i18n((choose) => $txt(title, choose))
      )

      sync()
      return $un(un_li)
    },
    pop_dom,
    { cls: 'Wide', onClose }
  )
}

// Mount language button trigger that opens i18n picker modal
export default (dom, code_li, pop_dom, { onPick = null } = {}) => {
  const btn = $btn(C_TRIGGER),
    ico = $span(C_ICO)

  $add(btn, ico)
  $add(dom, btn)

  let active_close = null

  const openPop = () => {
      if (active_close) return
      active_close = i18nOpen(pop_dom, code_li, {
        onPick,
        onClose: () => {
          active_close = null
        }
      })
    },
    un_li = [
      $i18n((lang) => $label(btn, lang)),
      $on(btn, 'tap', openPop),
      () => active_close?.()
    ]

  return $un(un_li, () => $rm(dom, btn))
}

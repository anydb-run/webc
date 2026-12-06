import './_.styl'
import '../Btn/_.js'
import { CODE } from '@i18n.site/lang/CODE.js'
import NAME from '@i18n.site/lang/NAME.js'
import byCode from '@i18n.site/lang/byCode.js'
import nameOf from '@i18n.site/lang/nameOf.js'
import {
  $add,
  $attr,
  $btn,
  $div,
  $on,
  $rm,
  $span,
  $toggle,
  $txt
} from '@webc.site/web'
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
    const src_li =
      code_li && code_li.length > 0
        ? code_li
        : LANG_LI.length > 0
          ? LANG_LI
          : null
    if (!src_li) return CODE.map((code, i) => [NAME[i], code])
    return src_li.map((code) => [nameOf(byCode(code) ?? code) ?? code, code])
  }

// Open language picker modal with virtual scrollbar backed by @i18n.site/lang
export const i18nOpen = (pop_dom, code_li, onPick, onClose) =>
  Box(
    (card, boxClose) => {
      const root = $div(C_ROOT),
        title = $div(C_TITLE),
        grid = $div(C_GRID),
        pair_li = langPairLi(code_li),
        btn_li = [],
        un_click_li = []

      $add(root, title)
      $add(card, root)

      const [inner, un_scroll, sync] = Scroll(root, 'v', C_LIST)
      $add(inner, grid)

      pair_li.forEach(([label, code]) => {
        const btn = $btn(C_BTN)
        $txt(btn, label)
        $add(grid, btn)
        btn_li.push([btn, code])
        un_click_li.push(
          $on(btn, 'tap', () => {
            langSet(code)
            onPick?.(code)
            boxClose()
          })
        )
      })

      const syncActive = (cur) => {
          const norm = byCode(cur) ?? cur
          btn_li.forEach(([btn, code]) => {
            $toggle(btn, C_MAIN, code === cur || code === norm)
          })
        },
        un_sub = onLang(syncActive),
        un_i18n = $i18n((choose) => $txt(title, choose))

      sync()

      return () => {
        un_i18n()
        un_sub()
        un_scroll()
        un_click_li.forEach((un) => un())
      }
    },
    pop_dom,
    'Wide',
    onClose
  )

// Mount language button trigger that opens i18n picker modal
export default (dom, code_li, pop_dom, onPick) => {
  const btn = $btn(C_TRIGGER),
    ico = $span(C_ICO)

  $add(btn, ico)
  $add(dom, btn)

  let active_close = null,
    mounted = true

  const openPop = () => {
      if (active_close) return
      active_close = i18nOpen(pop_dom, code_li, onPick, () => {
        active_close = null
      })
    },
    un_i18n = $i18n((lang) => {
      $attr(btn, 'aria-label', lang)
      $attr(btn, 'title', lang)
    }),
    un_tap = $on(btn, 'tap', openPop)

  return () => {
    if (!mounted) return
    mounted = false
    active_close?.()
    un_i18n()
    un_tap()
    $rm(dom, btn)
  }
}

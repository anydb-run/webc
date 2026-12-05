import './_.styl'
import { CODE } from '@i18n.site/lang/CODE.js'
import NAME from '@i18n.site/lang/NAME.js'
import byCode from '@i18n.site/lang/byCode.js'
import nameOf from '@i18n.site/lang/nameOf.js'
import {
  $add,
  $attr,
  $b,
  $cls,
  $div,
  $on,
  $rm,
  $span,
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
  C_TRIGGER = 'I18nBtn',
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

      for (let i = 0; i < pair_li.length; ++i) {
        const [label, code] = pair_li[i],
          btn = $b(C_BTN)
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
      }

      const syncActive = (cur) => {
          const norm = byCode(cur) ?? cur
          for (let i = 0; i < btn_li.length; ++i) {
            const [btn, code] = btn_li[i]
            $cls(
              btn,
              code === cur || code === norm ? C_BTN + ' ' + C_MAIN : C_BTN
            )
          }
        },
        un_sub = onLang(syncActive),
        un_i18n = $i18n((choose) => $txt(title, choose))

      sync()

      return () => {
        un_i18n()
        un_sub()
        un_scroll()
        for (let i = 0; i < un_click_li.length; ++i) un_click_li[i]()
      }
    },
    pop_dom,
    'Wide',
    onClose
  )

// Mount language button trigger that opens i18n picker modal
export default (dom, code_li, pop_dom, onPick) => {
  const btn = $b(C_TRIGGER),
    ico = $span(C_ICO)

  $attr(btn, 'role', 'button')
  $attr(btn, 'tabindex', '0')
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
    un_tap = $on(btn, 'tap', openPop),
    un_key = $on(btn, 'keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault?.()
        openPop()
      }
    })

  return () => {
    if (!mounted) return
    mounted = false
    active_close?.()
    un_i18n()
    un_tap()
    un_key()
    $rm(dom, btn)
  }
}

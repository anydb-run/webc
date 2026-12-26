import { CODE } from '@i18n.site/lang/CODE.js'
import NAME from '@i18n.site/lang/NAME.js'
import byCode from '@i18n.site/lang/byCode.js'
import nameOf from '@i18n.site/lang/nameOf.js'
import { $add, $btn, $div, $toggle, $txt, $un } from '../dom/_.js'
import { onOption } from '../dom/choice.js'
import { $i18n, LANG_LI, setLang, onLang } from '../$i18n/_.js'
import Scroll from '../Scroll/_.js'

const C_ROOT = 'I18n BoxBody',
  C_TITLE = 'Title',
  C_LIST = 'List',
  C_GRID = 'Grid',
  C_BTN = 'Btn Sm LangBtn',
  C_MAIN = 'Main',
  langList = (code_li = []) => {
    if (code_li.length) return code_li
    return LANG_LI.length ? LANG_LI : CODE
  }

export default (card, boxClose, code_li, onPick) => {
  const root = $div(C_ROOT),
    title = $div(C_TITLE),
    grid = $div(C_GRID),
    lang_li = langList(code_li)

  $add(root, title)
  $add(card, root)

  const [inner, sync, un_scroll] = Scroll(root, 'v', C_LIST)
  $add(inner, grid)

  lang_li.forEach((code, idx) => {
    const btn = $btn(C_BTN)
    btn.lang = code
    btn.dir = 'auto'
    $txt(btn, lang_li === CODE ? NAME[idx] : (nameOf(byCode(code)) ?? code))
    $add(grid, btn)
  })
  sync()
  return $un([
    un_scroll,
    onOption(grid, (idx) => {
      const code = lang_li[idx]
      setLang(code)
      onPick?.(code)
      boxClose()
    }),
    onLang((cur) => {
      const norm = byCode(cur)
      lang_li.forEach((code, idx) => {
        $toggle(grid.children[idx], C_MAIN, code === cur || code === norm)
      })
    }),
    $i18n((choose) => $txt(title, choose))
  ])
}

import './_.styl'
import { loadOnce } from '../preload/_.js'
import '../Btn/_.js'
import { $add, $iconBtn, $label, $unRoot } from '../dom/_.js'
import { $i18n } from '../$i18n/_.js'
import Box from '../Box/_.js'
import triggerBind from '../Box/trigger.js'
import { lazyDialog } from '../lazyMount/_.js'

const loadModule = /*#__PURE__*/ loadOnce(() => import('./list.js'))

export const i18nOpen = (pop_dom, code_li, onPick, onClose) =>
  Box(
    (card, close) =>
      lazyDialog(card, loadModule, ({ default: mount }) =>
        mount(card, close, code_li, onPick)
      ),
    pop_dom,
    'Wide',
    onClose
  )

// Mount language button trigger that opens i18n picker modal
export default (dom, code_li, pop_dom, onPick) => {
  const btn = $iconBtn('I18nBtn BtnC')
  $add(dom, btn)

  return $unRoot(btn, [
    $i18n((lang) => $label(btn, lang)),
    triggerBind(btn, loadModule, (reset) =>
      i18nOpen(pop_dom, code_li, onPick, reset)
    )
  ])
}

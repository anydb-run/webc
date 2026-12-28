import './_.styl'
import { loadOnce } from '../preload/_.js'
import '../Btn/_.js'
import { $i18n, LANG, onLang } from '../$i18n/_.js'
import Box from '../Box/_.js'
import triggerBind from '../Box/trigger.js'
import {
  $add,
  $attr,
  $div,
  $hub,
  $iconBtn,
  $label,
  $new,
  $on,
  $onEsc,
  $span,
  $txt,
  $un,
  $unPush
} from '../dom/_.js'
import { isEditable } from '../key/_.js'
import Pop from '../Pop/_.js'
import { lazyView } from '../lazyMount/_.js'

const loadModule = /*#__PURE__*/ loadOnce(() => import('./result.js')),
  shortcutBind = (open) =>
    $hub(document, 'keydown', (e) => {
      if (e.defaultPrevented || e.isComposing) return
      const { key, metaKey, ctrlKey, altKey, target } = e,
        slash = key === '/' && !metaKey && !ctrlKey && !altKey,
        command = (metaKey || ctrlKey) && key.toLowerCase() === 'k'
      if (!command && !(slash && !isEditable(target))) return
      e.preventDefault()
      open()
    })

export const searchOpen = (pop_dom, sourceGet, onPick, onClose, onPushSub) =>
  Box(
    (card, close) => {
      const root = $div('Search BoxBody'),
        head = $div('SearchHead'),
        input = $new('input', 'SearchIpt'),
        clear = $iconBtn('BtnIco ClearBtn'),
        empty_el = $div('SearchEmpty'),
        pick = (item) => {
          onPick?.(item)
          close()
        }

      $attr(input, 'role', 'searchbox')
      $attr(input, 'inputmode', 'search')
      $attr(input, 'placeholder', ' ')
      $attr(input, 'autocomplete', 'off')
      $add(head, $span('SearchIco'), input, clear)
      $add(root, head)
      $add(card, root)

      // Keep the input focused while the renderer and catalog load together.
      const wait = $div('SearchWait')
      $add(root, wait)
      let render, onKey, un_results, drop, ready
      const refresh = () => {
          if (ready) render(input.value)
        },
        reload = () => {
          ready = false
          drop?.()
          drop = lazyView(
            wait,
            (signal) => Promise.all([loadModule(), sourceGet(LANG, signal)]),
            ([{ default: mount }, items]) => {
              if (!render)
                [render, onKey, un_results] = mount(root, empty_el, pick)
              render(input.value, items)
              ready = true
            }
          )
        },
        un_lang = $i18n((placeholder, empty) => {
          $attr(input, 'placeholder', placeholder)
          $attr(input, 'aria-label', placeholder)
          $txt(empty_el, empty)
        }),
        un_clear = $on(clear, 'tap', () => {
          input.value = ''
          refresh()
          input.focus()
        })

      const un_li = [
        () => un_results?.(),
        () => drop?.(),
        onLang(reload),
        un_lang,
        un_clear,
        $on(input, 'input', refresh),
        $on(input, 'keydown', (event) => {
          if (ready) onKey(event)
        }),
        $onEsc(input, close)
      ]
      $unPush(
        un_li,
        onPushSub?.((next) => {
          sourceGet = next
          reload()
        })
      )
      input.focus()
      return $un(un_li)
    },
    pop_dom,
    'Wide SearchBox',
    onClose
  )

export default (dom, pop_dom, onPick) => {
  let tip_el, sourceGet, push
  const btn = $iconBtn('SearchBtn BtnC'),
    onPush = (reload) => {
      push = reload
      return () => {
        push = undefined
      }
    },
    init = (nextGet) => {
      sourceGet = nextGet
      push?.(nextGet)
    },
    [, un_pop] = Pop(
      dom,
      (trig) => $add(trig, btn),
      (tip) => {
        tip_el = tip
      },
      'bottom'
    ),
    un_lang = $i18n((search) => {
      $label(btn, search)
      $txt(tip_el, search + '  /')
    })

  return [
    init,
    $un([
      un_pop,
      un_lang,
      triggerBind(
        btn,
        loadModule,
        (reset) =>
          sourceGet && searchOpen(pop_dom, sourceGet, onPick, reset, onPush),
        shortcutBind
      )
    ])
  ]
}

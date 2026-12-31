import './_.styl'
import { loadDefault, loadGroup } from '../preload/_.js'
import '../Btn/_.js'
import { $i18n, LANG, onLang } from '../$i18n/_.js'
import Box from '../Box/_.js'
import { searchHead, searchTrigger } from './control.js'
import {
  $add,
  $attr,
  $div,
  $txt,
  $on,
  $one,
  $onEsc,
  $un,
  $unPush
} from '../dom/_.js'
import { lazyView } from '../lazyMount/_.js'

const loadModule = /*#__PURE__*/ loadDefault(() => import('./result.js'))

export const searchOpen = (pop_dom, sourceGet, onPick, onClose, onPushSub) =>
  Box(
    (card, close) => {
      const root = $div('Search BoxBody'),
        [input, clear] = searchHead(root),
        wrap = card.parentNode,
        exit = $one(wrap, 'X'),
        empty_el = $div('SearchEmpty'),
        pick = (item) => {
          if (!ready) return
          onPick?.(item)
          close()
        }

      $add(card, root)

      // Keep the input focused while the renderer and catalog load together.
      const wait = $div('SearchWait')
      $add(root, wait)
      let render, onKey, un_results, revealEdge, drop, ready
      const refresh = () => {
          if (ready) render(input.value)
        },
        load = loadGroup([loadModule, (signal) => sourceGet(LANG, signal)]),
        reload = () => {
          ready = false
          drop?.()
          drop = lazyView(wait, load, ([mount, items]) => {
            if (!render)
              [render, onKey, un_results, revealEdge] = mount(
                root,
                empty_el,
                pick
              )
            render(input.value, items)
            ready = true
          })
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
        $on(wrap, 'keydown', (event) => {
          if (event.key !== 'Tab' || event.defaultPrevented) return
          const { target, shiftKey: back } = event
          if (target === (back ? input : exit)) {
            event.preventDefault()
            const next = back ? exit : input
            next.focus()
          } else if (
            ready &&
            target === (back ? exit : input.value ? clear : input)
          ) {
            revealEdge(back)
          }
        }),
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
  let sourceGet, push
  const onPush = (reload) => {
      push = reload
      return () => {
        push = undefined
      }
    },
    init = (nextGet) => {
      sourceGet = nextGet
      push?.(nextGet)
    }
  return [
    init,
    searchTrigger(
      dom,
      loadModule,
      (reset) =>
        sourceGet && searchOpen(pop_dom, sourceGet, onPick, reset, onPush)
    )
  ]
}

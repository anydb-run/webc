import '../Load/_.js'
import '../Btn/_.js'
import { $i18n } from '../$i18n/_.js'
import {
  $add,
  $attr,
  $btn,
  $busy,
  $clear,
  $div,
  $loadBox,
  $on,
  $rm,
  $txt,
  $un,
  $unClear,
  $unPush
} from '../dom/_.js'

const retryLabel = (btn) => $i18n((retry_load) => $txt(btn, retry_load))

// Each attempt owns its request, retry handler and mounted child.
export const lazyView = (host, load, render, failed, onReady, target) => {
    const un_li = [],
      run = async () => {
        $unClear(un_li)
        $clear(host)
        const ac = new AbortController(),
          { signal } = ac,
          loading = $loadBox(host, target)
        un_li.push(() => ac.abort())
        try {
          const result = await load(signal)
          if (signal.aborted) return
          $rm(loading)
          if (target) $busy(target, false)
          $unPush(un_li, render(result))
          // Closing during render releases the new child as soon as it returns.
          if (signal.aborted) return $unClear(un_li)
        } catch {
          if (signal.aborted) return
          ac.abort()
          if (target) $busy(target, false)
          $clear(host)
          const btn = $btn('Btn LoadErr')
          $add(host, btn)
          un_li.push($on(btn, 'tap', run))
          $unPush(un_li, (failed ?? retryLabel)(btn, host))
        }
        onReady?.()
      }
    void run()
    return $un(un_li, () => {
      if (target) $busy(target, false)
      $clear(host)
    })
  },
  lazyDialog = (card, load, render, failed) => {
    $attr(card, 'tabindex', -1)
    card.focus({ preventScroll: true })
    return lazyView(card, load, render, failed, null, card)
  },
  // Mount a lazily loaded module into a temporary slot without leaving a wrapper node.
  lazySlot = (host, un_li, load, render) => {
    const slot = $div()
    $add(host, slot)
    un_li.push(
      lazyView(slot, load, (mod) => {
        $rm(slot)
        render(mod)
      })
    )
  }

export default (host, loader, onReady, errTextGet) =>
  lazyView(
    host,
    loader,
    ({ default: mount }) => mount(host),
    errTextGet && ((btn) => $txt(btn, errTextGet())),
    onReady
  )

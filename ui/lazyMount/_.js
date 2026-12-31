import '../Load/_.js'
import '../Btn/_.js'
import { isPending, loadGroup } from '../preload/_.js'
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
  $unPush,
  $unRoot
} from '../dom/_.js'

const retryLabel = (btn) => $i18n((retry_load) => $txt(btn, retry_load))

// Each attempt owns its request, retry handler and mounted child.
export const lazyView = (
  host,
  load,
  render,
  { pending = $loadBox, failed = retryLabel, onReady, target } = {}
) => {
  const un_li = [],
    run = async () => {
      $unClear(un_li)
      $clear(host)
      const ac = new AbortController(),
        { signal } = ac
      un_li.push(() => ac.abort())
      try {
        let result = load(signal)
        if (isPending(result)) {
          const loading = pending?.(host, target)
          result = await result
          if (signal.aborted) return
          if (loading) $rm(loading)
          if (target) $busy(target, false)
        }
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
        $unPush(un_li, failed(btn, host))
      }
      onReady?.()
    }
  void run()
  return $un(un_li, () => {
    if (target) $busy(target, false)
    $clear(host)
  })
}

export const lazyDialog = (card, load, render, failed) => {
    $attr(card, 'tabindex', -1)
    card.focus({ preventScroll: true })
    return lazyView(card, load, render, { failed, target: card })
  },
  lazyGroup = (host, un_li, load_li, render, pending) =>
    lazySlot(host, un_li, loadGroup(load_li), render, pending),
  // A temporary slot keeps the surrounding content intact during retries.
  lazySlot = (host, un_li, load, render, pending) => {
    const slot = $div()
    $add(host, slot)
    const drop = lazyView(
      slot,
      load,
      (mod) => {
        render(mod)
        $rm(slot)
      },
      { pending }
    )
    un_li.push($unRoot(slot, [drop]))
  }

export default (host, loader, onReady, errTextGet) =>
  lazyView(host, loader, ({ default: mount }) => mount(host), {
    failed: errTextGet && ((btn) => $txt(btn, errTextGet())),
    onReady
  })

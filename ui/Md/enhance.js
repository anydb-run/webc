import '../Load/_.js'
import {
  $add,
  $busy,
  $loadBox,
  $rm,
  $span,
  $un,
  $unClear,
  $unPush
} from '../dom/_.js'

// Diagrams temporarily replace their source. Inline enhancements leave it visible.
export default (host, [load, peek], mount, source) => {
  const ready = peek()
  if (ready) return mount(ready)
  const wait = source ? $loadBox(host, host) : $span('Load Sm'),
    stop = () => {
      if (source) source.hidden = false
      $rm(wait)
      $busy(host, false)
    },
    un_li = [stop],
    run = async () => {
      let mod
      try {
        mod = await load()
        if (!wait.parentNode) return
      } catch (err) {
        console.error(err)
        return
      } finally {
        $unClear(un_li)
      }
      $unPush(un_li, mount(mod))
    }
  if (source) source.hidden = true
  else {
    $busy(host, true)
    $add(host, wait)
  }
  void run()
  return $un(un_li)
}

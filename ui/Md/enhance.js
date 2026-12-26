import '../Load/_.js'
import { $add, $busy, $rm, $span, $un, $unClear, $unPush } from '../dom/_.js'

// Keep the original content readable during loading and after a failed import.
export default (host, [load, peek], mount) => {
  const ready = peek()
  if (ready) return mount(ready)
  const wait = $span('Load Sm'),
    stop = () => {
      $rm(wait)
      $busy(host, false)
    },
    un_li = [stop],
    run = async () => {
      let mod
      try {
        mod = await load()
        if (!wait.parentNode) return
      } catch {
        return
      } finally {
        $unClear(un_li)
      }
      $unPush(un_li, mount(mod))
    }
  $busy(host, true)
  $add(host, wait)
  void run()
  return $un(un_li)
}

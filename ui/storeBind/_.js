import { $hub, $un } from '../dom/_.js'
import { listenKey } from '../rx/listen.js'
import { storeRead, storeWrite } from '../store/_.js'

// Native storage events only reach other documents.
const groups = /*#__PURE__*/ new Map()

export default (key, apply) => {
  let current = storeRead(key),
    active = true
  const [watch, emit] = listenKey(groups, key, (send) =>
      $hub(document.defaultView, 'storage', (event) => {
        if (event.key === key || event.key === null) send(storeRead(key))
      })
    ),
    receive = (value) => {
      if (!active || value === current) return
      current = value
      apply(value)
    },
    write = (value) => {
      if (!active || value === current) return
      current = value
      storeWrite(key, value)
      emit(value)
    },
    un = $un([watch(receive)], () => {
      active = false
    })
  apply(current)
  return [write, un]
}

import { $esc, $on, $root, $un } from './_.js'

const layers = /*#__PURE__*/ new WeakMap()

// One Escape event must never reach the next layer after the top one closes.
export default (mask, close) => {
  const body = $root()
  let stack = layers.get(body)
  if (!stack) {
    const items = [],
      off = $esc(() => items.at(-1).close?.())
    stack = { items, off }
    layers.set(body, stack)
  }
  const { items, off } = stack,
    layer = { close }
  items.push(layer)
  return $un(close ? [$on(mask, 'tap', close)] : [], () => {
    items.splice(items.indexOf(layer), 1)
    if (!items.length) {
      off()
      layers.delete(body)
    }
  })
}

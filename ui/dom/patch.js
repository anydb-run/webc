// Keep a binding while the template reuses its node, release it on removal.
export default (root, selector, bind) => {
  let host, refresh, unmount
  const sync = () => {
    const next = root.querySelector(selector)
    if (next !== host) {
      unmount?.()
      host = next
      if (host) [refresh, unmount] = bind(host)
      else refresh = unmount = undefined
    }
    refresh?.()
  }
  sync()
  return [sync, () => unmount?.()]
}

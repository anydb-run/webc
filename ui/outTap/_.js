// Invoke callback when clicking outside root element and return cleanup function
export const onOutTap = (root, fn) => {
  const doc = globalThis.document,
    ac = new AbortController(),
    onDocTap = (e) => {
      if (typeof root?.contains === 'function' && root.contains(e?.target)) {
        return
      }
      fn(e)
    }
  doc?.addEventListener?.('click', onDocTap, { signal: ac.signal })
  return () => ac.abort()
}

export default onOutTap

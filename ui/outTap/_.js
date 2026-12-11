import { $hub } from '../dom/_.js'

// Invoke callback when clicking outside root element and return cleanup function
export const onOutTap = (root, fn) =>
  $hub(globalThis.document, 'click', (e) => {
    if (root?.contains?.(e?.target)) return
    fn(e)
  })

export default onOutTap

import { $unClear } from '../dom/_.js'

// Layers handle Escape. The scope only owns cleanup on unmount.
export default (dialog) => {
  const close_li = []
  return [
    async (...args) => {
      const [result, close] = dialog(...args)
      if (!close) return result
      close_li.push(close)
      try {
        return await result
      } finally {
        const idx = close_li.indexOf(close)
        if (idx >= 0) close_li.splice(idx, 1)
      }
    },
    () => $unClear(close_li)
  ]
}

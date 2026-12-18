// The first entry owns the dialog until its result settles or it is cancelled.
export default () => {
  const queue = new Map()
  let closed = false
  const solve = async (open, signal) => {
      if (closed || signal?.aborted) return
      const ac = new AbortController(),
        { promise, resolve, reject } = Promise.withResolvers(),
        cancel = () => {
          // Release the queue even when the module import cannot be aborted.
          resolve()
          ac.abort()
        },
        run = async () => {
          if (ac.signal.aborted) return
          try {
            await open(ac.signal)
            resolve()
          } catch (err) {
            reject(err)
          }
        }
      signal?.addEventListener('abort', cancel, { once: true })
      queue.set(cancel, run)
      if (queue.size === 1) void run()
      try {
        await promise
      } finally {
        signal?.removeEventListener('abort', cancel)
        const [first] = queue.keys()
        queue.delete(cancel)
        if (first === cancel) {
          const [next] = queue.values()
          next?.()
        }
      }
    },
    abort = () => {
      closed = true
      for (const cancel of queue.keys()) cancel()
    }
  return [solve, abort]
}

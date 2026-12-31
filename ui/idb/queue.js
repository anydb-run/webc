// A push during a write belongs to the next batch, even if this write fails.
export default (get, put, merge) => {
  const pending = new Map(),
    waiters = new Set(),
    drain = async (key, state) => {
      while (state.batch.length) {
        const { batch, task } = state
        state.batch = []
        try {
          const next = merge(await get(key), batch)
          await put(key, next)
          task.resolve()
        } catch (err) {
          for (const waiter of waiters) waiter.errors.push(err)
          task.reject(err)
        }
      }
      pending.delete(key)
      if (pending.size) return
      for (const { resolve, reject, errors } of waiters) {
        if (errors.length)
          reject(new AggregateError(errors, 'IndexedDB write failed'))
        else resolve()
      }
      waiters.clear()
    },
    push = (key, value) => {
      let state = pending.get(key)
      if (!state) {
        state = { batch: [], task: null }
        pending.set(key, state)
        queueMicrotask(() => void drain(key, state))
      }
      if (!state.batch.length) state.task = Promise.withResolvers()
      state.batch.push(value)
      return state.task.promise
    },
    // Observe all failures until the queue is idle, including short-lived later batches.
    flush = () => {
      if (!pending.size) return Promise.resolve()
      return new Promise((resolve, reject) =>
        waiters.add({ resolve, reject, errors: [] })
      )
    }
  return [push, flush]
}

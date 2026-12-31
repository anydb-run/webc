// Chrome page targets and browser-wide sessions share one request lifecycle.
const OPEN_MS = 10000,
  REQUEST_MS = 35000

export default async (url) => {
  const ws = new WebSocket(url),
    pending = new Map(),
    events = new Map(),
    opened = Promise.withResolvers()
  let seq = 0,
    failure
  const finish = (id, error, result) => {
      const item = pending.get(id)
      if (!item) return
      pending.delete(id)
      const [resolve, reject, timer] = item
      clearTimeout(timer)
      if (error) reject(error)
      else resolve(result)
    },
    close = (err = new Error('CDP closed')) => {
      if (failure) return
      failure = err
      opened.reject(err)
      for (const id of pending.keys()) finish(id, err)
      events.clear()
      ws.close()
    },
    send = (method, params = {}, sessionId) =>
      new Promise((resolve, reject) => {
        if (failure) return reject(failure)
        const id = ++seq,
          timer = setTimeout(
            () => finish(id, new Error('CDP timeout: ' + method)),
            REQUEST_MS
          )
        pending.set(id, [resolve, reject, timer])
        try {
          ws.send(JSON.stringify({ id, method, params, sessionId }))
        } catch (err) {
          finish(id, err)
        }
      }),
    onEvent = (method, fn) => {
      let set = events.get(method)
      if (!set) events.set(method, (set = new Set()))
      set.add(fn)
      return () => {
        set.delete(fn)
        if (!set.size) events.delete(method)
      }
    },
    timer = setTimeout(
      () => close(new Error('CDP connection timeout')),
      OPEN_MS
    )
  ws.onopen = () => opened.resolve()
  ws.onclose = () => close()
  ws.onerror = () => close(new Error('CDP connection error'))
  ws.onmessage = (event) => {
    const { id, error, result, method, params, sessionId } = JSON.parse(
      event.data
    )
    if (id) return finish(id, error && new Error(error.message), result)
    const set = events.get(method)
    if (set) for (const fn of [...set]) fn(params, sessionId)
  }
  try {
    await opened.promise
    return [send, onEvent, close]
  } finally {
    clearTimeout(timer)
  }
}

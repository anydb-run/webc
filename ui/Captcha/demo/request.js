// One in-flight operation per view. Abort also stops synchronous encoding.
export default () => {
  let worker, cancel
  const close = () => {
      cancel?.()
      cancel = null
      worker?.terminate()
      worker = null
    },
    request = async (signal, answer) => {
      signal.throwIfAborted()
      if (cancel) close()
      worker ??= new Worker('/captcha/worker.js', { type: 'module' })
      const current = worker,
        { promise, resolve, reject } = Promise.withResolvers(),
        abort = () => {
          if (worker === current) close()
        }
      cancel = () =>
        reject(signal.reason ?? new DOMException('Closed', 'AbortError'))
      signal.addEventListener('abort', abort, { once: true })
      current.onmessage = ({ data }) => resolve(data)
      current.onerror = current.onmessageerror = reject
      try {
        current.postMessage(answer)
        return await promise
      } catch (err) {
        if (worker === current) close()
        throw err
      } finally {
        signal.removeEventListener('abort', abort)
        current.onmessage = current.onerror = current.onmessageerror = null
        if (worker === current) cancel = null
      }
    }
  return [request, close]
}

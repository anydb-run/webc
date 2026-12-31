// Consumers may cancel independently. The last one owns the underlying abort.
export default (load) => {
  const pending = new Map(),
    run = async (key, job) => {
      try {
        return await load(key, job.ac.signal)
      } finally {
        if (pending.get(key) === job) pending.delete(key)
      }
    }
  return async (key, signal) => {
    signal?.throwIfAborted()
    let job = pending.get(key)
    if (!job) {
      job = { ac: new AbortController(), count: 0 }
      pending.set(key, job)
      job.task = run(key, job)
    }
    ++job.count
    if (!signal) return job.task
    const { promise, reject } = Promise.withResolvers(),
      cancel = () => {
        --job.count
        if (job.count === 0 && pending.get(key) === job) {
          pending.delete(key)
          job.ac.abort()
        }
        reject(signal.reason)
      }
    if (signal.aborted) cancel()
    else signal.addEventListener('abort', cancel, { once: true })
    try {
      return await Promise.race([job.task, promise])
    } finally {
      signal.removeEventListener('abort', cancel)
    }
  }
}

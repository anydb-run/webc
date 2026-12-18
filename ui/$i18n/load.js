const CLOSE_SET = new Set()

export const onClose = (fn) => {
    CLOSE_SET.add(fn)
    return () => CLOSE_SET.delete(fn)
  },
  unbindAll = () => {
    for (const close of CLOSE_SET) close()
  },
  packUrl = (prefix, target) =>
    target.startsWith('/') || /^https?:\/\//.test(target)
      ? target
      : prefix + target,
  moduleLoad = async (url) =>
    (await import(/* @vite-ignore */ /* webpackIgnore: true */ url)).default,
  // A rejected request must not evict its replacement after a hot update.
  cachedLoad = (cache, key, load) => {
    const pending = cache.get(key)
    if (pending) return pending
    const task = load(key)
    cache.set(key, task)
    task.catch(() => {
      if (cache.get(key) === task) cache.delete(key)
    })
    return task
  },
  // Ignore responses superseded by a language change, hot update or unmount.
  langBind = (listen, load, apply) => {
    let seq = 0
    const un = listen(async (code) => {
        const current = ++seq
        try {
          const data = await load(code)
          if (current === seq) await apply(data)
        } catch (error) {
          if (current === seq) console.error(error)
        }
      }),
      stop = () => {
        ++seq
        un()
        off()
      },
      off = onClose(stop)
    return stop
  }

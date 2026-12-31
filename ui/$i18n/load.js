const CLOSE_SET = /*#__PURE__*/ new Set()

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
  // Ignore responses superseded by a language change, hot update or unmount.
  langBind = (listen, load, apply, fail = console.error) => {
    let seq = 0
    const un = listen(async (code) => {
        const current = ++seq
        try {
          const data = await load(code)
          if (current === seq) await apply(data)
        } catch (error) {
          if (current === seq) fail(error)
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

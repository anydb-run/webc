import { langBind } from './load.js'

let active

// Only the site and local previews wait for a view's initial translations.
export const viewBind = (listen, load, apply) =>
    (active ?? langBind)(listen, load, apply),
  langReady = (mount) =>
    new Promise((resolve, reject) => {
      const pending = new Map(),
        // Restore the previous scope before yielding to unrelated views.
        run = (fn, arg) => {
          if (!pending.size) return fn(arg)
          const previous = active
          active = track
          try {
            return fn(arg)
          } finally {
            active = previous
          }
        },
        done = (key) => {
          if (pending.delete(key) && !pending.size) resolve()
        },
        fail = (error) => {
          if (pending.size) reject(error)
          else console.error(error)
        },
        track = (listen, load, apply) =>
          langBind(
            (refresh) => {
              const un = listen(async (code) => {
                const task = refresh(code)
                if (!pending.size) return
                // A new language replaces the previous task for this binding.
                pending.set(refresh, task)
                await task
                if (pending.get(refresh) === task) done(refresh)
              })
              return () => {
                un()
                done(refresh)
              }
            },
            load,
            (data) => run(apply, data),
            fail
          )
      pending.set(mount, null)
      run(mount)
      done(mount)
    })

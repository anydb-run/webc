import { $on, $un } from '../dom/_.js'

// Preserve warm results and let sibling loaders start even after a sync error.
const start = (load, signal) => {
    try {
      return load(signal)
    } catch (err) {
      return Promise.reject(err)
    }
  },
  share = (loader, ready) => {
    let pending
    const settle = async (task) => {
      try {
        const result = await task
        ready?.(result)
      } catch {
        pending = undefined
      }
    }
    return () => {
      if (!pending) {
        pending = Promise.resolve(start(loader))
        void settle(pending)
      }
      return pending
    }
  },
  preload = (loader) => {
    let value
    return [share(loader, (result) => (value = result)), () => value]
  }

export const loadOnce = (loader) => share(loader),
  loadCached = (loader) => {
    let read = share(loader, (value) => {
      read = () => value
    })
    return () => read()
  },
  loadDefault = (loader) => loadCached(async () => (await loader()).default),
  isPending = (value) => typeof value?.then === 'function',
  // Share modules via their loaders, never cache a group's per-view data.
  loadGroup = (load_li) => (signal) => {
    const result_li = load_li.map((load) => load && start(load, signal))
    return result_li.some(isPending) ? Promise.all(result_li) : result_li
  },
  onIntent = (el, load) => {
    const warm = () => {
      void Promise.resolve(start(load)).catch(() => {})
    }
    return $un([
      $on(el, 'pointerenter', warm),
      $on(el, 'focus', warm),
      $on(el, 'pointerdown', warm)
    ])
  }

export default preload

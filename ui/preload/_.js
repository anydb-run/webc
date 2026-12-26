import { $on, $un } from '../dom/_.js'

// Keep the original promise. A failed warm-up must not poison the next click.
const loadTask = (loader) => {
    try {
      return Promise.resolve(loader())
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
        pending = loadTask(loader)
        void settle(pending)
      }
      return pending
    }
  }

export const loadOnce = (loader) => share(loader),
  onIntent = (el, load) => {
    const warm = () => {
      void loadTask(load).catch(() => {})
    }
    return $un([
      $on(el, 'pointerenter', warm),
      $on(el, 'focus', warm),
      $on(el, 'pointerdown', warm)
    ])
  }

export default (loader) => {
  let value
  return [share(loader, (result) => (value = result)), () => value]
}

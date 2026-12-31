import { $hub, $motionReduce, $on, $un } from '../dom/_.js'
import { onLeave } from '../dom/detach.js'

// Consume a pre-warmed adapter promise once; remounts request a fresh one.
const adapterGet = () => {
  const pre = globalThis._gpu
  if (pre) {
    globalThis._gpu = undefined
    return pre
  }
  return navigator.gpu?.requestAdapter()
}

// Mount a WebGPU renderer onto host and tear down idempotently on lost device or unmount.
export const mount = (host, init, onFail) => {
    let active = true,
      device
    const un_li = [],
      un = $un(un_li, () => {
        active = false
        device?.destroy()
      }),
      // A resource may finish initializing after the host has been removed.
      keep = (stop) => {
        if (stop) {
          if (active) un_li.push(stop)
          else stop()
        }
        return active
      },
      fail = () => {
        if (!active) return
        try {
          onFail?.()
        } finally {
          un()
        }
      },
      start = async () => {
        try {
          const adapter = await adapterGet()
          if (!active) return
          if (!adapter) return fail()
          device = await adapter.requestDevice()
          if (!active) return device.destroy()
          // Device loss can precede the resolution of an async pipeline.
          void (async () => {
            try {
              await device.lost
            } finally {
              fail()
            }
          })()
          keep(await init(device, host, un, keep))
        } catch {
          fail()
        }
      }
    // Safety net for imperative DOM removal and non-BFCache tab unload.
    un_li.push(onLeave(host, un))
    void start()
    return un
  },
  // Track host visibility, document visibility, resize, and reduced-motion state.
  observe = (host, onState) => {
    const reduced = $motionReduce()
    let visible = false
    const sync = () =>
        onState(visible && !document.hidden, reduced?.matches ?? false),
      observer = new IntersectionObserver((entry_li) => {
        visible = entry_li.at(-1).isIntersecting
        sync()
      }),
      un_li = [
        $hub(window, 'resize', sync),
        $hub(document, 'visibilitychange', sync),
        () => {
          visible = false
          observer.disconnect()
          observer.takeRecords()
          sync()
        }
      ]
    if (reduced) un_li.push($on(reduced, 'change', sync))
    observer.observe(host)
    // Start above-the-fold hosts immediately instead of waiting a frame for IO.
    const rect = host.getBoundingClientRect?.()
    if (
      rect &&
      typeof innerHeight === 'number' &&
      rect.width > 0 &&
      rect.height > 0 &&
      rect.bottom > 0 &&
      rect.right > 0 &&
      rect.top < innerHeight &&
      rect.left < innerWidth
    ) {
      visible = true
      sync()
    }
    return [reduced, $un(un_li)]
  }

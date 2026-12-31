import { onLeave } from '../dom/detach.js'
import stageHost from './host.js'

// Pass ownership to the renderer only if its host survived the import.
export default (load, url) => (host) =>
  stageHost(host, url, (fallback) => {
    let closed = false,
      un
    const stop = () => {
        closed = true
        un?.()
      },
      off = onLeave(host, stop),
      start = async () => {
        try {
          const { default: mount } = await load()
          if (!closed) un = mount(host)
        } catch (err) {
          if (closed) return
          fallback(true)
          console.error(err)
        } finally {
          off()
        }
      }
    void start()
    return () => {
      off()
      stop()
    }
  })

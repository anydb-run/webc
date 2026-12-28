import init, { create } from './runtime/verify.js'

// Register before loading Wasm so an early first request cannot be lost.
let verify
self.onmessage = async ({ data }) => {
  try {
    if (data !== undefined) {
      const check = verify
      verify = undefined
      self.postMessage(check ? check(data) : false)
      return
    }
    await init()
    const [packet, check] = create(),
      started = performance.now()
    verify = (answer) => check(answer, performance.now() - started)
    self.postMessage(packet.buffer, [packet.buffer])
  } catch (err) {
    self.reportError(err)
  }
}

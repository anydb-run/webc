import init, { create } from './captcha_verify.js'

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
    const [challenge, check] = create()
    verify = check
    self.postMessage(challenge, [challenge[2].buffer])
  } catch (err) {
    self.reportError(err)
  }
}

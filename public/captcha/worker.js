import init from './captcha_verify.js'
import roundNew from './round.js'

// Register before loading Wasm so an early first request cannot be lost.
const round = roundNew()
self.onmessage = async ({ data }) => {
  try {
    await init()
    self.postMessage(round(data))
  } catch (err) {
    self.reportError(err)
  }
}

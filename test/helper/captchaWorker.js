// Fix layout, pick and lighting seeds only in this isolated worker.
import { fixedEntropy, wasmInit } from './captcha.js'
import '../../dev-public/captcha/worker.js'

wasmInit()
crypto.getRandomValues = fixedEntropy()

// Advance the isolated host clock between issue and submission without sleeping.
let now = 0
Object.defineProperty(performance, 'now', { value: () => now })
const handle = self.onmessage
self.onmessage = (event) => {
  now += 9000
  return handle(event)
}

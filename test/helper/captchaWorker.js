// Fix layout, pick and lighting seeds only in this isolated worker.
import { fixedEntropy } from './captcha.js'
import handle from '../../ui/Captcha/demo/handle.js'

crypto.getRandomValues = fixedEntropy()

// Advance the isolated host clock between issue and submission without sleeping.
let now = 0
Object.defineProperty(performance, 'now', { value: () => now })
self.onmessage = (event) => {
  now += 9000
  return handle(event)
}

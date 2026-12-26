// Fix layout, pick and lighting seeds only in this isolated worker.
import { fixedEntropy, wasmInit } from './captcha.js'
import '../../public/captcha/worker.js'

wasmInit()
crypto.getRandomValues = fixedEntropy()

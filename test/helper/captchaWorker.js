// Use the native fixture from captcha_verify/tests/main.rs only in this isolated worker.
import { readFileSync } from 'node:fs'
import { initSync } from '../../public/captcha/captcha_verify.js'
import '../../public/captcha/worker.js'

initSync(
  readFileSync(
    new URL('../../public/captcha/captcha_verify_bg.wasm', import.meta.url)
  )
)
let seed = 0x15
crypto.getRandomValues = (bytes) =>
  bytes.fill(bytes.length === 16 ? seed++ : 0x42)

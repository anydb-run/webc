import { create, initSync } from './runtime/verify.js'
import {
  ID_SIZE,
  MIN_ANSWER_SIZE,
  MAX_ANSWER_SIZE,
  TTL_MS
} from '../../ui/Captcha3d/js/rules.js'
import { answerRead } from '../../ui/Captcha/js/answer.js'
import { TYPE } from '../../ui/Captcha/js/contract.js'

const wasm = new URL('./runtime/captcha.wasm', import.meta.url),
  empty = (status) => new Response(null, { status })

// Each application owns its pending tickets. Store no rendered images here.
export default async ({ path = '/captcha', limit = 256, onTrace } = {}) => {
  initSync(await Bun.file(wasm).arrayBuffer())
  const pending = new Map(),
    issue = () => {
      const now = performance.now()
      for (const [key, [, started]] of pending) {
        if (now - started < TTL_MS) break
        pending.delete(key)
      }
      if (pending.size >= limit) return empty(503)
      const [body, verify] = create(),
        headers = {
          'Cache-Control': 'no-store',
          'Content-Type': TYPE
        }
      pending.set(body.subarray(0, ID_SIZE).toHex(), [
        verify,
        performance.now()
      ])
      return new Response(body, { headers })
    },
    check = async (req) => {
      const { headers } = req
      if (
        headers.get('content-type') !== TYPE ||
        headers.has('content-encoding')
      )
        return empty(415)
      // The client sends a fixed-size Uint8Array. Bound the read before buffering.
      if (!headers.has('content-length')) return empty(411)
      const size = Number(headers.get('content-length'))
      if (!Number.isInteger(size) || size < ID_SIZE) return empty(400)
      if (size > MAX_ANSWER_SIZE) return empty(413)
      const packet = new Uint8Array(await req.arrayBuffer()),
        received = performance.now()
      if (packet.length < ID_SIZE) return empty(400)
      const key = packet.subarray(0, ID_SIZE).toHex(),
        ticket = pending.get(key)
      pending.delete(key)
      if (packet.length !== size || size < MIN_ANSWER_SIZE) return empty(400)
      if (!ticket) return empty(422)
      const [verify, started] = ticket,
        passed = verify(packet, received - started)
      // The command path never expands the points into JS arrays.
      if (onTrace) {
        const answer = answerRead(packet.buffer)
        if (answer) {
          const [id, commands, trace] = answer
          onTrace({ id, commands, trace, passed })
        }
      }
      return empty(passed ? 204 : 422)
    }

  return {
    [path]: { POST: issue },
    [path + '/verify']: { POST: check }
  }
}
